"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type { gsap as GSAP } from "gsap";
import type { ScrollTrigger as ST } from "gsap/ScrollTrigger";

// GSAP is loaded after first paint so it never delays the initial render.
let gsap: typeof GSAP;
let ScrollTrigger: typeof ST;
async function loadGsap() {
  if (!gsap) {
    const [g, s] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
    gsap = g.gsap;
    ScrollTrigger = s.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);
  }
}

/**
 * One coherent motion layer for the whole site, driven by data attributes so pages stay server-rendered:
 *  data-reveal            fade + rise when scrolled into view (data-reveal-delay="0.1")
 *  data-reveal="mask"     image wipes open from the top
 *  data-stagger           children with data-reveal animate in sequence
 *  data-split             headline words rise from a mask
 *  data-scrub-words       words brighten from grey to ink as the reader scrolls (reference "statement" effect)
 *  data-parallax="0.12"   subtle vertical parallax on media
 *  data-count="12"        counts up from zero
 * Everything is skipped when the user prefers reduced motion.
 */
export function MotionProvider() {
  const pathname = usePathname();

  useEffect(() => {
    (window as unknown as { __vroskMotion?: boolean }).__vroskMotion = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    if (reduce) {
      root.classList.remove("js-motion");
      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        el.textContent = format(Number(el.dataset.count), el);
      });
      return;
    }
    root.classList.add("js-motion");

    // Reveals: one IntersectionObserver + CSS transitions (cheap, no per-element scroll listeners).
    const groupIndex = new Map<Element, number>();
    document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((g) =>
      g.querySelectorAll("[data-reveal]").forEach((el, i) => groupIndex.set(el, i)),
    );
    const io = new IntersectionObserver(
      (entries) => {
        const entering = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
        entering.forEach((el, i) => {
          const base = Number(el.dataset.revealDelay ?? 0);
          const stagger = groupIndex.has(el) ? i * 0.09 : 0;
          el.style.setProperty("--reveal-delay", `${base + stagger}s`);
          el.dataset.revealed = "";
          io.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])").forEach((el) => io.observe(el));

    let ctx: gsap.Context | undefined;
    let cancelled = false;
    let t: number | undefined;
    const refresh = () => ScrollTrigger?.refresh();
    loadGsap().then(() => {
      if (cancelled) return;
      ctx = gsap.context(() => {
      // Split headlines into masked words
      document.querySelectorAll<HTMLElement>("[data-split]:not([data-split-done])").forEach((el) => {
        el.dataset.splitDone = "1";
        const label = (el.textContent ?? "").replace(/\s+/g, " ").trim();
        const walk = (node: Node): Node[] => {
          if (node.nodeType === Node.TEXT_NODE) {
            return (node.textContent ?? "").split(/(\s+)/).filter(Boolean).map((part) => {
              if (/^\s+$/.test(part)) return document.createTextNode(part);
              const outer = document.createElement("span");
              outer.className = "inline-block overflow-hidden align-top pb-[0.08em] -mb-[0.08em]";
              outer.setAttribute("aria-hidden", "true");
              const inner = document.createElement("span");
              inner.className = "inline-block will-change-transform";
              inner.dataset.word = "";
              inner.textContent = part;
              outer.appendChild(inner);
              return outer;
            });
          }
          if (node.nodeType === Node.ELEMENT_NODE) {
            const clone = (node as Element).cloneNode(false) as Element;
            Array.from(node.childNodes).flatMap(walk).forEach((c) => clone.appendChild(c));
            return [clone];
          }
          return [];
        };
        const parts = Array.from(el.childNodes).flatMap(walk);
        el.replaceChildren(srOnly(label), ...parts);
        const words = el.querySelectorAll("[data-word]");
        const immediate = el.dataset.split === "immediate";
        gsap.fromTo(
          words,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.045,
            delay: Number(el.dataset.splitDelay ?? (immediate ? 0.15 : 0)),
            scrollTrigger: immediate ? undefined : { trigger: el, start: "top 88%", once: true },
          },
        );
      });

      // Scroll-scrubbed statement
      document.querySelectorAll<HTMLElement>("[data-scrub-words]:not([data-scrub-done])").forEach((el) => {
        el.dataset.scrubDone = "1";
        const text = el.textContent ?? "";
        el.replaceChildren(
          srOnly(text),
          ...text.split(/(\s+)/).map((p) => {
            if (/^\s+$/.test(p)) return document.createTextNode(p);
            const s = document.createElement("span");
            s.textContent = p;
            s.setAttribute("aria-hidden", "true");
            s.style.opacity = "0.5";
            return s;
          }),
        );
        gsap.to(el.querySelectorAll("span[aria-hidden]"), {
          opacity: 1,
          stagger: 0.06,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 45%", scrub: 0.6 },
        });
      });

      // Parallax media
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = Number(el.dataset.parallax || 0.1) * 100;
        gsap.fromTo(
          el,
          { yPercent: -amount / 2 },
          { yPercent: amount / 2, ease: "none", scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });

      // Counters
      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const obj = { v: 0 };
        el.textContent = format(0, el);
        gsap.to(obj, {
          v: target,
          duration: 1.6,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = format(obj.v, el)),
        });
      });
      });
      window.addEventListener("load", refresh);
      t = window.setTimeout(refresh, 600);
    });

    return () => {
      cancelled = true;
      io.disconnect();
      window.removeEventListener("load", refresh);
      window.clearTimeout(t);
      ctx?.revert();
    };
  }, [pathname]);

  return null;
}

function srOnly(text: string) {
  const s = document.createElement("span");
  s.className = "sr-only";
  s.textContent = text;
  return s;
}

function format(v: number, el: HTMLElement) {
  const decimals = Number(el.dataset.decimals ?? 0);
  return v.toLocaleString("en-GB", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}
