import Image from "next/image";
import type { Photo } from "@/content/media";

type Props = {
  photo: Photo;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  reveal?: boolean;
  parallax?: number;
  zoom?: boolean;
  overlay?: string;
  children?: React.ReactNode;
};

/** Rounded media frame with optional mask reveal, hover zoom and parallax. */
export function Media({ photo, sizes, className = "", imgClassName = "", priority, reveal, parallax, zoom, overlay, children }: Props) {
  return (
    <div
      data-reveal={reveal ? "mask" : undefined}
      className={`relative overflow-hidden rounded-[var(--radius-media)] bg-navy-2 ${zoom ? "img-zoom" : ""} ${className}`}
    >
      <div className={parallax ? "absolute -inset-y-[8%] inset-x-0" : "absolute inset-0"} data-parallax={parallax || undefined}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          priority={priority}
          quality={78}
          className={`object-cover ${imgClassName}`}
        />
      </div>
      {overlay && <div aria-hidden="true" className={`absolute inset-0 ${overlay}`} />}
      {children}
    </div>
  );
}
