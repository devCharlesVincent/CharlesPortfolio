import { Mail } from "lucide-react";
import { Github, Linkedin, Facebook, Instagram, Twitter } from "@/components/icons/brand-icons";
import { socials } from "@/content/socials";
import { profile } from "@/content/profile";

const ICONS = {
  github: Github,
  linkedin: Linkedin,
  facebook: Facebook,
  instagram: Instagram,
  x: Twitter,
  mail: Mail,
};

const QUICK_LINKS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 overflow-hidden border-t border-border-subtle">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-accent-purple/10 via-transparent to-transparent"
      />
      <div className="relative mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-2 md:grid-cols-4">
          <div className="md:col-span-2">
            <span className="font-display text-xl font-semibold">
              <span className="text-gradient">CV</span>.Areola
            </span>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              {profile.title} building fast, accessible, thoughtfully-designed digital products.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socials.map((s) => {
                const Icon = ICONS[s.icon];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.icon === "mail" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle text-foreground/70 transition-colors hover:border-accent-cyan/50 hover:text-accent-cyan"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-2">Quick Links</h3>
            <ul className="space-y-3">
              {QUICK_LINKS.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="text-sm text-muted transition-colors hover:text-foreground">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-2">Get In Touch</h3>
            <ul className="space-y-3 text-sm text-muted">
              <li>{profile.location}</li>
              <li>
                <a href={`mailto:${profile.email}`} className="transition-colors hover:text-foreground">
                  {profile.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border-subtle pt-8 text-xs text-muted-2 sm:flex-row">
          <p>© {year} Charles Vincent Areola. All rights reserved.</p>
          <p>Designed &amp; built from scratch — Next.js, TypeScript, Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
