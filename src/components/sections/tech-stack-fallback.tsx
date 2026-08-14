"use client";

import { useMemo, useState } from "react";
import { techCloudItems, categoryColors, categoryColorsLight } from "@/content/tech-cloud";
import { techIcons } from "@/components/icons/tech-icons";
import { cn } from "@/lib/utils";

export function TechStackFallback({
  query,
  onSelect,
  isLight = false,
}: {
  query: string;
  onSelect?: (name: string | null) => void;
  isLight?: boolean;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const colors = isLight ? categoryColorsLight : categoryColors;
  const q = query.trim().toLowerCase();
  const filtered = useMemo(
    () => techCloudItems.filter((t) => t.name.toLowerCase().includes(q)),
    [q]
  );

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
      {filtered.map((item) => {
        const Icon = techIcons[item.name];
        const isSelected = selected === item.name;
        return (
          <button
            key={item.name}
            type="button"
            onClick={() =>
              setSelected((prev) => {
                const next = prev === item.name ? null : item.name;
                onSelect?.(next);
                return next;
              })
            }
            className={cn(
              "flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-border-subtle bg-surface/40 px-4 py-4 text-center text-sm font-medium transition-all hover:-translate-y-0.5 hover:bg-white/[0.06]",
              isSelected && "ring-1 ring-accent-cyan/60 bg-white/[0.06]"
            )}
            style={{ color: colors[item.category] }}
          >
            {Icon ? <Icon size={22} /> : null}
            {item.name}
          </button>
        );
      })}
    </div>
  );
}
