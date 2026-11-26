import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectCover } from "./ProjectCover";

type Props = { project: Project; index: number; total: number; prev: Project; next: Project };

type Section = { id: string; title: string; content: React.ReactNode };

/** Editorial project page. Each section renders only when its data exists, so nothing is padded or invented. */
export function ProjectDetail({ project, index, total, prev, next }: Props) {
  const number = String(index + 1).padStart(2, "0");
  const sections = buildSections(project);

  return (
    <>
      {/* Intro */}
      <section aria-labelledby="project-title" className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full border border-orange/25" />
        <div className="relative mx-auto max-w-[88rem] px-5 pb-12 pt-8 sm:px-8 sm:pt-10 lg:px-12 lg:pb-16">
          <div className="mb-12 flex items-center justify-between gap-4 sm:mb-16">
            <Link href="/#projects" className="type-label group inline-flex items-center gap-3 text-muted transition-colors hover:text-cream">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line transition-colors group-hover:border-orange group-hover:text-orange">
                <ArrowLeft className="h-4 w-4" aria-hidden />
              </span>
              All projects
            </Link>
            <p className="type-label text-muted">
              Project <span className="text-cream">{number}</span> / {String(total).padStart(2, "0")}
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="type-label mb-5 flex items-center gap-3 text-orange">
                <span className="h-2 w-2 rounded-full bg-orange" aria-hidden />
                {project.category}
              </p>
              <h1 id="project-title" className="type-display text-[clamp(3.25rem,10vw,8.5rem)] leading-[0.86] text-cream">
                {project.name}
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{project.summary}</p>
            </div>

            <dl className="lg:col-span-5">
              <MetaRow label="Category">{project.category}</MetaRow>
              {project.status && <MetaRow label="Status">{project.status}</MetaRow>}
              <MetaRow label={isTechStack(project) ? "Stack" : "Topics"}>{project.tags.join(" · ")}</MetaRow>
              {project.links && project.links.length > 0 && (
                <MetaRow label="Links">
                  <span className="flex flex-wrap gap-3">
                    {project.links.map((link, linkIndex) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`type-label inline-flex items-center gap-2 rounded-full px-4 py-2 transition-colors ${
                          linkIndex === 0
                            ? "bg-orange text-charcoal hover:bg-cream"
                            : "border border-line text-cream hover:border-cream"
                        }`}
                      >
                        {link.label}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ))}
                  </span>
                </MetaRow>
              )}
            </dl>
          </div>
        </div>

        {/* Cover / hero image */}
        <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-line sm:aspect-[16/9] lg:aspect-[21/9] lg:rounded-[2rem]">
            {project.thumbnail ? (
              <Image
                src={project.thumbnail.src}
                width={project.thumbnail.width}
                height={project.thumbnail.height}
                alt={project.thumbnail.alt}
                priority
                sizes="(min-width: 1408px) 82rem, 92vw"
                className="h-full w-full object-cover"
              />
            ) : (
              <ProjectCover project={project} index={index} />
            )}
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="mx-auto grid max-w-[88rem] gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-28">
        <aside className="lg:col-span-3">
          <nav aria-label="On this page" className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
            <p className="type-label mb-4 text-muted">On this page</p>
            <ol className="border-t border-line">
              {sections.map((s, i) => (
                <li key={s.id} className="border-b border-line">
                  <a href={`#${s.id}`} className="group flex items-baseline gap-4 py-3 text-cream/85 transition-colors hover:text-orange">
                    <span className="type-label text-[0.68rem] text-muted group-hover:text-orange">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[0.95rem]">{s.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="flex flex-col gap-20 lg:col-span-9 lg:gap-24">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`}>
              <div className="mb-8 flex items-baseline gap-5 border-b border-line pb-5">
                <span className="type-label text-orange">{String(i + 1).padStart(2, "0")}</span>
                <h2 id={`${s.id}-title`} className="type-display text-[clamp(2rem,4.5vw,3.25rem)] leading-[0.95] text-cream">
                  {s.title}
                </h2>
              </div>
              {s.content}
            </section>
          ))}
        </article>
      </div>

      {/* Prev / next */}
      <nav aria-label="More projects" className="border-t border-line">
        <div className="mx-auto grid max-w-[88rem] gap-4 px-5 py-14 sm:px-8 md:grid-cols-2 lg:px-12 lg:py-20">
          <PagerLink project={prev} direction="prev" />
          <PagerLink project={next} direction="next" />
        </div>
        <div className="mx-auto max-w-[88rem] px-5 pb-16 sm:px-8 lg:px-12">
          <Link href="/#projects" className="type-label group inline-flex items-center gap-3 text-muted transition-colors hover:text-cream">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" aria-hidden />
            Back to all projects
          </Link>
        </div>
      </nav>
    </>
  );
}

