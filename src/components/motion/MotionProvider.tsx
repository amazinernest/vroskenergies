"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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

    const ctx = gsap.context(() => {
      // Split headlines into masked words
      document.querySelectorAll<HTMLElement>("[data-split]:not([data-split-done])").forEach((el) => {
        el.dataset.splitDone = "1";
        const label = el.textContent ?? "";
        el.setAttribute("aria-label", label.replace(/\s+/g, " ").trim());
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
        el.replaceChildren(...parts);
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

      // Reveal groups and single elements
      const revealed = new Set<Element>();
      document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((group) => {
        const items = Array.from(group.querySelectorAll<HTMLElement>(":scope [data-reveal]"));
        items.forEach((i) => revealed.add(i));
        if (!items.length) return;
        ScrollTrigger.batch(items, {
          start: "top 90%",
          once: true,
          onEnter: (batch) => animateIn(batch as HTMLElement[], 0.09),
        });
      });
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        if (revealed.has(el)) return;
        ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => animateIn([el], 0) });
      });

      // Scroll-scrubbed statement
      document.querySelectorAll<HTMLElement>("[data-scrub-words]:not([data-scrub-done])").forEach((el) => {
        el.dataset.scrubDone = "1";
        const text = el.textContent ?? "";
        el.setAttribute("aria-label", text);
        el.replaceChildren(
          ...text.split(/(\s+)/).map((p) => {
            if (/^\s+$/.test(p)) return document.createTextNode(p);
            const s = document.createElement("span");
            s.textContent = p;
            s.setAttribute("aria-hidden", "true");
            s.style.opacity = "0.22";
            return s;
          }),
        );
        gsap.to(el.querySelectorAll("span"), {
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

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const t = window.setTimeout(refresh, 600);
    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(t);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}

function animateIn(els: HTMLElement[], stagger: number) {
  // Once revealed, an element is marked so the CSS "hidden" state no longer applies, then its inline styles are cleared.
  const done = (el: HTMLElement) => {
    el.dataset.revealed = "";
    el.style.removeProperty("opacity");
    el.style.removeProperty("transform");
    el.style.removeProperty("translate");
    el.style.removeProperty("clip-path");
  };
  const masks = els.filter((e) => e.dataset.reveal === "mask");
  const rest = els.filter((e) => e.dataset.reveal !== "mask");
  if (rest.length)
    gsap.fromTo(
      rest,
      { opacity: 0, y: rest[0].dataset.reveal === "fade" ? 0 : 28 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "expo.out",
        stagger: { each: stagger, onComplete(this: gsap.core.Tween) { done(this.targets()[0] as HTMLElement); } },
        delay: Number(rest[0].dataset.revealDelay ?? 0),
      },
    );
  if (masks.length)
    gsap.fromTo(
      masks,
      { clipPath: "inset(0% 0% 100% 0% round 12px)" },
      {
        clipPath: "inset(0% 0% 0% 0% round 12px)",
        duration: 1.3,
        ease: "expo.inOut",
        stagger: { each: stagger, onComplete(this: gsap.core.Tween) { done(this.targets()[0] as HTMLElement); } },
        delay: Number(masks[0].dataset.revealDelay ?? 0),
      },
    );
}

function format(v: number, el: HTMLElement) {
  const decimals = Number(el.dataset.decimals ?? 0);
  return v.toLocaleString("en-GB", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}
