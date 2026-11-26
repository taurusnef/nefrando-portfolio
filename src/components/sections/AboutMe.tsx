"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { about } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function AboutMe() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden border-t border-line">
      <div className="mx-auto grid max-w-[88rem] gap-14 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-12 lg:py-32">
        {/* Portrait: the artwork carries its own frame and halo, so it is shown whole. */}
        <motion.div
          className="mx-auto w-full max-w-[30rem] lg:col-span-5 lg:max-w-none"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease }}
        >
          <Image
            src={about.portrait.src}
            width={about.portrait.width}
            height={about.portrait.height}
            alt={about.portrait.alt}
            quality={90}
            sizes="(min-width: 1024px) 34vw, (min-width: 640px) 30rem, 92vw"
            // Fade the outer edge so the image's own background melts into the page (the frame sits well inside).
            className="h-auto w-full [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent),linear-gradient(to_bottom,transparent,black_5%,black_95%,transparent)]"
          />
        </motion.div>

        <div className="lg:col-span-7 lg:pl-6">
          <p className="type-label mb-5 flex items-center gap-3 text-muted">
            <span className="h-2 w-2 rounded-full bg-orange" aria-hidden />
            {about.label}
          </p>
          <h2 id="about-title" className="type-display text-[clamp(2.75rem,9vw,6.5rem)] leading-[0.88]">
            {about.heading.map((line) => (
              <span key={line.text} className={`block ${line.accent ? "text-orange" : "text-cream"}`}>
                {line.text}
              </span>
            ))}
          </h2>

          <p className="mt-10 max-w-2xl text-xl leading-snug text-cream sm:text-2xl">{about.lead}</p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{about.body}</p>

          <div className="mt-12">
            <p className="type-label mb-4 text-muted">{about.interestsTitle}</p>
            <ul className="grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
              {about.interests.map((item, i) => (
                <li key={item} className="flex items-baseline gap-4 border-b border-line py-4">
                  <span className="type-label text-[0.7rem] text-orange">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-cream/90">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <figure className="mt-12 flex items-start gap-5">
            <span className="mt-4 h-px w-10 flex-none bg-orange" aria-hidden />
            <blockquote className="type-display text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.02] text-cream">
              &ldquo;{about.quote}&rdquo;
            </blockquote>
          </figure>
        </div>
      </div>
    </section>
  );
}
