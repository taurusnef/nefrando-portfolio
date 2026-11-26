import { ArrowUpRight, BriefcaseBusiness, Camera, Mail } from "lucide-react";
import { brandIcons } from "@/components/ui/brandIcons";
import { contact, contactSection } from "@/data/site";

const isDev = process.env.NODE_ENV === "development";

export function Contact() {
  const { label, heading, text } = contactSection;
  const hasAny = contact.email || contact.githubUrl || contact.linkedinUrl || contact.instagramUrl;

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden border-t border-line">
      {/* Decoration: big orange disc with a cream ring, clipped by the section.
          Below 1024px it only peeks in at the bottom so it never sits behind text. */}
      <div aria-hidden className="pointer-events-none absolute -z-10 -bottom-[15rem] -right-24 h-[22rem] w-[22rem] sm:-bottom-[17rem] sm:-right-16 sm:h-[26rem] sm:w-[26rem] lg:-bottom-64 lg:right-[-6rem] lg:h-[40rem] lg:w-[40rem]">
        <div className="absolute inset-0 rounded-full bg-orange" />
        <div className="absolute -inset-10 rounded-full border border-cream/20" />
        <div className="absolute -inset-24 rounded-full border border-cream/10" />
      </div>
      <svg aria-hidden className="pointer-events-none absolute right-10 top-16 hidden h-12 w-12 text-line lg:block" viewBox="0 0 48 48" fill="none">
        <path d="M8 4v8M4 8h8M36 28v8M32 32h8" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      <div className="mx-auto max-w-[88rem] px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
        <p className="type-label mb-6 flex items-center gap-3 text-muted">
          <span className="h-2 w-2 rounded-full bg-orange" aria-hidden />
          {label}
        </p>

        <h2 id="contact-title" className="type-display text-[clamp(3.1rem,11.5vw,9.75rem)] leading-[0.86]">
          {heading.map((line) => (
            <span key={line.text} className={`block ${line.accent ? "text-orange" : "text-cream"}`}>
              {line.text}
            </span>
          ))}
        </h2>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:items-end">
          <div className="flex items-start gap-5 lg:col-span-5">
            <span className="mt-3.5 hidden h-px w-12 flex-none bg-orange sm:block" aria-hidden />
            <div className="text-lg leading-relaxed text-muted sm:text-xl">
              {text.map((line) => (
                <p key={line}>{line}</p>
              ))}
              {contact.email && (
                <a href={`mailto:${contact.email}`} className="mt-5 inline-block break-all text-cream underline decoration-orange decoration-2 underline-offset-[6px] transition-colors hover:text-orange">
                  {contact.email}
                </a>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-7 lg:justify-end">
            {contact.email ? (
              <a
                href={`mailto:${contact.email}`}
                className="type-label group inline-flex items-center gap-2.5 rounded-full bg-orange px-6 py-4 font-medium text-charcoal ring-[5px] ring-charcoal transition-colors duration-200 hover:bg-cream"
              >
                <Mail className="h-4 w-4" aria-hidden />
                Get in Touch
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </a>
            ) : (
              <MissingHint what="email address" field="contact.email" />
            )}
            {contact.githubUrl ? (
              <ExternalButton href={contact.githubUrl} label="GitHub">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                  <path d={brandIcons.github} />
                </svg>
              </ExternalButton>
            ) : (
              <MissingHint what="GitHub link" field="contact.githubUrl" />
            )}
            {contact.linkedinUrl ? (
              <ExternalButton href={contact.linkedinUrl} label="LinkedIn">
                <BriefcaseBusiness className="h-4 w-4" aria-hidden />
              </ExternalButton>
            ) : (
              <MissingHint what="LinkedIn link" field="contact.linkedinUrl" />
            )}
            {contact.instagramUrl ? (
              <ExternalButton href={contact.instagramUrl} label="Instagram">
                <Camera className="h-4 w-4" aria-hidden />
              </ExternalButton>
            ) : (
              <MissingHint what="Instagram link" field="contact.instagramUrl" />
            )}
            {!hasAny && !isDev && <span className="sr-only">Contact details coming soon.</span>}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExternalButton({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="type-label group inline-flex items-center gap-2.5 rounded-full border border-line bg-charcoal px-6 py-4 text-cream transition-colors duration-200 hover:border-cream"
    >
      {children}
      {label}
      <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

/** Dev-only reminder for an empty contact field. Renders nothing in production builds. */
function MissingHint({ what, field }: { what: string; field: string }) {
  if (!isDev) return null;
  return (
    <span className="type-label inline-flex items-center rounded-full border border-dashed border-muted/60 bg-charcoal px-5 py-4 text-[0.68rem] text-muted">
      Add your {what}: {field} in src/data/site.ts
    </span>
  );
}
