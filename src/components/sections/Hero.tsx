import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { hero } from "@/data/site";

export function Hero() {
  return (
    <>
      {/* overflow-hidden keeps every decoration inside the hero, so nothing reaches the sticky header. */}
      <section
        id="home"
        aria-labelledby="hero-title"
        className="relative isolate overflow-hidden lg:min-h-[calc(100svh-var(--header-h))]"
      >
        <HeroDecor />

        <div className="mx-auto grid max-w-[88rem] grid-cols-1 gap-y-12 lg:gap-y-5 px-5 pb-10 pt-10 sm:px-8 sm:pt-14 lg:min-h-[calc(100svh-var(--header-h))] lg:grid-cols-12 lg:gap-x-10 lg:px-12 lg:pb-8 lg:pt-12">
          {/* Left: headline + copy */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="anim-fade-up type-label mb-6 flex items-center gap-3 text-muted sm:mb-8">
              <span className="h-2 w-2 shrink-0 rounded-full bg-orange" aria-hidden />
              {hero.kicker}
            </p>

            <h1
              id="hero-title"
              className="type-display text-[clamp(3.1rem,15vw,6.75rem)] leading-[0.86] lg:text-[clamp(4.25rem,min(8.4vw,calc((100svh-var(--header-h)-27.5rem)/4.3)),8rem)]"
            >
              {hero.headline.map((line, i) => (
                <span key={line.text} className="block overflow-hidden pb-[0.04em]">
                  <span
                    className={`anim-rise block ${line.accent ? "text-orange" : "text-cream"}`}
                    style={{ "--delay": `${0.08 + i * 0.07}s` } as React.CSSProperties}
                  >
                    {line.text}
                  </span>
                </span>
              ))}
            </h1>

            <div
              className="anim-fade-up mt-8 flex flex-col gap-8 sm:mt-10 lg:max-w-xl"
              style={{ "--delay": "0.45s" } as React.CSSProperties}
            >
              <div className="flex items-start gap-5">
                <span className="mt-3 hidden h-px w-12 shrink-0 bg-orange sm:block" aria-hidden />
                <p className="max-w-md text-base leading-relaxed text-muted sm:text-lg">{hero.description}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href={hero.primaryCta.href}
                  className="type-label group inline-flex items-center gap-2.5 rounded-full bg-orange px-6 py-4 font-medium text-charcoal transition-[background-color,transform] duration-200 hover:bg-cream active:scale-[0.98]"
                >
                  {hero.primaryCta.label}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </a>
                <a
                  href={hero.secondaryCta.href}
                  className="type-label inline-flex items-center gap-2.5 rounded-full border border-line px-6 py-4 text-cream transition-colors duration-200 hover:border-cream"
                >
                  {hero.secondaryCta.label}
                </a>
              </div>
            </div>
          </div>

          {/* Right: illustration in a fixed square frame (never stretched or cropped). */}
          <div className="anim-settle relative flex items-center justify-center lg:col-span-5">
            <div className="relative w-full max-w-[34rem] lg:max-w-[min(100%,calc(100svh-var(--header-h)-9rem))]">
              {/* corner brackets */}
              <span className="absolute -left-3 -top-3 h-8 w-8 border-l-2 border-t-2 border-orange" aria-hidden />
              <span className="absolute -bottom-3 -right-3 h-8 w-8 border-b-2 border-r-2 border-orange" aria-hidden />
              <div className="relative aspect-square overflow-hidden rounded-[1.75rem] border border-line bg-[#212121] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
                <Image
                  src={hero.image.src}
                  width={hero.image.width}
                  height={hero.image.height}
                  alt={hero.image.alt}
                  priority
                  fetchPriority="high"
                  quality={90}
                  sizes="(min-width: 1024px) 34rem, (min-width: 640px) 34rem, 92vw"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          </div>

          {/* Bottom strip */}
          <div className="flex items-center justify-between gap-6 border-t border-line pt-5 lg:col-span-12 lg:self-end">
            <a href="#process" className="type-label group inline-flex items-center gap-3 text-muted transition-colors hover:text-cream">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line transition-colors group-hover:border-orange">
                <ArrowDown className="h-3.5 w-3.5" aria-hidden />
              </span>
              Scroll to explore
            </a>
            <p className="type-label hidden text-muted sm:block">{hero.footnote}</p>
          </div>
        </div>
      </section>
    </>
  );
}

/** Thin orange geometry behind the content. Purely decorative. */
function HeroDecor() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {/* large outline ring behind the illustration */}
      <div className="absolute -right-40 top-16 h-[34rem] w-[34rem] rounded-full border border-orange/35 sm:-right-24 lg:-right-32 lg:top-1/2 lg:h-[46rem] lg:w-[46rem] lg:-translate-y-1/2" />
      {/* small solid dot */}
      <div className="absolute left-[56%] top-10 hidden h-3 w-3 rounded-full bg-orange lg:block" />
      {/* vertical hairline with ticks */}
      <div className="absolute bottom-24 left-[57.5%] top-24 hidden w-px bg-line/60 lg:block">
        <span className="absolute -left-1.5 top-0 h-px w-3 bg-orange" />
        <span className="absolute -left-1.5 top-1/2 h-px w-3 bg-orange" />
        <span className="absolute -left-1.5 bottom-0 h-px w-3 bg-orange" />
      </div>
      {/* plus-mark grid */}
      <svg className="absolute bottom-24 right-6 hidden h-16 w-28 text-line sm:block lg:bottom-[24%] lg:left-[44%] lg:right-auto" viewBox="0 0 112 64" fill="none">
        {[0, 1, 2, 3].map((c) =>
          [0, 1].map((r) => (
            <path key={`${c}-${r}`} d={`M${c * 32 + 6} ${r * 32 + 10}h8M${c * 32 + 10} ${r * 32 + 6}v8`} stroke="currentColor" strokeWidth="1.5" />
          )),
        )}
      </svg>
      {/* half-circle outline accent, upper left */}
      <div className="absolute -left-24 -top-24 h-48 w-48 rounded-full border border-line/70" />
    </div>
  );
}
