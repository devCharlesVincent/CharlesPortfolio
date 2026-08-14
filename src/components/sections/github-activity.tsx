"use client";

import { useTheme } from "next-themes";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { githubUsername } from "@/content/socials";

export function GithubActivity() {
  const { resolvedTheme } = useTheme();

  return (
    <section id="github" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Coding Activity"
        title="Live from GitHub"
        description={`@${githubUsername} — contribution heatmap, fetched live.`}
      />

      <Reveal className="glow-border overflow-x-auto rounded-2xl border border-border-subtle bg-surface/40 p-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://ghchart.rshah.org/${resolvedTheme === "light" ? "111111" : "00D4FF"}/${githubUsername}`}
          alt={`${githubUsername}'s GitHub contribution graph`}
          className="mx-auto min-w-[640px]"
          loading="lazy"
        />
      </Reveal>

      <div className="mt-6 flex justify-center">
        <a
          href={`https://github.com/${githubUsername}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-accent-cyan transition-colors hover:text-accent-blue"
        >
          View full GitHub profile
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
