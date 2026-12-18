"use client";

import { useState } from "react";
import { Pane } from "@/components/pane";
import { projects } from "@/lib/projects";

export function BuildLog() {
  const [index, setIndex] = useState(0);
  const project = projects[index];

  function move(next: number) {
    setIndex((next + projects.length) % projects.length);
  }

  return (
    <Pane
      id="log"
      index="02"
      title="Build log"
      meta={`${String(index + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`}
      bodyClassName="flex flex-col"
    >
      <div
        className="grid min-h-0 flex-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowRight") {
            event.preventDefault();
            move(index + 1);
          }
          if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
            event.preventDefault();
            move(index - 1);
          }
        }}
      >
        <ul
          aria-label="Selected work"
          className="border-border max-h-80 overflow-y-auto border-b lg:max-h-[32rem] lg:border-r lg:border-b-0"
        >
          {projects.map((item, itemIndex) => {
            const selected = itemIndex === index;
            return (
              <li key={item.slug}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setIndex(itemIndex)}
                  className={`focus-visible:ring-ring flex min-h-11 w-full items-start gap-3 px-3 py-3 text-left focus-visible:ring-2 focus-visible:outline-none ${
                    selected ? "bg-pane" : "hover:bg-pane/70"
                  }`}
                >
                  <span className="text-display font-mono text-xs">
                    {String(itemIndex + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0">
                    <span className="text-muted-foreground block font-mono text-[10px] tracking-[0.14em] uppercase">
                      {item.category}
                    </span>
                    <span className="block text-sm leading-snug font-medium">
                      {item.title}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="flex flex-col gap-4 p-4 sm:p-5">
          <p className="text-muted-foreground font-mono text-[11px] tracking-[0.16em] uppercase">
            log show {String(index + 1).padStart(2, "0")}
          </p>
          <h3 className="text-2xl font-semibold tracking-tight">
            {project.title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {project.description}
          </p>
          <ul className="flex flex-wrap gap-2" aria-label="Technologies">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="border-border rounded-md border px-2 py-1 font-mono text-[11px]"
              >
                {tech}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap gap-2 pt-2">
            <a
              href={`/projects/${project.slug}`}
              className="bg-primary text-primary-foreground focus-visible:ring-ring inline-flex min-h-11 items-center rounded-md px-4 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
            >
              Case study
            </a>
            <button
              type="button"
              onClick={() => move(index - 1)}
              className="border-border focus-visible:ring-ring inline-flex min-h-11 items-center rounded-md border px-3 text-sm focus-visible:ring-2 focus-visible:outline-none"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={() => move(index + 1)}
              className="border-border focus-visible:ring-ring inline-flex min-h-11 items-center rounded-md border px-3 text-sm focus-visible:ring-2 focus-visible:outline-none"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </Pane>
  );
}
