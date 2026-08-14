import {
  Globe,
  LayoutTemplate,
  Server,
  PenTool,
  Sparkles,
  Database,
  Plug,
  Smartphone,
  UserRound,
  Building2,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { services } from "@/content/services";

const ICONS: Record<string, typeof Globe> = {
  Globe,
  LayoutTemplate,
  Server,
  PenTool,
  Sparkles,
  Database,
  Plug,
  Smartphone,
  UserRound,
  Building2,
};

export function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Services"
        title="How I can help"
        description="From a single landing page to a full product build."
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = ICONS[s.icon] ?? Globe;
          return (
            <Reveal
              key={s.id}
              delay={(i % 3) * 0.08}
              className="glow-border group relative overflow-hidden rounded-2xl border border-border-subtle bg-surface/40 p-7 transition-colors hover:bg-surface/70"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent-blue/15 to-accent-purple/15 text-accent-cyan transition-transform duration-300 group-hover:scale-110">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-base font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.description}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
