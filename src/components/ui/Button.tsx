import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type Variant = "light" | "ghost-light" | "dark" | "outline";

const styles: Record<Variant, string> = {
  light: "bg-white text-navy border-white hover:bg-brand-green hover:border-brand-green hover:text-ink",
  "ghost-light": "bg-transparent text-white border-white/30 hover:border-white hover:bg-white/10",
  dark: "bg-navy text-white border-navy hover:bg-brand-navy hover:border-brand-navy",
  outline: "bg-transparent text-navy border-navy hover:bg-navy hover:text-white",
};

export const buttonClass = (variant: Variant = "dark", extra = "") =>
  `group/btn inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-button)] border px-6 py-3 text-base leading-none tracking-[-0.01em] transition-[background-color,border-color,color,transform] duration-300 ease-[var(--ease-out-quart)] active:scale-[0.98] ${styles[variant]} ${extra}`;

type Props = {
  href: string;
  variant?: Variant;
  children: ReactNode;
  arrow?: boolean;
  className?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "className">;

export function Button({ href, variant = "dark", children, arrow = false, className = "", ...rest }: Props) {
  const external = /^https?:/.test(href);
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <ArrowSwap />}
    </>
  );
  if (external)
    return (
      <a href={href} className={buttonClass(variant, className)} target="_blank" rel="noopener noreferrer">
        {inner}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  return (
    <Link href={href} className={buttonClass(variant, className)} {...rest}>
      {inner}
    </Link>
  );
}

/** Arrow that slides out and back in on hover, as on the reference site. */
export function ArrowSwap({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <span aria-hidden="true" className={`relative inline-flex overflow-hidden ${className}`} style={{ width: size, height: size }}>
      <ArrowUpRight
        size={size}
        strokeWidth={1.6}
        className="absolute inset-0 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-full group-hover:-translate-y-full group-hover/btn:translate-x-full group-hover/btn:-translate-y-full"
      />
      <ArrowUpRight
        size={size}
        strokeWidth={1.6}
        className="absolute inset-0 -translate-x-full translate-y-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover/btn:translate-x-0 group-hover/btn:translate-y-0"
      />
    </span>
  );
}
