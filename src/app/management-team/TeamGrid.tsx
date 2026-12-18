"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { TeamMember } from "@/content/team";

const initials = (name: string) =>
  name
    .replace(/,.*$/, "")
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

/** Management cards; each opens a full biography in a native, focus-managed dialog. */
export function TeamGrid({ team }: { team: TeamMember[] }) {
  const [active, setActive] = useState<TeamMember | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (active && !d.open) d.showModal();
    if (!active && d.open) d.close();
  }, [active]);

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
        {team.map((m, i) => (
          <li key={m.slug} data-reveal>
            <button
              type="button"
              onClick={() => setActive(m)}
              aria-haspopup="dialog"
              className="group flex h-full w-full flex-col rounded-[var(--radius-media)] border border-mist bg-white p-2 text-left transition-[box-shadow,border-color] duration-500 hover:border-transparent hover:shadow-[0_24px_60px_-30px_rgba(6,20,43,0.35)]"
            >
              <span className={`relative flex aspect-[5/4] items-end overflow-hidden rounded-[10px] p-6 ${i === 0 ? "bg-navy" : "bg-linen"}`}>
                {m.photo ? (
                  <Image src={m.photo} alt={`Portrait of ${m.name}`} fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover" />
                ) : (
                  <span aria-hidden="true" className={`text-[clamp(4rem,3rem+3vw,6rem)] leading-none tracking-[-0.07em] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-1 ${i === 0 ? "text-brand-green" : "text-navy/80"}`}>
                    {initials(m.name)}
                  </span>
                )}
                <span className={`absolute right-4 top-4 flex size-10 items-center justify-center rounded-full border transition-colors ${i === 0 ? "border-white/25 text-white group-hover:bg-brand-green group-hover:text-ink" : "border-navy/15 text-navy group-hover:bg-navy group-hover:text-white"}`}>
                  <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
                </span>
              </span>
              <span className="flex flex-1 flex-col p-5">
                <span className="text-[22px] leading-tight tracking-[-0.04em] text-ink">{m.name}</span>
                <span className="mt-1.5 text-[15px] text-slate">{m.role}</span>
                <span className="mt-4 text-[14px] text-green-deep underline-offset-4 group-hover:underline">Read profile</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setActive(null)}
        onClick={(e) => e.target === dialog.current && setActive(null)}
        aria-labelledby="profile-name"
        className="m-auto max-h-[min(88svh,820px)] w-[min(760px,calc(100vw-24px))] overflow-hidden rounded-[16px] bg-white p-0 text-ink backdrop:bg-[rgba(6,20,43,0.6)] backdrop:backdrop-blur-sm open:animate-[fade-up_400ms_var(--ease-out-expo)]"
      >
        {active && (
          <div className="flex max-h-[min(88svh,820px)] flex-col">
            <div className="flex items-start justify-between gap-6 border-b border-mist p-6 sm:p-8">
              <div>
                <p className="text-[14px] text-green-deep">Management team</p>
                <h2 id="profile-name" className="mt-2 t-h3 text-ink">
                  {active.name}
                </h2>
                <p className="mt-1 text-[15px] text-slate">{active.role}</p>
              </div>
              <button type="button" onClick={() => setActive(null)} className="flex size-11 shrink-0 items-center justify-center rounded-full border border-mist hover:border-ink" autoFocus>
                <X size={18} aria-hidden="true" />
                <span className="sr-only">Close profile</span>
              </button>
            </div>
            <div className="space-y-5 overflow-y-auto p-6 text-[17px] leading-[1.7] text-[#283247] sm:p-8">
              {active.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
