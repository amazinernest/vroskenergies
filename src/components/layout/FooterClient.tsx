"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function CurrentYear() {
  const [year, setYear] = useState(() => new Date().getFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{year}</span>;
}

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
      className="group flex items-center gap-3 rounded-[var(--radius-button)] bg-white px-5 py-3 text-[15px] text-navy transition-colors hover:bg-brand-green"
    >
      Back to top
      <ArrowUp size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  );
}
