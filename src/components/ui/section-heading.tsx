import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div className={cn("mb-14", align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl", className)}>
      <Reveal>
        <span className="mb-4 inline-block rounded-full border border-accent-cyan/25 bg-accent-cyan/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-accent-cyan">
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className="mt-4 text-base text-muted sm:text-lg">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
