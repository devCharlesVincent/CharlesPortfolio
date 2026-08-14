"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- standard next-themes hydration-safe mount flag
    setMounted(true);
  }, []);

  const isLight = resolvedTheme === "light";

  return (
    <button
      type="button"
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      onClick={() => setTheme(isLight ? "dark" : "light")}
      className={cn(
        "relative flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle text-foreground/80 transition-colors hover:border-border-strong hover:text-foreground cursor-pointer",
        className
      )}
    >
      {mounted && (
        <>
          <Sun
            className={cn(
              "absolute h-4 w-4 transition-all duration-300",
              isLight ? "scale-100 opacity-100 rotate-0" : "scale-0 opacity-0 rotate-90"
            )}
          />
          <Moon
            className={cn(
              "absolute h-4 w-4 transition-all duration-300",
              isLight ? "scale-0 opacity-0 -rotate-90" : "scale-100 opacity-100 rotate-0"
            )}
          />
        </>
      )}
    </button>
  );
}
