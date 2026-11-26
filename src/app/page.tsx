import { Hero } from "@/components/sections/Hero";
import { CreativeProcess } from "@/components/sections/CreativeProcess";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { AboutMe } from "@/components/sections/AboutMe";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <CreativeProcess />
        <FeaturedProjects />
        <AboutMe />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
