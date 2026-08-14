"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { Search, MousePointerClick } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { TechStackFallback } from "./tech-stack-fallback";
import { techCloudItems } from "@/content/tech-cloud";

const TechCloudCanvas = dynamic(
  () => import("@/components/three/tech-cloud-canvas").then((m) => m.TechCloudCanvas),
  { ssr: false }
);

function useWebGLAndMotion() {
  const [ok, setOk] = useState<boolean | null>(null);

  useEffect(() => {
    // Feature-detects matchMedia/WebGL, so this must run client-side post-mount.
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOk(false);
      return;
    }
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      setOk(!!gl);
    } catch {
      setOk(false);
    }
  }, []);

  return ok;
}

export function TechStack() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const webglOk = useWebGLAndMotion();
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- resolvedTheme is only known client-side post-hydration
    setMounted(true);
  }, []);

  const isLight = mounted && resolvedTheme === "light";
  const selectedItem = techCloudItems.find((t) => t.name === selected) ?? null;

  return (
    <section id="tech-stack" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Tech Stack"
        title="An interactive look at my stack"
        description="Drag to rotate, search for a technology, or click an icon to pin it."
      />

      <Reveal className="mx-auto mb-8 max-w-sm">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-2" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a technology…"
            className="pl-11"
            aria-label="Search tech stack"
          />
        </div>
      </Reveal>

      <Reveal delay={0.1} className="glow-border overflow-hidden rounded-3xl border border-border-subtle bg-surface/30 p-4 sm:p-8">
        {webglOk === false && <TechStackFallback query={query} onSelect={setSelected} isLight={isLight} />}
        {webglOk === null && <div className="h-[420px] w-full animate-pulse rounded-2xl bg-white/[0.03]" />}
        {webglOk === true && (
          <div className="h-[420px] w-full cursor-grab active:cursor-grabbing sm:h-[480px]">
            <TechCloudCanvas query={query} onSelect={setSelected} isLight={isLight} />
          </div>
        )}

        <div className="mt-6 flex min-h-[44px] items-center justify-center border-t border-border-subtle pt-5">
          {selectedItem ? (
            <div className="flex items-center gap-2.5">
              <span className="text-sm text-muted">Pinned:</span>
              <Badge variant="accent">{selectedItem.name}</Badge>
              <Badge className="capitalize">{selectedItem.category}</Badge>
            </div>
          ) : (
            <p className="flex items-center gap-2 text-xs text-muted-2">
              <MousePointerClick className="h-3.5 w-3.5" />
              Click any icon to pin it and pause the rotation
            </p>
          )}
        </div>
      </Reveal>
    </section>
  );
}
