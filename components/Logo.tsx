import Link from "next/link";

type LogoProps = {
  /** Localised home URL, e.g. "/pt" */
  href: string;
  /** Accessible name for the home link */
  label: string;
  className?: string;
  light?: boolean;
};

export default function Logo({ href, label, className = "", light = false }: LogoProps) {
  return (
    <Link href={href} className={`flex items-center gap-2 ${className}`} aria-label={label}>
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-orange-500 to-amber-400 text-white">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      </span>
      <span
        className={`font-heading text-lg font-bold tracking-tight transition-colors duration-300 ${
          light ? "text-white" : "text-zinc-900"
        }`}
      >
        Vhonani Tech
      </span>
    </Link>
  );
}
