import Link from "next/link";

/**
 * Official Vhonani Tech logo (public/logo.png), used as a mask so it can be
 * shown in any colour: brand blue on light backgrounds, white on dark ones.
 */
export default function Logo({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <Link href="/" className={`flex items-center ${className}`} aria-label="Vhonani Tech — home">
      <span
        role="img"
        aria-label="Vhonani Tech"
        className={`block h-7 transition-colors duration-300 ${light ? "bg-white" : "bg-brand-700"}`}
        style={{
          aspectRatio: "695 / 92",
          maskImage: "url(/logo.png)",
          WebkitMaskImage: "url(/logo.png)",
          maskSize: "contain",
          WebkitMaskSize: "contain",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskPosition: "left center",
          WebkitMaskPosition: "left center",
        }}
      />
    </Link>
  );
}
