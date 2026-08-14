import { GraduationCap, BookOpen, Rocket } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { education, capstone, relevantCoursework } from "@/content/education";

export function Education() {
  return (
    <section id="education" className="relative mx-auto max-w-5xl px-6 py-28">
      <SectionHeading eyebrow="Education" title="Academic foundation" />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-3">
          {education.map((ed, i) => (
            <Reveal
              key={ed.id}
              delay={i * 0.1}
              className="glow-border rounded-2xl border border-border-subtle bg-surface/40 p-7"
            >
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-blue/10 text-accent-blue">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold">{ed.degree}</h3>
                  <p className="mt-1 text-sm text-accent-cyan">{ed.school}</p>
                  <p className="mt-1 text-xs text-muted-2">{ed.period}</p>
                  <ul className="mt-4 space-y-2">
                    {ed.notes.map((n) => (
                      <li key={n} className="flex gap-2 text-sm text-muted">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan" />
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}

          <Reveal delay={0.2} className="rounded-2xl border border-border-subtle bg-surface/40 p-7">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-2">
              <BookOpen className="h-4 w-4" /> Relevant Coursework
            </div>
            <div className="flex flex-wrap gap-2">
              {relevantCoursework.map((c) => (
                <Badge key={c}>{c}</Badge>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal
          delay={0.15}
          className="glow-border relative overflow-hidden rounded-2xl border border-border-subtle bg-gradient-to-br from-accent-purple/10 via-transparent to-accent-blue/5 p-7 lg:col-span-2"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-purple/15 text-accent-purple">
            <Rocket className="h-5 w-5" />
          </span>
          <h3 className="mt-4 font-display text-lg font-semibold">Capstone Project</h3>
          <p className="mt-1 text-sm font-medium text-accent-cyan">{capstone.title}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{capstone.summary}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Badge variant="accent">{capstone.org}</Badge>
            <Badge>{capstone.stack}</Badge>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
