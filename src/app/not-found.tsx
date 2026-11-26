import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <main className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -right-32 top-10 h-[26rem] w-[26rem] rounded-full border border-orange/30" />
        <div className="relative mx-auto flex min-h-[calc(100svh-var(--header-h))] max-w-[88rem] flex-col justify-center px-5 py-20 sm:px-8 lg:px-12">
          <p className="type-label mb-5 flex items-center gap-3 text-muted">
            <span className="h-2 w-2 rounded-full bg-orange" aria-hidden />
            Error 404
          </p>
          <h1 className="type-display text-[clamp(3.25rem,11vw,9rem)] leading-[0.86]">
            Page not <span className="text-orange">found.</span>
          </h1>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">This page doesn&apos;t exist or has moved.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/" className="type-label inline-flex items-center gap-2.5 rounded-full bg-orange px-6 py-4 text-charcoal transition-colors hover:bg-cream">
              <ArrowLeft className="h-4 w-4" aria-hidden /> Back home
            </Link>
            <Link href="/#projects" className="type-label inline-flex items-center rounded-full border border-line px-6 py-4 text-cream transition-colors hover:border-cream">
              See projects
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
