import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { brand, contact, footer, navLinks } from "@/data/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const elsewhere = [
    contact.email && { label: "Email", href: `mailto:${contact.email}`, external: false },
    contact.githubUrl && { label: "GitHub", href: contact.githubUrl, external: true },
    contact.linkedinUrl && { label: "LinkedIn", href: contact.linkedinUrl, external: true },
    contact.instagramUrl && { label: "Instagram", href: contact.instagramUrl, external: true },
  ].filter(Boolean) as { label: string; href: string; external: boolean }[];

  return (
    <footer className="relative overflow-hidden border-t border-line bg-charcoal">
      <div className="mx-auto max-w-[88rem] px-5 pt-16 sm:px-8 lg:px-12 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Link href="/#home" className="inline-flex items-center gap-3" aria-label={`${brand.name}, back to the home page`}>
              <Image src={brand.logo.mark} width={brand.logo.markWidth} height={brand.logo.markHeight} alt="" className="h-9 w-auto" />
              <span className="type-display text-[1.75rem] leading-none tracking-[0.04em] text-cream">{brand.name}</span>
            </Link>
            <p className="type-label mt-5 text-muted">{brand.positioning}</p>
            <p className="mt-6 max-w-sm text-lg leading-snug text-cream/85">{footer.tagline}</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6">
            <div>
              <p className="type-label mb-4 text-muted">Sitemap</p>
              <ul className="flex flex-col gap-2.5">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-cream/85 transition-colors hover:text-orange">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {elsewhere.length > 0 && (
              <div>
                <p className="type-label mb-4 text-muted">Elsewhere</p>
                <ul className="flex flex-col gap-2.5">
                  {elsewhere.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        {...(l.external && { target: "_blank", rel: "noopener noreferrer" })}
                        className="group inline-flex items-center gap-1.5 text-cream/85 transition-colors hover:text-orange"
                      >
                        {l.label}
                        {l.external && <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />}
                        {l.external && <span className="sr-only">(opens in a new tab)</span>}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="col-span-2 flex sm:col-span-1 sm:justify-end">
              {/* "#top" scrolls to the top of any page, no script needed. */}
              <a href="#top" className="type-label group inline-flex h-fit items-center gap-3 text-muted transition-colors hover:text-cream">
                Back to top
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line transition-colors group-hover:border-orange group-hover:bg-orange group-hover:text-charcoal">
                  <ArrowUp className="h-4 w-4" aria-hidden />
                </span>
              </a>
            </div>
          </nav>
        </div>

        {/* Oversized outlined wordmark */}
        <p
          aria-hidden
          className="type-display pointer-events-none mt-16 select-none text-center text-[19vw] leading-[0.78] text-transparent [-webkit-text-stroke:1px_var(--color-line)] xl:text-[18.5rem]"
        >
          {brand.name}
        </p>

        <div className="flex flex-col gap-3 border-t border-line py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="type-label text-muted">
            © {year} {brand.name}
          </p>
          <p className="type-label text-muted">Design → Build → Ship</p>
        </div>
      </div>
    </footer>
  );
}
