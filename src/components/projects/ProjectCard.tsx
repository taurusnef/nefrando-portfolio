import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectCover } from "./ProjectCover";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="group relative flex w-full flex-col overflow-hidden rounded-[1.5rem] border border-line bg-charcoal-2 transition-colors duration-300 hover:border-orange/70 has-[a:focus-visible]:border-orange has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-orange">
      {/* Thumbnail: real image when provided, otherwise the designed cover. */}
      <div className="relative m-2 aspect-[16/11] overflow-hidden rounded-[1.1rem]">
        <div className="h-full w-full transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]">
          {project.thumbnail ? (
            <Image
              src={project.thumbnail.src}
              width={project.thumbnail.width}
              height={project.thumbnail.height}
              alt={project.thumbnail.alt}
              draggable={false}
              sizes="(min-width: 1280px) 28rem, (min-width: 768px) 45vw, 90vw"
              className="h-full w-full object-cover"
            />
          ) : (
            <ProjectCover project={project} index={index} />
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-6 pt-4 sm:px-6">
        <div className="mb-3 flex items-center justify-between gap-4">
          <span className="type-label text-[0.7rem] text-orange">{project.category}</span>
          <span className="type-label text-[0.7rem] text-muted">{String(index + 1).padStart(2, "0")}</span>
        </div>

        <div className="flex items-start justify-between gap-4">
          <h3 className="type-display text-[1.9rem] leading-[0.95] text-cream sm:text-[2.1rem]">
            {/* Stretched link: the whole card is clickable, with one clear accessible name. */}
            <Link
              href={`/projects/${project.slug}`}
              draggable={false}
              className="outline-none after:absolute after:inset-0 after:rounded-[1.5rem] after:content-['']"
            >
              {project.name}
            </Link>
          </h3>
          <span
            aria-hidden
            className="mt-0.5 inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border border-line text-cream transition-all duration-300 group-hover:border-orange group-hover:bg-orange group-hover:text-charcoal motion-safe:group-hover:rotate-45"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-muted">{project.summary}</p>

        <ul className="mt-auto flex flex-wrap gap-2 pt-5" aria-label="Technologies and topics">
          {project.tags.map((tag) => (
            <li key={tag} className="type-label rounded-full border border-line px-3 py-1.5 text-[0.65rem] tracking-[0.1em] text-cream/85">
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
