import type { ReactNode } from "react";

export function Label({ children, tone = "dark", className = "" }: { children: ReactNode; tone?: "dark" | "light"; className?: string }) {
  return (
    <p className={`flex items-center gap-2.5 text-[15px] leading-none tracking-[-0.01em] ${tone === "light" ? "text-white" : "text-ink"} ${className}`}>
      <span aria-hidden="true" className="size-2 shrink-0 bg-brand-green" />
      {children}
    </p>
  );
}

type Props = {
  label: string;
  title: ReactNode;
  as?: "h1" | "h2";
  tone?: "dark" | "light";
  aside?: ReactNode;
  className?: string;
  titleClassName?: string;
};

/** Label + large heading on the left, optional copy or action on the right (reference section pattern). */
export function SectionHeader({ label, title, as: Tag = "h2", tone = "dark", aside, className = "", titleClassName = "" }: Props) {
  return (
    <div className={`grid gap-8 md:grid-cols-12 md:items-end ${className}`}>
      <div className={aside ? "md:col-span-7" : "md:col-span-12"}>
        <Label tone={tone}>{label}</Label>
        <Tag data-split className={`t-h2 mt-6 max-w-[19ch] text-balance ${tone === "light" ? "text-white" : "text-ink"} ${titleClassName}`}>
          {title}
        </Tag>
      </div>
      {aside && (
        <div data-reveal className={`md:col-span-5 md:col-start-8 md:justify-self-end md:max-w-[420px] ${tone === "light" ? "text-white/80" : "text-slate"}`}>
          {aside}
        </div>
      )}
    </div>
  );
}
