import { ArrowRight } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";

const VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_204221_5339e40b-e73d-4ab0-9c65-79c18c66fd50.mp4";

/** Full-screen hero over a looping video. The fixed navbar (80px) sits on top of it. */
export default function Hero({ dict }: { dict: Dictionary["hero"] }) {
  return (
    <section className="relative h-screen min-h-140 w-full overflow-hidden bg-black pt-20 font-geist">
      {/* Decorative; hidden for visitors who prefer reduced motion */}
      <video
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-[70%_center] motion-reduce:hidden"
        src={VIDEO}
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="relative z-10 flex h-full flex-col justify-between px-6 pt-12 pb-10 sm:pt-16 sm:pb-12 md:px-12 md:pt-20 md:pb-16 lg:px-16">
        <div className="max-w-3xl">
          <p className="mb-4 animate-[fadeSlideUp_0.8s_ease_0.2s_both] text-xs text-white/90 motion-reduce:animate-none sm:mb-6 sm:text-sm">
            {dict.badge}
          </p>
          <h1 className="animate-[fadeSlideUp_0.8s_ease_0.4s_both] font-geist text-3xl leading-[1.1] font-medium tracking-tight text-white motion-reduce:animate-none sm:text-5xl md:text-6xl lg:text-7xl">
            {dict.titleLines.map((line, i) => (
              <span key={line}>
                {i > 0 && <br />}
                {line}{" "}
              </span>
            ))}
          </h1>
        </div>

        <div>
          <p className="mb-5 max-w-sm animate-[fadeSlideUp_0.8s_ease_0.7s_both] text-sm leading-relaxed text-white/60 motion-reduce:animate-none sm:mb-6 sm:max-w-lg sm:text-base md:text-lg">
            {dict.subtitle}
          </p>
          {/* The wrapper animates, so its transform doesn't block the button's hover scale */}
          <div className="animate-[fadeSlideUp_0.8s_ease_0.9s_both] motion-reduce:animate-none">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-black transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-6 sm:py-3"
            >
              {dict.cta}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
