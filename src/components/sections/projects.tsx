"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { TiltCard } from "@/components/effects/tilt-card";
import { ProjectModal } from "./project-modal";
import { projects, type Project } from "@/content/projects";
import { cn } from "@/lib/utils";

export function Projects() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<Project | null>(null);
  const [open, setOpen] = useState(false);

  const tags = useMemo(() => {
    const all = new Set<string>();
    projects.forEach((p) => p.tech.forEach((t) => all.add(t)));
    return ["All", ...Array.from(all).slice(0, 7)];
  }, []);

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.tech.includes(filter))),
    [filter]
  );

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Featured Work"
        title="Projects worth talking about"
        description="Real builds — a municipal capstone system and production internship work — with the full story behind each."
      />

      <Reveal className="mb-10 flex flex-wrap justify-center gap-2">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setFilter(tag)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors cursor-pointer",
              filter === tag
                ? "border-transparent bg-gradient-to-r from-accent-blue to-accent-purple text-black"
                : "border-border-subtle text-muted hover:border-border-strong hover:text-foreground"
            )}
          >
            {tag}
          </button>
        ))}
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((project, i) => (
          <Reveal key={project.slug} delay={i * 0.08}>
            <TiltCard className="group h-full">
              <button
                onClick={() => {
                  setActive(project);
                  setOpen(true);
                }}
                className="glow-border relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface/50 text-left cursor-pointer"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={project.cover}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
                  {project.isPlaceholder && (
                    <Badge variant="outline" className="absolute left-4 top-4 border-amber-400/40 text-amber-400">
                      Placeholder
                    </Badge>
                  )}
                  <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-semibold">{project.title}</h3>
                  <p className="mt-1.5 text-sm text-muted">{project.tagline}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.slice(0, 4).map((t) => (
                      <Badge key={t}>{t}</Badge>
                    ))}
                  </div>
                </div>
              </button>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      <ProjectModal project={active} open={open} onOpenChange={setOpen} />
    </section>
  );
}
