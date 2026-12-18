import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Footage } from "@/content/media";
import { VideoPlayer } from "./VideoPlayer";

/** Serves the build-time copy from /media when present, otherwise the original source. */
function resolve(file: string, remote: string) {
  return existsSync(join(process.cwd(), "public", "media", file)) ? `/media/${file}` : remote;
}

export function posterUrl(src: string, width = 1920) {
  return src.startsWith("http") ? `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=70` : src;
}

type Props = {
  footage: Footage;
  label: string;
  controlClassName?: string;
  showControl?: boolean;
};

export function VideoBackground({ footage, label, controlClassName, showControl = true }: Props) {
  return (
    <VideoPlayer
      src={resolve(footage.file, footage.remote)}
      mobileSrc={resolve(footage.mobileFile, footage.mobileRemote)}
      poster={posterUrl(footage.poster.src)}
      label={label}
      controlClassName={controlClassName}
      showControl={showControl}
    />
  );
}
