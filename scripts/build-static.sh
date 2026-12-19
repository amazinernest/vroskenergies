#!/usr/bin/env bash
# Builds a static version of the website for ordinary cPanel/Apache hosting and zips it.
# Usage: bash scripts/build-static.sh [site-url]   (default https://vroskenergies.com)
set -euo pipefail
SITE_URL="${1:-https://vroskenergies.com}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WORK="$(mktemp -d)"
echo "Preparing static build in $WORK"
tar -C "$ROOT" --exclude=./node_modules --exclude=./.next --exclude=./.git --exclude=./out --exclude=./dist -cf - . | tar -C "$WORK" -xf -
ln -s "$ROOT/node_modules" "$WORK/node_modules"
cd "$WORK"

# 1. Server-only API routes are replaced by PHP scripts on cPanel.
rm -rf src/app/api
# 2. Static export configuration (redirects and headers move to .htaccess).
cat > next.config.ts <<'CFG'
import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { loader: "custom", loaderFile: "./scripts/static/image-loader.js" },
};
export default nextConfig;
CFG
# 3. Every article is pre-generated; forms post to the PHP endpoints.
sed -i 's/export const dynamicParams = true;/export const dynamicParams = false;/' "src/app/news-and-insights/[slug]/page.tsx"
sed -i 's#fetch("/api/contact"#fetch("/api/contact.php"#' src/components/forms/ContactForm.tsx
sed -i 's#fetch("/api/newsletter"#fetch("/api/newsletter.php"#' src/components/forms/NewsletterForm.tsx
for f in src/app/sitemap.ts src/app/robots.ts src/app/opengraph-image.tsx; do
  grep -q 'force-static' "$f" || printf '\nexport const dynamic = "force-static";\n' >> "$f"
done

NEXT_PUBLIC_SITE_URL="$SITE_URL" npx next build

cp -r scripts/static/api out/api
node scripts/static/make-htaccess.mjs out
mkdir -p "$ROOT/dist"
rm -f "$ROOT/dist/vrosk-energies-website.zip"
(cd out && zip -qr -X "$ROOT/dist/vrosk-energies-website.zip" . -x '*.DS_Store')
echo "Done: dist/vrosk-energies-website.zip"
