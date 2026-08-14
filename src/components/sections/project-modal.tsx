"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, Calendar, UserRound, X } from "lucide-react";
import { Github } from "@/components/icons/brand-icons";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Project } from "@/content/projects";

export function ProjectModal({
  project,
  open,
  onOpenChange,
}: {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [lightbox, setLightbox] = useState<string | null>(null);

  if (!project) return null;

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) setLightbox(null);
        onOpenChange(next);
      }}
    >
      <DialogContent className="max-w-3xl">
        {lightbox && (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
            onClick={() => setLightbox(null)}
            role="presentation"
          >
            <button
              onClick={() => setLightbox(null)}
              aria-label="Close screenshot"
              className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="relative h-full max-h-[80vh] w-full max-w-md">
              <Image src={lightbox} alt="" fill className="object-contain" sizes="480px" />
            </div>
          </div>
        )}
        <div className="relative h-52 w-full overflow-hidden sm:h-64">
          <Image src={project.cover} alt={project.title} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
        </div>

        <div className="p-6 sm:p-8">
          {project.isPlaceholder && (
            <Badge variant="outline" className="mb-3 text-amber-400 border-amber-400/30">
              Placeholder entry
            </Badge>
          )}
          <DialogTitle>{project.title}</DialogTitle>
          <DialogDescription className="mt-1">{project.tagline}</DialogDescription>

          <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-accent-cyan" /> {project.timeline}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <UserRound className="h-3.5 w-3.5 text-accent-cyan" /> {project.role}
            </span>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            {project.github && (
              <Button variant="outline" size="sm" asChild>
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4" /> GitHub
                </a>
              </Button>
            )}
            {project.demo && (
              <Button size="sm" asChild>
                <a href={project.demo} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" /> Live Demo
                </a>
              </Button>
            )}
          </div>

          <Tabs defaultValue="overview" className="mt-8">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="features">Features</TabsTrigger>
              <TabsTrigger value="tech">Tech</TabsTrigger>
              {project.screenshots.length > 0 && (
                <TabsTrigger value="screenshots">Screenshots</TabsTrigger>
              )}
              <TabsTrigger value="challenges">Challenges</TabsTrigger>
              <TabsTrigger value="impact">Impact</TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <p className="text-sm leading-relaxed text-muted">{project.overview}</p>
            </TabsContent>

            <TabsContent value="features">
              <ul className="space-y-2.5">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-sm text-muted">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan" />
                    {f}
                  </li>
                ))}
              </ul>
            </TabsContent>

            <TabsContent value="tech">
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <Badge key={t} variant="accent">
                    {t}
                  </Badge>
                ))}
              </div>
            </TabsContent>

            {project.screenshots.length > 0 && (
              <TabsContent value="screenshots">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {project.screenshots.map((src) => (
                    <button
                      key={src}
                      onClick={() => setLightbox(src)}
                      className="glow-border relative aspect-[9/16] overflow-hidden rounded-xl border border-border-subtle bg-surface/60 cursor-pointer sm:aspect-square"
                    >
                      <Image
                        src={src}
                        alt={`${project.title} screenshot`}
                        fill
                        className="object-cover object-top transition-transform duration-300 hover:scale-105"
                        sizes="200px"
                      />
                    </button>
                  ))}
                </div>
              </TabsContent>
            )}

            <TabsContent value="challenges">
              <div className="space-y-4">
                <div>
                  <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-accent-purple">
                    Challenge
                  </h4>
                  <p className="text-sm leading-relaxed text-muted">{project.challenges}</p>
                </div>
                <div>
                  <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-accent-blue">
                    Solution
                  </h4>
                  <p className="text-sm leading-relaxed text-muted">{project.solutions}</p>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="impact">
              <p className="text-sm leading-relaxed text-muted">{project.impact}</p>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}
