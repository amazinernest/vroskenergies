// Image loader for the static (cPanel) build: Unsplash photos are resized by Unsplash's own CDN;
// local images are served as they are.
export default function loader({ src, width, quality }) {
  if (src.startsWith("https://images.unsplash.com/")) {
    return `${src}?w=${width}&q=${quality || 75}&auto=format&fit=crop`;
  }
  return src;
}
