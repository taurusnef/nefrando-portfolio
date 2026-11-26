import type { Metadata } from "next";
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
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title,
      description: project.summary,
      type: "article",
      ...(project.thumbnail && { images: [{ url: project.thumbnail.src, width: project.thumbnail.width, height: project.thumbnail.height }] }),
    },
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
