import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { StatCounter } from "@/components/ui/stat-counter";
import { achievements } from "@/content/achievements";

export function Achievements() {
  return (
    <section id="achievements" className="relative overflow-hidden py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-accent-purple/[0.04] to-transparent"
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Achievements" title="Milestones so far" />
        <div className="grid grid-cols-2 gap-8 rounded-3xl border border-border-subtle bg-surface/40 p-10 sm:grid-cols-4">
          {achievements.map((a, i) => (
            <Reveal key={a.label} delay={i * 0.1} className="text-center">
              <StatCounter {...a} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
