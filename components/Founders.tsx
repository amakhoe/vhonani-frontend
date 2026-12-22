import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { SOCIAL_GLYPHS } from "./footerPaths";
import Reveal from "./Reveal";
import TextReveal from "./TextReveal";

// TODO: fill in the profile addresses before launch. Same order as `founders.people` in the dictionaries (names and roles).
// photo: a picture in /public (cropped to a square from the top), e.g. "/founders/name.jpg". x / linkedin: full profile addresses.
// Without a photo a placeholder is shown; an icon without an address isn't clickable.
const PROFILES: { photo: string; x: string; linkedin: string }[] = [
  { photo: "/founders/amakhoe-karuseb.jpg", x: "", linkedin: "" },
];

/** Dotted head-and-shoulders figure shown until there is a real photo. */
function Placeholder({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full text-ink">
      <defs>
        <pattern id={id} width="1.6" height="1.6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <circle cx="0.8" cy="0.8" r="0.5" fill="currentColor" />
        </pattern>
      </defs>
      <g fill={`url(#${id})`}>
        <ellipse cx="50" cy="43" rx="15.5" ry="19" />
        <path d="M17 100c1-20 13-29 33-29s32 9 33 29Z" />
      </g>
    </svg>
  );
}

export default function Founders({ dict }: { dict: Dictionary["founders"] }) {
  return (
    <section id="founders" className="w-full bg-white px-4 py-20 text-center text-ink sm:px-8 sm:py-24 lg:px-12 lg:py-28">
      <TextReveal
        as="h2"
        text={dict.title}
        className="text-[clamp(1.5rem,2.2vw,2rem)] leading-tight font-medium tracking-[-0.02em] text-balance"
      />

      <ul className="mx-auto mt-12 flex max-w-[41.25rem] flex-wrap justify-center gap-x-8 gap-y-16 sm:mt-16">
        {dict.people.map((person, i) => {
          const { photo = "", x = "", linkedin = "" } = PROFILES[i] ?? {};
          const socials = [
            { label: "X", href: x, d: SOCIAL_GLYPHS.x },
            { label: "LinkedIn", href: linkedin, d: SOCIAL_GLYPHS.linkedin },
          ];
          return (
            <li key={i} className="w-full max-w-[19.625rem]">
              <Reveal delay={i * 120} className="flex flex-col items-center">
                <div className="relative aspect-square w-full overflow-hidden rounded-[4rem] border border-zinc-200">
                  {photo ? (
                    <Image src={photo} alt={person.name} fill sizes="314px" className="object-cover object-top grayscale" />
                  ) : (
                    <Placeholder id={`founder-dots-${i}`} />
                  )}
                </div>

                <h3 className="mt-9 text-2xl font-medium tracking-[-0.02em]">{person.name}</h3>
                <span aria-hidden="true" className="relative mt-8 block h-px w-16 bg-zinc-200">
                  <span className="absolute top-1/2 left-1/2 size-[3px] -translate-1/2 rounded-full bg-ink" />
                </span>
                <p className="mt-8 text-xl tracking-[-0.01em] text-zinc-500 italic">{person.role}</p>

                <ul className="mt-8 flex gap-5">
                  {socials.map((s) => {
                    const icon = (
                      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
                        <path d={s.d} />
                      </svg>
                    );
                    const box = "flex size-12 items-center justify-center rounded-full border border-zinc-200 text-zinc-500";
                    return (
                      <li key={s.label}>
                        {s.href ? (
                          <a
                            href={s.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${person.name}: ${s.label}`}
                            className={`${box} transition-colors hover:border-accent hover:text-accent-hover`}
                          >
                            {icon}
                          </a>
                        ) : (
                          <span aria-hidden="true" className={box}>
                            {icon}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
