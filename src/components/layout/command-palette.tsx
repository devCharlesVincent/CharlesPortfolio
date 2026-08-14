"use client";

import { useCallback, useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Command } from "cmdk";
import {
  Search,
  Home,
  User,
  Wrench,
  FolderKanban,
  Briefcase,
  GraduationCap,
  Award,
  Boxes,
  Layers,
  Handshake,
  Trophy,
  Newspaper,
  Mail,
  Moon,
  Sun,
} from "lucide-react";
import { Github, Linkedin } from "@/components/icons/brand-icons";
import { socials } from "@/content/socials";

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "projects", label: "Featured Projects", icon: FolderKanban },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "certificates", label: "Certificates", icon: Award },
  { id: "tech-stack", label: "Tech Stack", icon: Boxes },
  { id: "services", label: "Services", icon: Layers },
  { id: "clients", label: "Clients & Collaborations", icon: Handshake },
  { id: "achievements", label: "Achievements", icon: Trophy },
  { id: "blog", label: "Blog", icon: Newspaper },
  { id: "contact", label: "Contact", icon: Mail },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || e.key === "/") {
        if (e.key === "/" && (e.target as HTMLElement)?.tagName?.match(/INPUT|TEXTAREA/)) return;
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  const goTo = useCallback(
    (id: string) => {
      setOpen(false);
      if (id === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    []
  );

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open command palette"
        className="hidden items-center gap-2 rounded-full border border-border-subtle bg-white/[0.03] px-3 py-2 text-xs text-muted transition-colors hover:border-border-strong hover:text-foreground sm:flex cursor-pointer"
      >
        <Search className="h-3.5 w-3.5" />
        <span>Quick search</span>
        <kbd className="ml-2 rounded border border-border-subtle bg-white/5 px-1.5 py-0.5 font-mono text-[10px]">
          Ctrl K
        </kbd>
      </button>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/70 backdrop-blur-sm px-4 pt-[12vh]"
      onClick={() => setOpen(false)}
      role="presentation"
    >
      <Command
        label="Command palette"
        className="glass w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border-subtle px-4">
          <Search className="h-4 w-4 shrink-0 text-muted" />
          <Command.Input
            autoFocus
            placeholder="Jump to a section, toggle theme, or open a link…"
            className="h-14 w-full bg-transparent text-sm text-foreground placeholder:text-muted-2 focus:outline-none"
          />
          <kbd className="rounded border border-border-subtle px-1.5 py-0.5 font-mono text-[10px] text-muted">
            Esc
          </kbd>
        </div>
        <Command.List className="max-h-[60vh] overflow-y-auto p-2">
          <Command.Empty className="px-4 py-8 text-center text-sm text-muted">
            No results found.
          </Command.Empty>

          <Command.Group heading="Navigate" className="px-2 py-2 text-xs font-medium uppercase tracking-wider text-muted-2 [&_[cmdk-group-heading]]:mb-2">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
              <Command.Item
                key={id}
                value={label}
                onSelect={() => goTo(id)}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-foreground/80 data-[selected=true]:bg-white/[0.06] data-[selected=true]:text-foreground"
              >
                <Icon className="h-4 w-4 text-accent-cyan" />
                {label}
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group heading="Actions" className="px-2 py-2 text-xs font-medium uppercase tracking-wider text-muted-2 [&_[cmdk-group-heading]]:mb-2">
            <Command.Item
              value="toggle theme dark light"
              onSelect={() => {
                setTheme(resolvedTheme === "light" ? "dark" : "light");
                setOpen(false);
              }}
              className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-foreground/80 data-[selected=true]:bg-white/[0.06] data-[selected=true]:text-foreground"
            >
              {resolvedTheme === "light" ? <Moon className="h-4 w-4 text-accent-cyan" /> : <Sun className="h-4 w-4 text-accent-cyan" />}
              Toggle theme
            </Command.Item>
            {socials.slice(1, 3).map((s) => {
              const Icon = s.icon === "github" ? Github : Linkedin;
              return (
                <Command.Item
                  key={s.label}
                  value={s.label}
                  onSelect={() => {
                    window.open(s.href, "_blank", "noopener,noreferrer");
                    setOpen(false);
                  }}
                  className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-foreground/80 data-[selected=true]:bg-white/[0.06] data-[selected=true]:text-foreground"
                >
                  <Icon className="h-4 w-4 text-accent-cyan" />
                  Open {s.label}
                </Command.Item>
              );
            })}
          </Command.Group>
        </Command.List>
      </Command>
    </div>
  );
}
