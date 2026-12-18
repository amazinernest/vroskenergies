"use client";

import { useEffect, useRef } from "react";

/** Vertical line that fills with brand green as the reader scrolls through the roadmap. */
export function RoadmapLine() {
  const fill = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = fill.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (el) el.style.transform = "scaleY(1)";
      return;
    }
    let kill: (() => void) | undefined;
    let cancelled = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const tween = gsap.fromTo(
        el,
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top 70%", end: "bottom 60%", scrub: 0.4 } },
      );
      kill = () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });
    return () => {
      cancelled = true;
      kill?.();
    };
  }, []);
  return (
    <span aria-hidden="true" className="absolute bottom-8 left-6 top-6 w-px bg-mist sm:left-8">
      <span ref={fill} className="absolute inset-0 origin-top scale-y-0 bg-brand-green" />
    </span>
  );
}
