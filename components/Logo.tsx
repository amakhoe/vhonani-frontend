import Link from "next/link";

export default function Logo({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`} aria-label="Vhonani Tech home">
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
