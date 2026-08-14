import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Education } from "@/components/sections/education";
import { Certificates } from "@/components/sections/certificates";
import { TechStack } from "@/components/sections/tech-stack";
import { Services } from "@/components/sections/services";
import { Clients } from "@/components/sections/clients";
import { Achievements } from "@/components/sections/achievements";
import { BlogPreview } from "@/components/sections/blog-preview";
import { Contact } from "@/components/sections/contact";
import { GithubActivity } from "@/components/sections/github-activity";
import { EasterEgg } from "@/components/effects/easter-egg";

export default function Home() {
  return (
    <>
      <EasterEgg />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Certificates />
      <TechStack />
      <GithubActivity />
      <Services />
      <Clients />
      <Achievements />
      <BlogPreview />
      <Contact />
    </>
  );
}
