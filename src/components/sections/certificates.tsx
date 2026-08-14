"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Expand, Award } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { certificates, type Certificate } from "@/content/certificates";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "scholarship", label: "Scholarships" },
  { id: "competition", label: "Competitions" },
  { id: "certification", label: "Certifications" },
];

export function Certificates() {
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState<Certificate | null>(null);

  const filtered = useMemo(
    () => (filter === "all" ? certificates : certificates.filter((c) => c.category === filter)),
    [filter]
  );

  return (
    <section id="certificates" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Certificates"
        title="Scholarships, awards & recognitions"
        description="Click any card to view it fullscreen."
      />

      <Reveal className="mb-10 flex flex-wrap justify-center gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setFilter(c.id)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors cursor-pointer",
              filter === c.id
                ? "border-transparent bg-gradient-to-r from-accent-blue to-accent-purple text-black"
                : "border-border-subtle text-muted hover:border-border-strong hover:text-foreground"
            )}
          >
            {c.label}
          </button>
        ))}
      </Reveal>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((cert, i) => (
          <Reveal key={cert.id} delay={i * 0.06}>
            <button
              onClick={() => setActive(cert)}
              className="group glow-border relative block w-full overflow-hidden rounded-2xl border border-border-subtle bg-surface/40 text-left cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={cert.image}
                  alt={cert.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 backdrop-blur-0 transition-all duration-300 group-hover:bg-black/40 group-hover:opacity-100 group-hover:backdrop-blur-[2px]">
                  <Expand className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-base font-semibold">{cert.title}</h3>
                <p className="mt-1 text-sm text-muted">{cert.issuer}</p>
                <p className="mt-1 text-xs text-muted-2">{cert.period}</p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-w-2xl p-0">
          {active && (
            <>
              <div className="relative aspect-[4/3] w-full">
                <Image src={active.image} alt={active.title} fill className="object-cover" />
              </div>
              <div className="p-6">
                <div className="mb-2 flex items-center gap-2 text-accent-cyan">
                  <Award className="h-4 w-4" />
                  <span className="text-xs uppercase tracking-wider">{active.category}</span>
                </div>
                <DialogTitle>{active.title}</DialogTitle>
                <DialogDescription className="mt-1">
                  {active.issuer} · {active.period}
                </DialogDescription>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
