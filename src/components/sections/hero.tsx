"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Mail, Moon, Sparkles, Atom, Braces, Code2, Database, Smartphone } from "lucide-react";
import { Figma as FigmaIcon } from "@/components/icons/brand-icons";
import { AuroraBackground } from "@/components/effects/aurora-background";
import { ParticleField } from "@/components/effects/particle-field";
import { Magnetic } from "@/components/effects/magnetic-button";
import { TiltCard } from "@/components/effects/tilt-card";
import { Typewriter } from "@/components/effects/typewriter";
import { Button } from "@/components/ui/button";
import { profile } from "@/content/profile";

const FLOATING_ICONS = [
  { Icon: Code2, top: "12%", left: "8%", delay: 0 },
  { Icon: Braces, top: "22%", left: "88%", delay: 0.6 },
  { Icon: Database, top: "70%", left: "10%", delay: 1.2 },
  { Icon: Smartphone, top: "78%", left: "85%", delay: 0.3 },
  { Icon: FigmaIcon, top: "40%", left: "4%", delay: 0.9 },
  { Icon: Atom, top: "50%", left: "93%", delay: 1.5 },
];

export function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- resolvedTheme is only known client-side post-hydration
    setMounted(true);
  }, []);

  const isLight = mounted && resolvedTheme === "light";

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 60, damping: 20 });
  const springY = useSpring(my, { stiffness: 60, damping: 20 });
  const parallaxX = useTransform(springX, [-0.5, 0.5], [-18, 18]);
  const parallaxY = useTransform(springY, [-0.5, 0.5], [-18, 18]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20"
    >
      <AuroraBackground />
      <ParticleField count={50} />

      {FLOATING_ICONS.map(({ Icon, top, left, delay }, i) => (
        <motion.div
          key={i}
          aria-hidden="true"
          style={{ top, left, x: parallaxX, y: parallaxY }}
          className="pointer-events-none absolute hidden md:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 + delay * 0.2, duration: 1 }}
        >
          <motion.div
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 5 + delay, repeat: Infinity, ease: "easeInOut", delay }}
            className="glass flex h-14 w-14 items-center justify-center rounded-2xl text-accent-cyan shadow-lg"
          >
            <Icon className="h-6 w-6" />
          </motion.div>
        </motion.div>
      ))}

      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-12 px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent-blue/25 bg-accent-blue/5 px-4 py-1.5 text-xs font-medium text-accent-blue"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-blue opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-blue" />
            </span>
            {profile.availability.label} — {profile.title}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl md:text-6xl lg:text-[3.75rem]"
          >
            Building{" "}
            <span className="text-gradient">Digital Experiences</span>{" "}
            Beyond Imagination.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-5 flex h-7 items-center font-display text-lg text-muted sm:text-xl"
          >
            <Typewriter words={profile.roles} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <Button
                onClick={() =>
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                View Projects <ArrowRight className="h-4 w-4" />
              </Button>
            </Magnetic>
            <Magnetic>
              <Button
                variant="outline"
                onClick={() =>
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Contact Me <Mail className="h-4 w-4" />
              </Button>
            </Magnetic>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-sm"
        >
          {/* Rotating conic glow behind the card */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute -inset-6 rounded-[2.5rem] opacity-60 blur-2xl"
            style={{
              background:
                "conic-gradient(from 0deg, var(--accent-blue), var(--accent-purple), var(--accent-cyan), var(--accent-blue))",
            }}
          />

          <TiltCard className="relative">
            <div className="glow-border relative rounded-[2rem] bg-background p-1.5">
              <div className="relative aspect-square overflow-hidden rounded-[1.7rem] bg-surface">
                {/* Both variants stay mounted; only opacity crossfades so a
                    post-hydration theme flip can never race a mount/unmount. */}
                <motion.div
                  animate={{ opacity: isLight ? 0 : 1 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <Image src={profile.avatarUrl} alt={profile.name} fill priority className="object-cover" />
                </motion.div>
                <motion.div
                  animate={{ opacity: isLight ? 1 : 0 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={profile.avatarSleepingUrl}
                    alt={`${profile.name} (light mode — resting)`}
                    fill
                    className="object-cover"
                  />
                </motion.div>

                {/* Theme-tied status chip */}
                <motion.div
                  key={isLight ? "sleeping-badge" : "awake-badge"}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="glass absolute right-3 top-3 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium shadow-lg"
                >
                  {isLight ? (
                    <>
                      <Moon className="h-3.5 w-3.5 text-accent-purple" />
                      <span>Resting mode</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-3.5 w-3.5 text-accent-cyan" />
                      <span>Building at night</span>
                    </>
                  )}
                </motion.div>

                <div className="absolute inset-x-0 bottom-0 glass flex items-center justify-between px-5 py-4">
                  <div>
                    <p className="font-display text-sm font-semibold">{profile.name}</p>
                    <p className="text-xs text-muted">{profile.location}</p>
                  </div>
                  <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-accent-blue/15 text-accent-blue">
                    <span className="absolute inline-flex h-2.5 w-2.5 animate-ping rounded-full bg-accent-blue opacity-75" />
                    <span className="relative h-2 w-2 rounded-full bg-accent-blue" />
                  </span>
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute inset-x-0 bottom-8 hidden flex-col items-center gap-2 text-muted-2 sm:flex"
        aria-hidden="true"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-9 w-5 rounded-full border border-border-strong p-1"
        >
          <span className="block h-1.5 w-1.5 rounded-full bg-accent-cyan" />
        </motion.div>
      </motion.div>
    </section>
  );
}
