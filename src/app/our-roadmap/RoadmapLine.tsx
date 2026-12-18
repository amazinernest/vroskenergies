"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Vertical line that fills with brand green as the reader scrolls through the roadmap. */
export function RoadmapLine() {
  const fill = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!fill.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (fill.current) fill.current.style.transform = "scaleY(1)";
      return;
    }
    const tween = gsap.fromTo(
      fill.current,
      { scaleY: 0 },
      { scaleY: 1, ease: "none", scrollTrigger: { trigger: fill.current.parentElement, start: "top 70%", end: "bottom 60%", scrub: 0.4 } },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);
  return (
    <span aria-hidden="true" className="absolute bottom-8 left-6 top-6 w-px bg-mist sm:left-8">
      <span ref={fill} className="absolute inset-0 origin-top scale-y-0 bg-brand-green" />
    </span>
  );
}
