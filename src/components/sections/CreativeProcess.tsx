"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { processSection, type ProcessStep } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function CreativeProcess() {
  const { label, heading, intro, flow, steps } = processSection;

  return (
    <section id="process" aria-labelledby="process-title" className="relative overflow-hidden border-t border-line">
      <div className="mx-auto max-w-[88rem] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        {/* Section heading */}
        <div className="mb-12 grid gap-8 lg:mb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="type-label mb-5 flex items-center gap-3 text-muted">
              <span className="h-2 w-2 rounded-full bg-orange" aria-hidden />
              {label}
            </p>
            <h2 id="process-title" className="type-display text-[clamp(2.75rem,9vw,6.5rem)] leading-[0.88]">
              {heading.map((line) => (
                <span key={line.text} className={`block ${line.accent ? "text-orange" : "text-cream"}`}>
                  {line.text}
                </span>
              ))}
            </h2>
          </div>
          <div className="flex flex-col gap-5 lg:col-span-5 lg:items-end lg:text-right">
            <p className="max-w-sm text-base leading-relaxed text-muted sm:text-lg">{intro}</p>
            <p className="type-label text-cream">{flow}</p>
          </div>
        </div>

        {/* Cards: stacked below 1280px (keeps the text inside the artwork readable), three across above. */}
        <ol className="mx-auto grid max-w-[46rem] gap-6 sm:gap-8 xl:max-w-none xl:grid-cols-3 xl:gap-7">
          {steps.map((step, i) => (
            <ProcessCard key={step.number} step={step} index={i} isLast={i === steps.length - 1} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function ProcessCard({ step, index, isLast }: { step: ProcessStep; index: number; isLast: boolean }) {
  return (
    <motion.li
      className="relative"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease }}
    >
      <article className="group relative">
        {/* The artwork already shows "NN / TITLE" and the line; this copy is for screen readers. */}
        <h3 className="sr-only">
          {step.number} / {step.title}
        </h3>
        <p className="sr-only">{step.text}</p>

        <div className="relative overflow-hidden rounded-[1.5rem] border border-line bg-[#242222] shadow-[0_24px_48px_-28px_rgba(0,0,0,0.7)] transition-[border-color,box-shadow,transform] duration-300 ease-out group-hover:border-orange/70 group-hover:shadow-[0_32px_60px_-28px_rgba(255,90,31,0.28)] motion-safe:group-hover:-translate-y-1.5">
          <Image
            src={step.image.src}
            width={step.image.width}
            height={step.image.height}
            alt={step.image.alt}
            quality={90}
            sizes="(min-width: 1280px) 28rem, (min-width: 768px) 46rem, 92vw"
            className="h-auto w-full transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.015]"
          />
        </div>
      </article>

      {/* Arrow between cards (desktop row only). */}
      {!isLast && (
        <span
          aria-hidden
          className="absolute -right-[1.875rem] top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-charcoal text-orange xl:flex"
        >
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      )}
    </motion.li>
  );
}
