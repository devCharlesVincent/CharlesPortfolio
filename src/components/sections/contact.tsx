"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, MapPin, Phone, Send, CheckCircle2, Loader2 } from "lucide-react";
import { Github, Linkedin, Facebook, Instagram, Twitter } from "@/components/icons/brand-icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { profile } from "@/content/profile";
import { socials } from "@/content/socials";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Enter a valid email address."),
  subject: z.string().min(2, "Please add a subject."),
  message: z.string().min(10, "Message should be at least 10 characters."),
});

type ContactValues = z.infer<typeof contactSchema>;

const ICONS = { github: Github, linkedin: Linkedin, facebook: Facebook, instagram: Instagram, x: Twitter, mail: Mail };

export function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (values: ContactValues) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something"
        description="Open to full-time roles, freelance work, and interesting collaborations."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <div className="space-y-4">
            <div className="glow-border rounded-2xl border border-border-subtle bg-surface/40 p-6">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {profile.availability.label}
              </div>
              <p className="text-sm text-muted">{profile.availability.note}</p>
            </div>

            <div className="glow-border space-y-4 rounded-2xl border border-border-subtle bg-surface/40 p-6">
              <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-sm hover:text-accent-cyan">
                <Mail className="h-4 w-4 shrink-0 text-accent-cyan" /> {profile.email}
              </a>
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-sm hover:text-accent-cyan">
                <Phone className="h-4 w-4 shrink-0 text-accent-cyan" /> {profile.phone}
              </a>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="h-4 w-4 shrink-0 text-accent-cyan" /> {profile.location}
              </div>
            </div>

            <div className="flex items-center gap-3">
              {socials.map((s) => {
                const Icon = ICONS[s.icon];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.icon === "mail" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-border-subtle text-foreground/70 transition-colors hover:border-accent-cyan/50 hover:text-accent-cyan"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>

            <div className="overflow-hidden rounded-2xl border border-border-subtle grayscale transition-all hover:grayscale-0">
              <iframe
                title="Map showing Tayug, Pangasinan, Philippines"
                src="https://www.openstreetmap.org/export/embed.html?bbox=120.72%2C15.93%2C120.86%2C16.04&layer=mapnik&marker=15.9834%2C120.7889"
                className="h-56 w-full border-0"
                loading="lazy"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-3">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="glow-border space-y-5 rounded-2xl border border-border-subtle bg-surface/40 p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm text-muted">
                  Name
                </label>
                <Input id="name" {...register("name")} placeholder="Your name" aria-invalid={!!errors.name} />
                {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name.message}</p>}
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm text-muted">
                  Email
                </label>
                <Input id="email" type="email" {...register("email")} placeholder="you@example.com" aria-invalid={!!errors.email} />
                {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email.message}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="mb-2 block text-sm text-muted">
                Subject
              </label>
              <Input id="subject" {...register("subject")} placeholder="What's this about?" aria-invalid={!!errors.subject} />
              {errors.subject && <p className="mt-1.5 text-xs text-red-400">{errors.subject.message}</p>}
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm text-muted">
                Message
              </label>
              <Textarea id="message" {...register("message")} placeholder="Tell me about the opportunity or project…" aria-invalid={!!errors.message} />
              {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message.message}</p>}
            </div>

            <Button type="submit" disabled={status === "loading"} className="w-full sm:w-auto">
              {status === "loading" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                </>
              ) : (
                <>
                  Send Message <Send className="h-4 w-4" />
                </>
              )}
            </Button>

            {status === "success" && (
              <p className="flex items-center gap-2 text-sm text-emerald-400">
                <CheckCircle2 className="h-4 w-4" /> Message sent — thanks for reaching out!
              </p>
            )}
            {status === "error" && (
              <p className="text-sm text-red-400">Something went wrong. Please try again or email me directly.</p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
