"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { ProjectDialog } from "@/components/project-dialog";
import { LINKS } from "@/lib/constants";
import {
  PROJECT_FILTERS,
  projects,
  type Project,
  type ProjectFilter,
} from "@/lib/projects";
import { cn } from "@/lib/utils";

export function WorkSection() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [selectedTitle, setSelectedTitle] = useState(projects[0].title);
  const [preview, setPreview] = useState<Project | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const shouldScrollStage = useRef(false);

  const filtered = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((project) => project.category === filter);
  }, [filter]);

  useEffect(() => {
    if (!filtered.some((project) => project.title === selectedTitle)) {
      setSelectedTitle(filtered[0]?.title ?? projects[0].title);
    }
  }, [filtered, selectedTitle]);

  const selected =
    filtered.find((project) => project.title === selectedTitle) ?? filtered[0];

  useEffect(() => {
    if (!shouldScrollStage.current || !selected) return;
    shouldScrollStage.current = false;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    stageRef.current?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "nearest",
    });
  }, [selected]);

  const onFilterKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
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
  };

  if (!selected) return null;

  return (
    <section
      id="work"
      className="border-border bg-surface/70 border-t py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="reveal flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            index="02"
            title="Featured Apps"
            description="Here are some of the projects I've worked on. Each one represents a unique challenge and showcases different aspects of my development skills."
          />
          <p className="text-muted-foreground shrink-0 font-mono text-xs tracking-[0.16em] uppercase">
            {filtered.length} {filtered.length === 1 ? "project" : "projects"}
          </p>
        </div>

        <div
          className="reveal mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects"
          onKeyDown={onFilterKeyDown}
        >
          {PROJECT_FILTERS.map((item) => {
            const isActive = filter === item;
            const count =
              item === "All"
                ? projects.length
                : projects.filter((project) => project.category === item)
                    .length;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                id={`filter-${item}`}
                data-filter={item}
                aria-selected={isActive}
                aria-controls="project-showcase"
                tabIndex={isActive ? 0 : -1}
                onClick={() => setFilter(item)}
                className={cn(
                  "focus-visible:ring-ring inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none",
                  isActive
                    ? "border-copper bg-copper text-copper-foreground"
                    : "border-border text-muted-foreground hover:border-copper/40 hover:text-foreground"
                )}
              >
                {item}
                <span className="font-mono text-[11px] opacity-80">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="project-showcase"
          role="tabpanel"
          aria-labelledby={`filter-${filter}`}
          className="mt-8"
        >
          <article
            ref={stageRef}
            className="border-border bg-card scroll-mt-28 overflow-hidden rounded-3xl border"
          >
            <div className="grid lg:grid-cols-12">
              <button
                type="button"
                onClick={() => setPreview(selected)}
                aria-label={`Open preview of ${selected.title}`}
                className="group bg-background focus-visible:ring-ring relative aspect-[16/10] overflow-hidden focus-visible:ring-2 focus-visible:outline-none lg:col-span-7 lg:aspect-auto lg:min-h-[28rem]"
              >
                <Image
                  key={selected.image}
                  src={selected.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 640px, 100vw"
                  className="shot object-cover object-top"
                />
                <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-black/55 px-3 py-1 font-mono text-[11px] tracking-[0.14em] text-white uppercase backdrop-blur-sm">
                  Preview
                </span>
              </button>

              <div className="flex flex-col gap-5 p-6 sm:p-8 lg:col-span-5">
                <p className="text-copper font-mono text-xs tracking-[0.18em] uppercase">
                  {selected.category}
                </p>
                <h3
                  aria-live="polite"
                  className="font-display text-3xl tracking-tight text-balance sm:text-4xl"
                >
                  {selected.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed sm:text-base">
                  {selected.description}
                </p>
                <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                  {selected.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="border-border bg-background/70 rounded-full border px-2.5 py-1 font-mono text-[11px] tracking-wide"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-3 pt-2">
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
                  >
                    <ExternalLink className="size-4" aria-hidden="true" />
                    Live Demo
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <a
                    href={selected.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-border hover:border-copper/40 focus-visible:ring-ring inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
                  >
                    <Github className="size-4" aria-hidden="true" />
                    GitHub
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </div>
          </article>

          <ul
            className="thumb-row mt-4 flex snap-x gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-3 lg:overflow-visible"
            aria-label="Project list"
          >
            {filtered.map((project) => {
              const isSelected = project.title === selected.title;
              return (
                <li
                  key={project.title}
                  className="w-[72%] shrink-0 snap-start sm:w-[46%] lg:w-auto"
                >
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      shouldScrollStage.current = true;
                      setSelectedTitle(project.title);
                    }}
                    className={cn(
                      "group bg-card focus-visible:ring-ring w-full overflow-hidden rounded-2xl border text-left transition-colors focus-visible:ring-2 focus-visible:outline-none",
                      isSelected
                        ? "border-copper/70"
                        : "border-border hover:border-copper/35"
                    )}
                  >
                    <span className="bg-background relative block aspect-video overflow-hidden">
                      <Image
                        src={project.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 360px, 70vw"
                        className="shot object-cover object-top"
                      />
                    </span>
                    <span className="flex items-start justify-between gap-3 px-3 py-3">
                      <span>
                        <span className="text-copper block font-mono text-[10px] tracking-[0.16em] uppercase">
                          {project.category}
                        </span>
                        <span className="mt-1 block text-sm leading-snug font-medium">
                          {project.title}
                        </span>
                      </span>
                      {isSelected ? (
                        <span className="text-copper font-mono text-[10px] tracking-[0.14em] uppercase">
                          Selected
                        </span>
                      ) : null}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-8">
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="border-border hover:border-copper/40 focus-visible:ring-ring inline-flex h-11 items-center gap-2 rounded-full border px-5 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
            >
              <Github className="size-4" aria-hidden="true" />
              View More on GitHub
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>

      {preview ? (
        <ProjectDialog project={preview} onClose={() => setPreview(null)} />
      ) : null}
    </section>
  );
}
