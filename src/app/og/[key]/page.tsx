import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OgCard } from "@/components/og/OgCard";
import { projects } from "@/data/projects";

// Source pages for the social preview images (1200×630). Not linked or indexed;
// `npm run og` captures them into public/images/og/<key>.png.
export const dynamicParams = false;
export const metadata: Metadata = { robots: { index: false, follow: false } };

export function generateStaticParams() {
  return [{ key: "home" }, ...projects.map((p) => ({ key: p.slug }))];
}

export default async function OgPage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  if (key === "home") return <OgCard />;
  const index = projects.findIndex((p) => p.slug === key);
  if (index === -1) notFound();
  return <OgCard project={projects[index]} index={index} total={projects.length} />;
}
