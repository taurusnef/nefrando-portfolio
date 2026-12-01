import Image from "next/image";
import type { Project } from "@/data/projects";
import { brand, hero } from "@/data/site";
import { siteUrl } from "@/lib/siteUrl";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { ProjectShot } from "@/components/projects/ProjectShot";

const host = siteUrl.replace(/^https?:\/\//, "");

/** 1200×630 social preview card. Rendered at /og/<key> and captured by `npm run og`. */
export function OgCard({ project, index, total }: { project?: Project; index?: number; total?: number }) {
  return (
    // Fixed overlay so the site header/footer from the root layout never appear in the capture.
    <div className="fixed left-0 top-0 z-[100] h-[630px] w-[1200px] overflow-hidden bg-charcoal text-cream">
      <div aria-hidden className="absolute -right-32 -top-32 h-[26rem] w-[26rem] rounded-full border border-orange/30" />
      <div className="relative grid h-full grid-cols-[1fr_500px] gap-12 p-14">
        {project && index !== undefined && total ? <ProjectText project={project} index={index} total={total} /> : <HomeText />}
        <div className="relative h-full">
          {project && index !== undefined ? (
            <div className="h-full overflow-hidden rounded-[1.75rem] border border-line">
              {project.thumbnail ? (
                <ProjectShot image={project.thumbnail} number={String(index + 1).padStart(2, "0")} variant="og" priority sizes="750px" />
              ) : (
                <ProjectCover project={project} index={index} />
              )}
            </div>
          ) : (
            <div className="flex h-full items-center justify-center">
              <span className="absolute left-2 top-2 h-9 w-9 border-l-2 border-t-2 border-orange" />
              <span className="absolute bottom-2 right-2 h-9 w-9 border-b-2 border-r-2 border-orange" />
              <div className="aspect-square h-[500px] overflow-hidden rounded-[1.75rem] border border-line bg-[#212121]">
                <Image src={hero.image.src} width={hero.image.width} height={hero.image.height} alt="" priority sizes="500px" className="h-full w-full object-contain" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <Image src={brand.logo.mark} width={brand.logo.markWidth} height={brand.logo.markHeight} alt="" priority className="h-9 w-auto" />
      <span className="type-display text-[1.7rem] leading-none tracking-[0.04em]">{brand.name}</span>
    </div>
  );
}

function HomeText() {
  return (
    <div className="flex h-full flex-col justify-between">
      <Brand />
      <div>
        <p className="type-label mb-5 flex items-center gap-3 text-[0.9rem] text-muted">
          <span className="h-2.5 w-2.5 rounded-full bg-orange" />
          {brand.positioning}
        </p>
        <p className="type-display text-[5.1rem] leading-[0.86]">
          {hero.headline.map((l) => (
            <span key={l.text} className={`block ${l.accent ? "text-orange" : ""}`}>
              {l.text}
            </span>
          ))}
        </p>
      </div>
      <p className="type-label text-[0.85rem] text-muted">{host}</p>
    </div>
  );
}

function ProjectText({ project, index, total }: { project: Project; index: number; total: number }) {
  const long = project.name.length > 14;
  return (
    <div className="flex h-full flex-col justify-between">
      <Brand />
      <div>
        <p className="type-label mb-4 text-[0.9rem] text-muted">
          Project <span className="text-cream">{String(index + 1).padStart(2, "0")}</span> / {String(total).padStart(2, "0")}
        </p>
        <p className="type-label mb-4 flex items-center gap-3 text-[0.95rem] text-orange">
          <span className="h-2.5 w-2.5 rounded-full bg-orange" />
          {project.category}
        </p>
        <p className={`type-display leading-[0.88] ${long ? "text-[4.6rem]" : "text-[5.6rem]"}`}>{project.name}</p>
        <p className="mt-6 line-clamp-2 max-w-[34rem] text-[1.35rem] leading-snug text-muted">{project.summary}</p>
      </div>
      <p className="type-label text-[0.85rem] text-muted">
        {host}/projects/{project.slug}
      </p>
    </div>
  );
}
