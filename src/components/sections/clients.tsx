import { Flame, Siren, Building2, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { clients } from "@/content/clients";

const ICONS = { flame: Flame, siren: Siren, building: Building2 };

export function Clients() {
  return (
    <section id="clients" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Clients & Collaborations"
        title="Who I've built for"
        description="Real organizations behind the projects above — not agency clients yet, but real stakeholders with real requirements."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {clients.map((client, i) => {
          const Icon = ICONS[client.icon];
          return (
            <Reveal
              key={client.id}
              delay={i * 0.1}
              className="glow-border flex flex-col rounded-2xl border border-border-subtle bg-surface/40 p-7"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent-blue/15 to-accent-purple/15 text-accent-cyan">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold">{client.name}</h3>
              <p className="mt-1 text-xs uppercase tracking-wide text-muted-2">{client.type}</p>
              <Badge variant="accent" className="mt-4 w-fit">
                {client.relationship}
              </Badge>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{client.description}</p>
              {client.projectSlug && (
                <a
                  href="#projects"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm text-accent-cyan transition-colors hover:text-accent-blue"
                >
                  View the project <ArrowRight className="h-3.5 w-3.5" />
                </a>
              )}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
