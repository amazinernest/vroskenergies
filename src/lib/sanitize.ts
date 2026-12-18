// Minimal server-side HTML sanitiser for CMS content. WordPress content is authored by
// trusted staff, but this strips anything executable before it is rendered.
const ALLOWED = new Set([
  "p", "br", "strong", "b", "em", "i", "u", "a", "ul", "ol", "li", "h2", "h3", "h4",
  "blockquote", "figure", "figcaption", "img", "hr", "table", "thead", "tbody", "tr", "th", "td", "span",
]);

export function sanitizeHtml(input: string): string {
  let html = input
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|iframe|object|embed|form|noscript|svg|math)[\s\S]*?<\/\1>/gi, "")
    .replace(/<(script|style|iframe|object|embed|form|input|link|meta)[^>]*\/?>/gi, "");

  html = html.replace(/<\/?([a-z0-9-]+)([^>]*)>/gi, (tag, name: string, attrs: string) => {
    const lower = name.toLowerCase();
    if (lower === "h1") return tag.startsWith("</") ? "</h2>" : "<h2>";
    if (!ALLOWED.has(lower)) return "";
    if (tag.startsWith("</")) return `</${lower}>`;
    const kept: string[] = [];
    for (const m of attrs.matchAll(/([a-z-]+)\s*=\s*("([^"]*)"|'([^']*)')/gi)) {
      const key = m[1].toLowerCase();
      const value = (m[3] ?? m[4] ?? "").trim();
      if (key === "href" && /^(https?:|mailto:|\/|#)/i.test(value)) kept.push(`href="${value}"`);
      if ((key === "src" && lower === "img" && /^https?:/i.test(value)) || key === "alt") kept.push(`${key}="${value.replace(/"/g, "&quot;")}"`);
    }
    if (lower === "a" && kept.some((k) => k.startsWith('href="http'))) kept.push('rel="noopener noreferrer"');
    if (lower === "img") kept.push('loading="lazy"');
    return `<${lower}${kept.length ? " " + kept.join(" ") : ""}>`;
  });
  return html.trim();
}

export function stripTags(input: string): string {
  return decodeEntities(input.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}

export function decodeEntities(s: string): string {
  return s
    .replace(/&#8217;|&rsquo;/g, "’")
    .replace(/&#8216;|&lsquo;/g, "‘")
    .replace(/&#8220;|&ldquo;/g, "“")
    .replace(/&#8221;|&rdquo;/g, "”")
    .replace(/&#8211;|&ndash;/g, "–")
    .replace(/&#8212;|&mdash;/g, "—")
    .replace(/&#8230;|&hellip;/g, "…")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}