function buildSections(p: Project): Section[] {
  const s: Section[] = [];

  // The summary already opens the page, so Overview only appears when longer overview text is supplied.
  if (p.overview?.length) {
    s.push({
      id: "overview",
      title: "Overview",
      content: (
        <div className="flex max-w-3xl flex-col gap-5 text-lg leading-relaxed text-cream/85">
          {p.overview.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>
      ),
    });
  }

  if (p.problem || p.objectives?.length) {
    s.push({
      id: "objectives",
      title: "Problem & objectives",
      content: (
        <div className="grid gap-10 md:grid-cols-2">
          {p.problem && (
            <div>
              <p className="type-label mb-3 text-muted">The problem</p>
              <p className="text-lg leading-relaxed text-cream/85">{p.problem}</p>
            </div>
          )}
          {p.objectives?.length ? (
            <div>
              <p className="type-label mb-3 text-muted">Objectives</p>
              <ul className="flex flex-col gap-3">
                {p.objectives.map((o) => (
                  <li key={o} className="flex gap-3 text-cream/85">
                    <span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-orange" aria-hidden />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ),
    });
  }

  if (p.process?.length) {
    s.push({
      id: "process",
      title: "Development process",
      content: (
        <ol className="relative flex flex-col gap-8 border-l border-line pl-8">
          {p.process.map((step, i) => (
            <li key={step.title} className="relative">
              <span className="absolute -left-[2.35rem] top-1 h-3 w-3 rounded-full border-2 border-orange bg-charcoal" aria-hidden />
              <p className="type-label mb-1 text-orange">Step {String(i + 1).padStart(2, "0")}</p>
              <h3 className="text-xl font-semibold text-cream">{step.title}</h3>
              <p className="mt-2 max-w-2xl leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      ),
    });
  }

  if (p.focus?.length) {
    s.push({
      id: "features",
      title: "Key features & focus",
      content: (
        <ul className="grid gap-3 sm:grid-cols-2">
          {p.focus.map((f, i) => (
            <li key={f} className="flex items-center gap-5 rounded-2xl border border-line bg-charcoal-2 px-5 py-5">
              <span className="type-display text-3xl leading-none text-orange">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[1.05rem] text-cream">{f}</span>
            </li>
          ))}
        </ul>
      ),
    });
  }

  s.push({
    id: "stack",
    title: isTechStack(p) ? "Technology stack" : "Topics",
    content: (
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {p.tags.map((t) => (
          <li key={t} className="flex min-h-24 flex-col justify-between rounded-2xl border border-line p-4 transition-colors hover:border-orange/60">
            <span className="h-2 w-2 rounded-full bg-orange" aria-hidden />
            <span className="type-label mt-6 text-[0.72rem] text-cream">{t}</span>
          </li>
        ))}
      </ul>
    ),
  });

  if (p.screenshots?.length) {
    s.push({
      id: "screenshots",
      title: "Screenshots",
      content: (
        <div className="flex flex-col gap-10">
          {p.screenshots.map((shot) => (
            <figure key={shot.src}>
              <div className="overflow-hidden rounded-[1.5rem] border border-line bg-charcoal-2">
                <Image src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} sizes="(min-width: 1408px) 60rem, (min-width: 1024px) 70vw, 92vw" className="h-auto w-full" />
              </div>
              {shot.caption && <figcaption className="type-label mt-3 text-muted">{shot.caption}</figcaption>}
            </figure>
          ))}
        </div>
      ),
    });
  }

  if (p.notes?.length) {
    s.push({
      id: "notes",
      title: "Development notes",
      content: (
        <ul className="flex max-w-3xl flex-col divide-y divide-line border-y border-line">
          {p.notes.map((n) => (
            <li key={n} className="py-4 leading-relaxed text-cream/85">
              {n}
            </li>
          ))}
        </ul>
      ),
    });
  }

  return s;
}

function isTechStack(p: Project) {
  return !p.tagsAreTopics;
}

function MetaRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4 border-t border-line py-4 last:border-b">
      <dt className="type-label text-muted">{label}</dt>
      <dd className="text-cream">{children}</dd>
    </div>
  );
}

function PagerLink({ project, direction }: { project: Project; direction: "prev" | "next" }) {
  const isNext = direction === "next";
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group flex items-center justify-start gap-6 rounded-[1.5rem] border border-line bg-charcoal-2 p-6 transition-colors hover:border-orange/70 sm:p-8 ${isNext ? "md:flex-row-reverse md:text-right" : ""}`}
    >
      <span className="inline-flex h-12 w-12 flex-none items-center justify-center rounded-full border border-line text-cream transition-colors group-hover:border-orange group-hover:bg-orange group-hover:text-charcoal">
        {isNext ? <ArrowRight className="h-4 w-4" aria-hidden /> : <ArrowLeft className="h-4 w-4" aria-hidden />}
      </span>
      <span className="flex flex-col gap-2">
        <span className="type-label text-muted">{isNext ? "Next project" : "Previous project"}</span>
        <span className="type-display text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[0.95] text-cream">{project.name}</span>
        <span className="type-label text-[0.7rem] text-orange">{project.category}</span>
      </span>
    </Link>
  );
}
