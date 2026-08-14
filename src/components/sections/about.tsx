import { MapPin, GraduationCap, Compass, Target } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { StatCounter } from "@/components/ui/stat-counter";
import { profile, stats } from "@/content/profile";

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="About Me" title="The person behind the code" />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:grid-rows-2">
        <Reveal className="glow-border relative col-span-1 rounded-2xl border border-border-subtle bg-surface/40 p-8 md:col-span-4 md:row-span-2">
          <h3 className="font-display text-xl font-semibold">Biography</h3>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
            {profile.bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="mt-6 flex items-center gap-2 text-sm text-muted-2">
            <MapPin className="h-4 w-4 text-accent-cyan" />
            {profile.location}
          </div>
        </Reveal>

        <Reveal
          delay={0.1}
          className="glow-border rounded-2xl border border-border-subtle bg-gradient-to-br from-accent-blue/10 to-transparent p-6 md:col-span-2"
        >
          <Compass className="h-5 w-5 text-accent-blue" />
          <h3 className="mt-3 font-display text-base font-semibold">Vision</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{profile.vision}</p>
        </Reveal>

        <Reveal
          delay={0.16}
          className="glow-border rounded-2xl border border-border-subtle bg-gradient-to-br from-accent-purple/10 to-transparent p-6 md:col-span-2"
        >
          <Target className="h-5 w-5 text-accent-purple" />
          <h3 className="mt-3 font-display text-base font-semibold">Mission</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{profile.mission}</p>
        </Reveal>
      </div>

      <Reveal delay={0.1} className="mt-4 grid grid-cols-2 gap-4 rounded-2xl border border-border-subtle bg-surface/40 p-8 sm:grid-cols-4">
        {stats.map((s) => (
          <StatCounter key={s.label} {...s} />
        ))}
      </Reveal>

      <Reveal delay={0.15} className="mt-4 flex items-center gap-3 rounded-2xl border border-border-subtle bg-surface/40 p-6">
        <GraduationCap className="h-5 w-5 shrink-0 text-accent-cyan" />
        <p className="text-sm text-muted">
          Currently completing a <span className="text-foreground">BS in Information Technology</span> at
          Urdaneta City University, graduating June 2026 — served as Lead Programmer and Project Leader
          across capstone and academic team projects.
        </p>
      </Reveal>
    </section>
  );
}
