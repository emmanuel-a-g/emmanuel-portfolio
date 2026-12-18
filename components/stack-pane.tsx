"use client";

import { useState } from "react";
import { Pane } from "@/components/pane";
import { SKILLS } from "@/lib/profile";
import { projectsForSkill } from "@/lib/projects";

export function StackPane() {
  const [skill, setSkill] = useState<(typeof SKILLS)[number]>(SKILLS[0]);
  const matches = projectsForSkill(skill);

  return (
    <Pane
      id="stack"
      index="04"
      title="Stack"
      meta="technologies"
      bodyClassName="p-4 sm:p-5"
    >
      <h3 className="text-base font-medium">Technologies I work with:</h3>
      <div
        className="mt-4 flex flex-wrap gap-2"
        aria-label="Technologies I work with"
      >
        {SKILLS.map((item, index) => {
          const selected = item === skill;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={selected}
              onClick={() => setSkill(item)}
              className={`focus-visible:ring-ring inline-flex min-h-11 items-center gap-2 rounded-md border px-3 text-sm focus-visible:ring-2 focus-visible:outline-none ${
                selected
                  ? "border-display bg-primary text-primary-foreground"
                  : "border-border hover:border-display"
              }`}
            >
              <span className="font-mono text-[10px]">
                {String(index + 1).padStart(2, "0")}
              </span>
              {item}
            </button>
          );
        })}
      </div>
      <div className="mt-5" aria-live="polite">
        <p className="font-mono text-xs tracking-[0.14em] uppercase">
          {skill}
          <span className="text-muted-foreground">
            {" "}
            · {matches.length} listed{" "}
            {matches.length === 1 ? "project" : "projects"}
          </span>
        </p>
        {matches.length ? (
          <ul className="mt-3 space-y-2">
            {matches.map((project) => (
              <li key={project.slug}>
                <a
                  href={`/projects/${project.slug}`}
                  className="border-border hover:border-display focus-visible:ring-ring flex min-h-11 items-center justify-between gap-3 rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:outline-none"
                >
                  <span>{project.title}</span>
                  <span className="text-muted-foreground font-mono text-[11px]">
                    {project.category}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
            No project card lists {skill} by name. It is still part of the stack
            above.
          </p>
        )}
      </div>
    </Pane>
  );
}
