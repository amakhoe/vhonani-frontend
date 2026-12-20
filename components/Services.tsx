import Image from "next/image";
import Link from "next/link";
import { localize } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import Reveal from "./Reveal";

// Links and photos (in /public/services, free Unsplash stock — replace any time).
// Titles, descriptions and alt text come from the dictionary, in the same order.
const SERVICES = [
  { href: "/services/web", image: "/services/web.jpg" },
  { href: "/services/mobile", image: "/services/mobile.jpg" },
  { href: "/services/cloud", image: "/services/cloud.jpg" },
  { href: "/services/consulting", image: "/services/consulting.jpg" },
];

export default async function Services() {
  const lang = await getLocale();
  const { services: t } = await getDictionary();
  const items = SERVICES.map((s, i) => ({ ...s, ...t.items[i], href: localize(lang, s.href) }));

  return (
    <section
      id="services"
      className="w-full bg-[#1c1c1c] px-4 py-20 sm:px-8 sm:py-24 lg:px-12"
      style={{
        backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    >
      {/* Heading */}
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-medium tracking-[-0.02em] text-white">
          {t.title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-white/50 sm:text-base">{t.subtitle}</p>
      </Reveal>

      {/* Cards */}
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((s, i) => (
          <li key={s.href}>
            <Reveal delay={i * 110} className="h-full">
              <Link
                href={s.href}
                className="group relative block aspect-8/7 overflow-hidden rounded-2xl bg-zinc-800 outline-none ring-white/40 focus-visible:ring-2"
              >
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />

                {/* Dark fade from the top so the text is always readable */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-b from-black/85 via-black/45 via-45% to-transparent"
                />

                <div className="relative p-7 sm:p-8">
                  <h3 className="text-[20px] font-medium tracking-[-0.01em] text-white">{s.title}</h3>
                  <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-white/80">{s.description}</p>
                </div>

                {/* Hover arrow */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-6 right-6 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white text-zinc-900 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
