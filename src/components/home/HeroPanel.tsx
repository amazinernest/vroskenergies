"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const DURATION = 5500;

/** Translucent lower-left panel that cycles through Vrosk’s areas of business. */
export function HeroPanel({ areas }: { areas: { title: string; text: string }[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  useEffect(() => {
    if (paused || reduce) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % areas.length), DURATION);
    return () => window.clearTimeout(t);
  }, [index, paused, reduce, areas.length]);

  const area = areas[index];
  return (
    <div
      data-reveal
      data-reveal-delay="0.9"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="w-full max-w-[400px] rounded-[var(--radius-media)] border border-white/15 bg-[rgba(10,29,58,0.45)] p-5 backdrop-blur-xl sm:p-6"
    >
      <div className="flex items-center justify-between text-[13px] text-white/70">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-green" />
          Our areas of business
        </span>
        <span aria-hidden="true" className="tabular-nums">
          {String(index + 1).padStart(2, "0")} / {String(areas.length).padStart(2, "0")}
        </span>
      </div>

      <div key={index} className="mt-5 min-h-[92px] animate-[fade-up_600ms_var(--ease-out-expo)_both]">
        <p className="text-[22px] leading-tight tracking-[-0.04em] text-white">{area.title}</p>
        <p className="mt-2 text-[15px] leading-[1.5] text-white/75">{area.text}</p>
      </div>

      <div className="mt-5 flex gap-1.5" role="group" aria-label="Choose an area of business">
        {areas.map((a, i) => (
          <button
            key={a.title}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={a.title}
            aria-current={i === index ? "true" : undefined}
            className="group relative h-6 flex-1"
          >
            <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-white/20 group-hover:bg-white/35">
              {i < index && <span className="absolute inset-0 bg-white" />}
              {i === index && (
                <span
                  key={`${index}-${paused}`}
                  className="absolute inset-0 origin-left bg-brand-green"
                  style={{
                    animation: reduce ? "none" : `panel-progress ${DURATION}ms linear both`,
                    animationPlayState: paused ? "paused" : "running",
                  }}
                />
              )}
            </span>
          </button>
        ))}
      </div>
      <Link href="/our-products-services/" className="mt-3 inline-block text-[13px] text-white/70 underline-offset-4 hover:text-white hover:underline">
        View all products & services
      </Link>
    </div>
  );
}
