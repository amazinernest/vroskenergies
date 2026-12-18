"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Plus, X } from "lucide-react";
import { mainNav } from "@/content/navigation";
import { site } from "@/content/site";
import { ArrowSwap, buttonClass } from "@/components/ui/Button";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const pathname = usePathname();
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const triggerEl = trigger.current;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = panel.current?.querySelector<HTMLElement>("button, a");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && panel.current) {
        const f = Array.from(panel.current.querySelectorAll<HTMLElement>("a, button")).filter((el) => el.offsetParent !== null);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) {
          e.preventDefault();
          f[f.length - 1].focus();
        } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) {
          e.preventDefault();
          f[0].focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      triggerEl?.focus();
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="flex size-12 items-center justify-center rounded-[var(--radius-button)] border border-mist text-ink"
      >
        <span className="sr-only">Open menu</span>
        <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
          <span className="h-px w-full bg-current" />
          <span className="h-px w-full bg-current" />
          <span className="h-px w-3/5 bg-current" />
        </span>
      </button>

      {mounted && createPortal(
      <div
        id="mobile-menu"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-0 z-[70] flex flex-col bg-white transition-[opacity,visibility] duration-500 ease-[var(--ease-out-expo)] ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between px-5">
          <span className="text-sm text-slate">Menu</span>
          <button type="button" onClick={() => setOpen(false)} className="flex size-12 items-center justify-center rounded-[var(--radius-button)] border border-mist text-ink">
            <X size={20} strokeWidth={1.6} aria-hidden="true" />
            <span className="sr-only">Close menu</span>
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 pb-6">
          <ul>
            {mainNav.map((item, i) => (
              <li
                key={item.label}
                className={`border-b border-mist transition-[opacity,transform] duration-700 ease-[var(--ease-out-expo)] ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
                style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
              >
                {item.children ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={expanded === item.label}
                      onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                      className="flex w-full items-center justify-between py-4 text-left text-[28px] tracking-[-0.05em] text-ink"
                    >
                      {item.label}
                      <Plus size={22} strokeWidth={1.5} aria-hidden="true" className={`transition-transform duration-300 ${expanded === item.label ? "rotate-45" : ""}`} />
                    </button>
                    <div className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)] ${expanded === item.label ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <ul className="overflow-hidden">
                        <li>
                          <Link href={item.href} tabIndex={expanded === item.label ? 0 : -1} className="block py-2.5 text-[17px] text-green-deep">
                            {item.label === "Our Company" ? "Company Overview" : `${item.label} overview`}
                          </Link>
                        </li>
                        {item.children
                          .filter((c) => c.href !== item.href)
                          .map((c) => (
                            <li key={c.href}>
                              <Link href={c.href} tabIndex={expanded === item.label ? 0 : -1} className="block py-2.5 text-[17px] text-slate">
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        <li className="h-3" aria-hidden="true" />
                      </ul>
                    </div>
                  </>
                ) : (
                  <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} className="block py-4 text-[28px] tracking-[-0.05em] text-ink">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="shrink-0 border-t border-mist p-5">
          <Link href="/contact-us/" className={buttonClass("dark", "w-full")}>
            <span>Contact Us</span>
            <ArrowSwap size={16} />
          </Link>
          <a href={`mailto:${site.email}`} className="mt-4 block text-center text-sm text-slate">
            {site.email}
          </a>
        </div>
      </div>,
      document.body)}
    </div>
  );
}
