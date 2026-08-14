import { Briefcase, Rocket, Trophy } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { experience } from "@/content/experience";

const ICONS = {
  internship: Briefcase,
  project: Rocket,
  freelance: Briefcase,
  hackathon: Trophy,
  certification: Trophy,
};

export function Experience() {
  return (
    <section id="experience" className="relative mx-auto max-w-4xl px-6 py-28">
      <SectionHeading
        eyebrow="Experience"
        title="Where the work happened"
        description="Internship, capstone leadership, and competition experience."
      />

      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute left-[27px] top-2 bottom-2 hidden w-px bg-gradient-to-b from-accent-blue via-accent-purple to-transparent sm:block"
        />
        <ol className="space-y-8">
          {experience.map((item, i) => {
            const Icon = ICONS[item.type];
            return (
              <Reveal as="li" key={item.id} delay={i * 0.08} className="relative sm:pl-[76px]">
                <span className="glass absolute left-0 top-0 hidden h-14 w-14 items-center justify-center rounded-2xl text-accent-cyan sm:flex">
                  <Icon className="h-6 w-6" />
                </span>
                <div className="glow-border rounded-2xl border border-border-subtle bg-surface/40 p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                    <span className="rounded-full border border-border-subtle px-3 py-1 text-xs text-muted">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-accent-cyan">
                    {item.org}
                    {item.location ? ` · ${item.location}` : ""}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-purple" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
