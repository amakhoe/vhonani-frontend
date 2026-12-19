import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Reveal from "./Reveal";

const svg = (children: ReactNode) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

type Service = {
  title: string;
  href: string;
  description: string;
  tags: string[];
  icon: ReactNode;
  image: string;
  alt: string;
};

// Photos live in /public/services (free Unsplash stock) — replace the files with your own project photos any time.

const SERVICES: Service[] = [
  {
    title: "Web Development",
    href: "/services/web",
    description:
      "Fast, modern websites and web applications built to convert visitors into customers and scale with your business.",
    tags: ["Websites", "Web apps", "E-commerce"],
    image: "/services/web.jpg",
    alt: "Laptop showing code on a bright, tidy desk",
    icon: svg(
      <>
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4M7 8l-2 2 2 2M17 8l2 2-2 2M13 7l-2 6" />
      </>,
    ),
  },
  {
    title: "Mobile Apps",
    href: "/services/mobile",
    description:
      "Intuitive iOS and Android apps that put your services in your customers' pockets — designed, built and maintained.",
    tags: ["iOS", "Android", "Cross-platform"],
    image: "/services/mobile.jpg",
    alt: "Hand holding a smartphone with a mobile app on screen",
    icon: svg(
      <>
        <rect x="6" y="2" width="12" height="20" rx="2.5" />
        <path d="M11 18h2" />
      </>,
    ),
  },
  {
    title: "Cloud Solutions",
    href: "/services/cloud",
    description:
      "Secure, scalable infrastructure and automated workflows that keep your systems running smoothly around the clock.",
    tags: ["Hosting", "Migration", "Automation"],
    image: "/services/cloud.jpg",
    alt: "Server racks with network cabling in a data centre",
    icon: svg(<path d="M17.5 19a4.5 4.5 0 1 0-1.4-8.78A6 6 0 0 0 4.5 12.5 3.5 3.5 0 0 0 6 19z" />),
  },
  {
    title: "IT Consulting",
    href: "/services/consulting",
    description:
      "Practical technology strategy and support, so every investment you make in tech moves your business forward.",
    tags: ["Strategy", "Support", "Security"],
    image: "/services/consulting.jpg",
    alt: "Team planning a technology strategy with sticky notes on a whiteboard",
    icon: svg(
      <>
        <path d="M9 18h6M10 22h4" />
        <path d="M12 2a7 7 0 0 0-4 12.74V16h8v-1.26A7 7 0 0 0 12 2z" />
      </>,
    ),
  },
];

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export default function Services() {
  return (
    <section id="services" className="w-full bg-zinc-50 px-4 py-24 sm:px-8 sm:py-32 lg:px-12">
      {/* Heading */}
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
            <span className="h-2 w-2 rounded-full bg-orange-500" aria-hidden="true" />
            Our services
          </p>
          <h2 className="mt-5 text-[clamp(1.9rem,3.6vw,3.25rem)] leading-[1.08] font-medium tracking-[-0.03em] text-zinc-900">
            Everything your business needs to <span className="text-orange-500">grow digitally</span>
          </h2>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-5">
          <p className="max-w-md text-[15px] leading-relaxed text-zinc-600 lg:ml-auto">
            From the first line of code to ongoing support, we design, build and run the technology that keeps your
            business moving.
          </p>
        </Reveal>
      </div>

      {/* Cards */}
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {SERVICES.map((s, i) => (
          <li key={s.title}>
            <Reveal delay={i * 110} className="h-full">
              <Link
                href={s.href}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white p-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-xl hover:shadow-orange-500/10"
              >
                {/* Photo */}
                <div className="relative aspect-16/11 overflow-hidden rounded-2xl bg-zinc-200">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/45 via-black/0 to-black/10" />
                  <span className="absolute right-3 top-3 rounded-full bg-white/85 px-2.5 py-1 font-heading text-[11px] font-semibold tabular-nums text-zinc-800 backdrop-blur">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Icon overlapping the photo */}
                <span className="relative z-10 -mt-7 ml-5 flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-white bg-orange-50 text-orange-600 shadow-sm transition-all duration-300 group-hover:-rotate-6 group-hover:bg-linear-to-br group-hover:from-orange-500 group-hover:to-amber-400 group-hover:text-white">
                  {s.icon}
                </span>

                <div className="flex flex-1 flex-col px-4 pb-4">
                <h3 className="mt-4 text-[22px] font-medium tracking-[-0.02em] text-zinc-900">{s.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-zinc-600">{s.description}</p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <li key={t} className="rounded-full bg-zinc-100 px-3 py-1 text-[11px] font-medium text-zinc-600">
                      {t}
                    </li>
                  ))}
                </ul>

                <span className="mt-auto flex items-center gap-1.5 pt-8 text-[13px] font-semibold text-zinc-900 transition-colors group-hover:text-orange-600">
                  Learn more
                  <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <Arrow />
                  </span>
                </span>
                </div>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
