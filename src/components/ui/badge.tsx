import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "outline" | "accent";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium tracking-wide",
        variant === "default" && "bg-white/5 text-foreground/80 border border-border-subtle",
        variant === "outline" && "border border-border-strong text-foreground/70",
        variant === "accent" &&
          "bg-gradient-to-r from-accent-blue/15 to-accent-purple/15 text-accent-cyan border border-accent-cyan/20",
        className
      )}
      {...props}
    />
  );
}
