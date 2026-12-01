// Skills & Technologies. Only tools used in the projects in projects.ts are listed, and the
// "Used in" line is worked out from each project's tags, so no proficiency is claimed.
// To add one: put it here and in the tags of the project(s) that use it.
import type { BrandIcon } from "@/components/ui/brandIcons";

export type GenericIcon = "flame" | "audio" | "appsheet";

export type Skill = { name: string; icon: { brand: BrandIcon } | { generic: GenericIcon } };

export type SkillGroup = { title: string; skills: Skill[] };

export const skillsSection = {
  label: "Toolkit",
  heading: [
    { text: "Skills &", accent: false },
    { text: "technologies.", accent: true },
  ],
  intro: "The tools and technologies behind the projects above.",
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    skills: [
      { name: "Next.js", icon: { brand: "nextjs" } },
      { name: "React", icon: { brand: "react" } },
      { name: "TypeScript", icon: { brand: "typescript" } },
      { name: "Tailwind CSS", icon: { brand: "tailwind" } },
    ],
  },
  {
    title: "Backend & database",
    skills: [
      { name: "PostgreSQL", icon: { brand: "postgresql" } },
      { name: "Prisma", icon: { brand: "prisma" } },
    ],
  },
  {
    title: "Mobile & games",
    skills: [
      { name: "Flutter", icon: { brand: "flutter" } },
      { name: "Dart", icon: { brand: "dart" } },
      { name: "Flame", icon: { generic: "flame" } },
      { name: "Flame Audio", icon: { generic: "audio" } },
    ],
  },
  {
    title: "Business tools",
    skills: [
      { name: "AppSheet", icon: { generic: "appsheet" } },
      { name: "Google Sheets", icon: { brand: "googlesheets" } },
    ],
  },
];
