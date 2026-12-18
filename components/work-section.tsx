"use client";

import { useMemo, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import { Pane } from "@/components/pane";
import { ProjectDialog } from "@/components/project-dialog";
import {
  PROJECT_FILTERS,
  projects,
  type Project,
  type ProjectFilter,
} from "@/lib/projects";
import { cn } from "@/lib/utils";

export function WorkSection() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [selectedSlug, setSelectedSlug] = useState(projects[0].slug);
  const [preview, setPreview] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((project) => project.category === filter);
  }, [filter]);

  const selected =
    filtered.find((project) => project.slug === selectedSlug) ?? filtered[0];

  function onFilterKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const current = PROJECT_FILTERS.indexOf(filter);
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const next =
      PROJECT_FILTERS[
        (current + direction + PROJECT_FILTERS.length) % PROJECT_FILTERS.length
      ];
    setFilter(next);
    event.currentTarget
      .querySelector<HTMLButtonElement>(`[data-filter="${next}"]`)
      ?.focus();
  }

  if (!selected) return null;

  return (
    <Pane
      id="work"
      index="03"
      title="Projects"
      meta={`${filtered.length} shown`}
      className="lg:col-span-2"
      bodyClassName="p-4 sm:p-5"
    >
      <p className="text-muted-foreground max-w-2xl text-sm leading-relaxed sm:text-base">
        Here are some of the projects I&apos;ve worked on. Each one represents a
        unique challenge and showcases different aspects of my development
        skills.
      </p>
      <div
        className="mt-4 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filter projects"
        onKeyDown={onFilterKeyDown}
      >
        {PROJECT_FILTERS.map((item) => {
          const active = filter === item;
          const count =
            item === "All"
              ? projects.length
              : projects.filter((project) => project.category === item).length;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              id={`filter-${item}`}
              data-filter={item}
              aria-selected={active}
              aria-controls="project-showcase"
              tabIndex={active ? 0 : -1}
              onClick={() => setFilter(item)}
              className={cn(
                "focus-visible:ring-ring inline-flex min-h-11 items-center gap-2 rounded-md border px-3 text-sm focus-visible:ring-2 focus-visible:outline-none",
                active
                  ? "border-display bg-primary text-primary-foreground"
                  : "border-border hover:border-display"
              )}
            >
              {item}
              <span className="font-mono text-[11px]">{count}</span>
            </button>
          );
        })}
      </div>

      <div
        id="project-showcase"
        role="tabpanel"
        aria-labelledby={`filter-${filter}`}
        className="mt-4 grid gap-4 lg:grid-cols-12"
      >
        <article className="border-border bg-background min-w-0 border lg:col-span-7">
          <button
            type="button"
            onClick={() => setPreview(selected)}
            aria-label={`Open preview of ${selected.title}`}
            className="bg-pane focus-visible:ring-ring relative block aspect-[16/10] w-full focus-visible:ring-2 focus-visible:outline-none"
          >
            <Image
              src={selected.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 640px, 100vw"
              className="object-cover object-top"
            />
          </button>
          <div className="space-y-3 p-4">
            <p className="text-display font-mono text-[11px] tracking-[0.16em] uppercase">
              {selected.category}
            </p>
            <h3 className="text-2xl font-semibold tracking-tight">
              {selected.title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {selected.description}
            </p>
            <ul className="flex flex-wrap gap-2">
              {selected.technologies.map((tech) => (
                <li
                  key={tech}
                  className="border-border rounded-md border px-2 py-1 font-mono text-[11px]"
                >
                  {tech}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={`/projects/${selected.slug}`}
                className="bg-primary text-primary-foreground focus-visible:ring-ring inline-flex min-h-11 items-center rounded-md px-4 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
              >
                Case study
              </a>
              <a
                href={selected.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-border focus-visible:ring-ring inline-flex min-h-11 items-center gap-2 rounded-md border px-3 text-sm focus-visible:ring-2 focus-visible:outline-none"
              >
                <ExternalLink className="size-4" aria-hidden="true" />
                Live Demo
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={selected.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-border focus-visible:ring-ring inline-flex min-h-11 items-center gap-2 rounded-md border px-3 text-sm focus-visible:ring-2 focus-visible:outline-none"
              >
                <Github className="size-4" aria-hidden="true" />
                GitHub
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </article>
        <ul
          className="grid min-w-0 content-start gap-2 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          aria-label="Project list"
        >
          {filtered.map((project) => {
            const active = project.slug === selected.slug;
            return (
              <li key={project.slug}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedSlug(project.slug)}
                  className={cn(
                    "focus-visible:ring-ring flex min-h-11 w-full items-center gap-3 border px-2 py-2 text-left focus-visible:ring-2 focus-visible:outline-none",
                    active
                      ? "border-display bg-pane"
                      : "border-border hover:border-display"
                  )}
                >
                  <span className="bg-background relative hidden h-14 w-20 shrink-0 overflow-hidden sm:block">
                    <Image
                      src={project.image}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover object-top"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="text-muted-foreground block font-mono text-[10px] tracking-[0.14em] uppercase">
                      {project.category}
                      {active ? " · Selected" : ""}
                    </span>
                    <span className="block text-sm leading-snug font-medium">
                      {project.title}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      {preview ? (
        <ProjectDialog project={preview} onClose={() => setPreview(null)} />
      ) : null}
    </Pane>
  );
}
