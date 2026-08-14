"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { SkillBar } from "@/components/ui/skill-bar";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { skillCategories } from "@/content/skills";

export function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Skills"
        title="A full-stack toolkit"
        description="From pixel-level frontend polish to the backend and infrastructure that supports it."
      />

      <Tabs defaultValue={skillCategories[0].id} className="flex flex-col items-center">
        <Reveal>
          <TabsList>
            {skillCategories.map((cat) => (
              <TabsTrigger key={cat.id} value={cat.id}>
                {cat.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Reveal>

        {skillCategories.map((cat) => (
          <TabsContent key={cat.id} value={cat.id} className="w-full">
            <div className="grid grid-cols-1 gap-x-10 gap-y-6 rounded-2xl border border-border-subtle bg-surface/40 p-8 sm:grid-cols-2">
              {cat.skills.map((skill, i) => (
                <SkillBar key={skill.name} {...skill} delay={i * 0.05} />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
