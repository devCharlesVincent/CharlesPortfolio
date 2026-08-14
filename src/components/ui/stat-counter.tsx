"use client";

import { useCountUp } from "@/hooks/use-count-up";

export function StatCounter({
  value,
  suffix = "",
  label,
  className,
}: {
  value: number;
  suffix?: string;
  label: string;
  className?: string;
}) {
  const { ref, value: current } = useCountUp(value);

  return (
    <div className={className}>
      <p className="font-display text-3xl font-semibold text-gradient sm:text-4xl">
        <span ref={ref}>{current}</span>
        {suffix}
      </p>
      <p className="mt-1 text-sm text-muted">{label}</p>
    </div>
  );
}
