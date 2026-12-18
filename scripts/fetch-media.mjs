// Copies the background films into /public/media before each build so the site serves them
// from its own domain instead of hot-linking. If a download fails (for example, no network),
// the build continues and the VideoBackground component falls back to the original source URL.
import { mkdir, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";

const files = {
  "hero-tanker-1080.mp4": "https://videos.pexels.com/video-files/9654558/9654558-hd_1920_1080_24fps.mp4",
  "hero-tanker-540.mp4": "https://videos.pexels.com/video-files/9654558/9654558-sd_960_540_24fps.mp4",
  "closing-refinery-720.mp4": "https://videos.pexels.com/video-files/10386895/10386895-hd_1280_720_30fps.mp4",
  "closing-refinery-360.mp4": "https://videos.pexels.com/video-files/10386895/10386895-sd_640_360_30fps.mp4",
};

const dir = join(process.cwd(), "public", "media");
await mkdir(dir, { recursive: true });

for (const [name, url] of Object.entries(files)) {
  const target = join(dir, name);
  try {
    if ((await stat(target)).size > 10_000) continue;
  } catch {
    /* not downloaded yet */
  }
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(60_000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await writeFile(target, Buffer.from(await res.arrayBuffer()));
    console.log(`media: saved ${name}`);
  } catch (error) {
    console.warn(`media: could not fetch ${name} (${error.message}); the remote source will be used`);
  }
}
