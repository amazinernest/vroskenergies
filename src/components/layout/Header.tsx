"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { mainNav, type NavItem } from "@/content/navigation";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { ArrowSwap, buttonClass } from "@/components/ui/Button";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const lastY = useRef(0);

  useEffect(() => setOpen(null), [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      setHidden(y > 400 && y > lastY.current + 4);
      if (y < lastY.current - 4) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const enter = useCallback((label: string) => {
    window.clearTimeout(closeTimer.current);
    setOpen(label);
  }, []);
  const leave = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(null), 160);
  }, []);

  const isActive = (item: NavItem) =>
    item.href === "/" ? pathname === "/" : pathname.startsWith(item.href) || item.children?.some((c) => pathname.startsWith(c.href));

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-expo)] ${
        hidden && !open ? "-translate-y-full" : ""
      } ${scrolled ? "shadow-[0_1px_0_rgba(6,20,43,0.08)]" : ""}`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <div className="relative mx-auto flex h-[var(--header-h)] max-w-[1440px] items-center justify-between gap-4 px-5 lg:px-8 xl:px-20">
        <Logo priority />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-0 xl:gap-1">
            {mainNav.map((item) => (
              <li key={item.label} onMouseEnter={() => item.children && enter(item.label)} onMouseLeave={() => item.children && leave()} className="relative">
                {item.children ? (
                  <button
                    type="button"
                    aria-expanded={open === item.label}
                    aria-controls={`menu-${item.label}`}
                    onClick={() => setOpen(open === item.label ? null : item.label)}
                    className={`flex items-center gap-1 rounded-lg px-2.5 py-2 xl:px-3 text-[15px] tracking-[-0.01em] transition-colors hover:text-green-deep xl:text-base ${
                      isActive(item) ? "text-green-deep" : "text-ink"
                    }`}
                  >
                    {item.label}
                    <ChevronDown size={16} strokeWidth={1.8} aria-hidden="true" className={`transition-transform duration-300 ${open === item.label ? "rotate-180" : ""}`} />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    aria-current={isActive(item) ? "page" : undefined}
                    className={`block rounded-lg px-2.5 py-2 xl:px-3 text-[15px] tracking-[-0.01em] transition-colors hover:text-green-deep xl:text-base ${isActive(item) ? "text-green-deep" : "text-ink"}`}
                  >
                    {item.label}
                  </Link>
                )}
                {item.children && <Dropdown item={item} open={open === item.label} onNavigate={() => setOpen(null)} />}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:block">
            <Link href="/contact-us/" className={buttonClass("outline")}>
              <span>Contact Us</span>
              <ArrowSwap size={16} />
            </Link>
          </span>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

function Dropdown({ item, open, onNavigate }: { item: NavItem; open: boolean; onNavigate: () => void }) {
  const wide = Boolean(item.feature);
  return (
    <div
      id={`menu-${item.label}`}
      className={`absolute top-full pt-3 ${wide ? "left-1/2 w-[min(760px,calc(100vw-160px))] -translate-x-1/2" : "left-0 w-[320px]"} ${
        open ? "visible" : "invisible"
      }`}
    >
      <div
        className={`origin-top rounded-[14px] border border-mist bg-white p-3 shadow-[0_24px_60px_-20px_rgba(6,20,43,0.25)] transition-[opacity,transform] duration-300 ease-[var(--ease-out-expo)] ${
          open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
        } ${wide ? "grid grid-cols-[1.25fr_1fr] gap-3" : ""}`}
      >
        <ul className={wide ? "grid grid-cols-1 gap-0.5" : "grid gap-0.5"}>
          {item.children!.map((c) => (
            <li key={c.href}>
              <Link href={c.href} onClick={onNavigate} tabIndex={open ? 0 : -1} className="group block rounded-[10px] px-4 py-3 transition-colors hover:bg-linen focus-visible:bg-linen">
                <span className="flex items-center justify-between text-[15px] text-ink">
                  {c.label}
                  <span aria-hidden="true" className="text-green-deep opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100">→</span>
                </span>
                {c.description && <span className="mt-0.5 block text-[13px] leading-snug text-slate">{c.description}</span>}
              </Link>
            </li>
          ))}
        </ul>
        {item.feature && (
          <Link href={item.feature.href} onClick={onNavigate} tabIndex={open ? 0 : -1} className="group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-[10px] p-5 text-white">
            <Image src={item.feature.photo.src} alt="" fill sizes="320px" className="object-cover transition-transform duration-1000 ease-[var(--ease-out-expo)] group-hover:scale-105" />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
            <span className="relative text-lg tracking-[-0.03em]">{item.feature.title}</span>
            <span className="relative mt-1 text-sm text-white/80">{item.feature.text}</span>
          </Link>
        )}
      </div>
    </div>
  );
}
