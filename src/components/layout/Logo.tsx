import Image from "next/image";
import Link from "next/link";

// Official Vrosk Energies logo (from the current website). The light version recolours only the
// navy wordmark to white for use on dark backgrounds; the green flame is unchanged.
export function Logo({ tone = "dark", className = "", priority }: { tone?: "dark" | "light"; className?: string; priority?: boolean }) {
  return (
    <Link href="/" aria-label="Vrosk Energies home" className={`inline-flex shrink-0 items-center ${className}`}>
      <Image
        src={tone === "light" ? "/brand/vrosk-logo-light.png" : "/brand/vrosk-logo.png"}
        alt="Vrosk Energies"
        width={222}
        height={134}
        priority={priority}
        unoptimized
        className="h-11 w-auto lg:h-[52px]"
      />
    </Link>
  );
}
