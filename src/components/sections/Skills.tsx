import { AudioLines, Flame, LayoutGrid, type LucideIcon } from "lucide-react";
import { brandIcons } from "@/components/ui/brandIcons";
import { projects } from "@/data/projects";
import { skillGroups, skillsSection, type GenericIcon, type Skill } from "@/data/skills";

const genericIcons: Record<GenericIcon, LucideIcon> = { flame: Flame, audio: AudioLines, appsheet: LayoutGrid };

/** Project names whose tags include this skill: evidence of use instead of a proficiency claim. */
const usedIn = (skill: string) => projects.filter((p) => p.tags.includes(skill)).map((p) => p.name);

export function Skills() {
  const { label, heading, intro } = skillsSection;
  const total = skillGroups.reduce((n, g) => n + g.skills.length, 0);

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative overflow-hidden border-t border-line">
      <div aria-hidden className="pointer-events-none absolute -left-40 bottom-10 h-80 w-80 rounded-full border border-orange/25" />

      <div className="relative mx-auto max-w-[88rem] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <div className="mb-12 grid gap-8 lg:mb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="type-label mb-5 flex items-center gap-3 text-muted">
              <span className="h-2 w-2 rounded-full bg-orange" aria-hidden />
              {label}
            </p>
            <h2 id="skills-title" className="type-display text-[clamp(2.75rem,9vw,6.5rem)] leading-[0.88]">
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
              {String(total).padStart(2, "0")} tools · {String(skillGroups.length).padStart(2, "0")} areas
            </p>
          </div>
        </div>

        <div className="grid gap-x-10 gap-y-14 lg:grid-cols-2">
          {skillGroups.map((group, gi) => (
            <div key={group.title}>
              <h3 className="mb-5 flex items-baseline gap-4 border-b border-line pb-4">
                <span className="type-label text-[0.7rem] text-orange">{String(gi + 1).padStart(2, "0")}</span>
                <span className="type-display text-[1.75rem] leading-none text-cream sm:text-[2rem]">{group.title}</span>
              </h3>
              <ul className="grid grid-cols-1 gap-3 min-[460px]:grid-cols-2">
                {group.skills.map((skill) => (
                  <SkillTile key={skill.name} skill={skill} projects={usedIn(skill.name)} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillTile({ skill, projects }: { skill: Skill; projects: string[] }) {
  const Generic = "generic" in skill.icon ? genericIcons[skill.icon.generic] : null;
  return (
    <li className="group flex items-start gap-4 rounded-2xl border border-line bg-charcoal-2 p-4 transition-colors duration-300 hover:border-orange/60">
      <span className="inline-flex h-12 w-12 flex-none items-center justify-center rounded-xl border border-line text-cream transition-colors duration-300 group-hover:border-orange group-hover:text-orange">
        {Generic ? (
          <Generic className="h-5 w-5" aria-hidden />
        ) : (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
            <path d={brandIcons[(skill.icon as { brand: keyof typeof brandIcons }).brand]} />
          </svg>
        )}
      </span>
      <span className="min-w-0">
        <span className="block font-semibold text-cream">{skill.name}</span>
        {projects.length > 0 && (
          <span className="mt-0.5 block text-sm leading-snug text-muted">
            Used in {projects.join(", ")}
          </span>
        )}
      </span>
    </li>
  );
}
