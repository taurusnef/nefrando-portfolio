import { projects, projectsSection } from "@/data/projects";
import { Carousel } from "@/components/ui/Carousel";
import { ProjectCard } from "@/components/projects/ProjectCard";

export function FeaturedProjects() {
  const { label, heading, intro } = projectsSection;

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative overflow-hidden border-t border-line">
      {/* faint orange ring, top right */}
      <div aria-hidden className="pointer-events-none absolute -right-48 -top-48 h-[30rem] w-[30rem] rounded-full border border-orange/25" />

      <div className="relative mx-auto max-w-[88rem] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <div className="mb-12 grid gap-8 lg:mb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="type-label mb-5 flex items-center gap-3 text-muted">
              <span className="h-2 w-2 rounded-full bg-orange" aria-hidden />
              {label}
            </p>
            <h2 id="projects-title" className="type-display text-[clamp(2.75rem,9vw,6.5rem)] leading-[0.88]">
              {heading.map((line) => (
                <span key={line.text} className={`block ${line.accent ? "text-orange" : "text-cream"}`}>
                  {line.text}
                </span>
              ))}
            </h2>
          </div>
          <div className="flex flex-col gap-5 lg:col-span-5 lg:items-end lg:text-right">
            <p className="max-w-sm text-base leading-relaxed text-muted sm:text-lg">{intro}</p>
            <p className="type-label text-cream">
              {String(projects.length).padStart(2, "0")} projects · drag or use the arrows
            </p>
          </div>
        </div>

        <Carousel label="Projects" itemName="project">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </Carousel>
      </div>
    </section>
  );
}
