import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { getDictionary } from "@/i18n/get-dictionary";
import ImageReveal from "./ImageReveal";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import TextReveal from "./TextReveal";

// Cover images (in /public) and live addresses, in the same order as `projects.items` in the dictionaries.
// TODO: the photos are temporary stock; replace them with pictures of each project (at least 1800px wide).
// TODO: fill in each `url`, e.g. "https://sigrest.co.mz". The "Visit" link only shows once there is one.
const PROJECTS: { image: string; url: string }[] = [
  { image: "/services/consulting.jpg", url: "" },
  { image: "/services/web.jpg", url: "" },
  { image: "/services/mobile.jpg", url: "" },
  { image: "/services/cloud.jpg", url: "" },
];

const two = (n: number) => String(n).padStart(2, "0");

export default async function Projects() {
  const { projects: t } = await getDictionary();

  return (
    <section id="projects" className="w-full bg-white px-4 pt-16 text-ink sm:px-8 sm:pt-20 lg:px-12 lg:pt-24">
      <SectionLabel text={t.eyebrow} />

      {/* Heading */}
      <div className="mt-10 grid gap-x-8 gap-y-6 sm:mt-14 lg:grid-cols-3">
        <TextReveal
          as="h2"
          text={t.title}
          className="text-[clamp(2.25rem,5vw,4.75rem)] leading-[1.02] font-medium tracking-[-0.03em] lg:col-span-2"
        />
        <Reveal delay={200}>
          <p className="max-w-md text-base leading-[1.4] lg:text-lg">{t.subtitle}</p>
        </Reveal>
      </div>

      {/* Cases */}
      <ul className="mt-14 sm:mt-20 lg:mt-24">
        {t.items.map((p, i) => {
          const { image, url } = PROJECTS[i];
          return (
            <li key={p.name} className="mb-12 border-b border-zinc-200 pb-12 last:mb-0">
              <article className="parallax grid gap-x-8 gap-y-8 lg:grid-cols-3">
                <ImageReveal className="parallax relative aspect-8/5 overflow-hidden bg-zinc-100 lg:col-span-2">
                  <div className="parallax-image absolute inset-0">
                    <Image src={image} alt={p.alt} fill sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
                  </div>
                </ImageReveal>

                <Reveal delay={150} className="parallax-drift [--drift:0rem] lg:[--drift:2.5rem]">
                  <p className="inline-block bg-zinc-100 px-2 py-1 font-mono text-xs tracking-[0.08em] uppercase">
                    {t.caseLabel} {two(i + 1)}/{two(t.items.length)}
                  </p>
                  <TextReveal as="h3" text={p.name} delay={300} className="mt-6 text-2xl font-medium tracking-[-0.02em] lg:mt-8" />
                  <p className="mt-3 font-mono text-[13px] tracking-[0.08em] uppercase">{p.tags.join(" / ")}</p>
                  <p className="mt-6 border-y border-zinc-200 py-6 text-base leading-[1.4] text-zinc-600">{p.description}</p>
                  <p className="mt-6 font-mono text-[13px] tracking-[0.08em] uppercase">{t.solutionLabel}:</p>
                  <p className="mt-5 text-base leading-[1.4] lg:text-lg">{p.solution}</p>

                  {url && (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/visit mt-8 inline-flex items-center gap-3 text-zinc-600 transition-colors hover:text-accent-hover lg:mt-10"
                    >
                      <span className="border-b border-current pb-0.5">
                        {t.visit} {p.name}
                      </span>
                      <ArrowUpRight
                        size={18}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover/visit:translate-x-0.5 group-hover/visit:-translate-y-0.5"
                      />
                    </a>
                  )}
                </Reveal>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
