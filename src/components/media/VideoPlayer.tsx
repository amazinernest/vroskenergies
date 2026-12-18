"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

type Props = {
  src: string;
  mobileSrc: string;
  poster: string;
  label: string;
  controlClassName?: string;
  showControl?: boolean;
};

/**
 * Muted, looping, inline background film. Picks a lighter file on small screens, waits until
 * the element is near the viewport before loading, pauses when off-screen, and does not
 * autoplay when the visitor prefers reduced motion (the poster is shown and they can press play).
 */
export function VideoPlayer({ src, mobileSrc, poster, label, controlClassName = "", showControl = true }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [source, setSource] = useState<string | null>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 767px)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) setUserPaused(true);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSource((s) => s ?? (small ? mobileSrc : src));
          if (!reduce && !saveData && !video.dataset.userPaused) video.play().catch(() => {});
        } else video.pause();
      },
      { rootMargin: "200px" },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [src, mobileSrc]);

  useEffect(() => {
    const video = ref.current;
    if (!video || !source) return;
    video.load();
    if (!userPaused) video.play().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [source]);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    if (!source) setSource(window.matchMedia("(max-width: 767px)").matches ? mobileSrc : src);
    if (video.paused) {
      delete video.dataset.userPaused;
      setUserPaused(false);
      video.play().catch(() => {});
    } else {
      video.dataset.userPaused = "1";
      setUserPaused(true);
      video.pause();
    }
  }

  return (
    <>
      <video
        ref={ref}
        className="absolute inset-0 size-full object-cover"
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        {source && <source src={source} type="video/mp4" />}
      </video>
      {showControl && (
        <button
          type="button"
          onClick={toggle}
          aria-pressed={!playing}
          className={`z-10 flex size-11 items-center justify-center rounded-[8px] border border-white/20 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20 ${controlClassName}`}
        >
          {playing ? <Pause size={16} fill="currentColor" aria-hidden="true" /> : <Play size={16} fill="currentColor" aria-hidden="true" />}
          <span className="sr-only">{playing ? `Pause ${label}` : `Play ${label}`}</span>
        </button>
      )}
    </>
  );
}
