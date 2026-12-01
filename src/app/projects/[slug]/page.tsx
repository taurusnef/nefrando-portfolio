import type { Metadata } from "next";
import { existsSync } from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { getProject, projects } from "@/data/projects";

type Params = { params: Promise<{ slug: string }> };

// Every project page is generated at build time; unknown slugs return the 404 page.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const title = `${project.name} — ${project.category} | NEFRANDO`;
  // Social preview from `npm run og`; falls back to the home image until one is generated.
  const ogFile = `/images/og/${project.slug}.png`;
  const ogImage = existsSync(path.join(process.cwd(), "public", ogFile)) ? ogFile : "/images/og/home.png";
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title,
      description: project.summary,
      type: "article",
      images: [{ url: ogImage, width: 1200, height: 630, alt: `${project.name} — ${project.category}` }],
    },
    twitter: { card: "summary_large_image", images: [ogImage] },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const total = projects.length;

  return (
    <>
      <main>
        <ProjectDetail
          project={projects[index]}
          index={index}
          total={total}
          prev={projects[(index - 1 + total) % total]}
          next={projects[(index + 1) % total]}
        />
      </main>
    </>
  );
}
