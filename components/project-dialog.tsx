"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ExternalLink, Github, X } from "lucide-react";
import type { Project } from "@/lib/projects";

export function ProjectDialog({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();

    let ignoreClose = false;
    const handleClose = () => {
      if (ignoreClose) return;
      onCloseRef.current();
    };
    dialog.addEventListener("close", handleClose);
    return () => {
      ignoreClose = true;
      dialog.removeEventListener("close", handleClose);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="bg-popover text-popover-foreground border-border flex max-h-[calc(100svh-1.5rem)] flex-col overflow-hidden rounded-md border shadow-2xl">
        <div className="bg-background relative aspect-[16/10] w-full shrink-0 sm:aspect-video sm:max-h-[42vh]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(min-width: 896px) 896px, 100vw"
            className="object-contain object-center"
          />
          <button
            type="button"
            className="bg-background/80 text-foreground border-border focus-visible:ring-ring absolute top-3 right-3 inline-flex size-11 items-center justify-center rounded-md border focus-visible:ring-2 focus-visible:outline-none"
            aria-label="Close preview"
            onClick={() => dialogRef.current?.close()}
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5 sm:p-6">
          <p className="text-display font-mono text-[11px] tracking-[0.16em] uppercase">
            {project.category}
          </p>
          <h2
            id="project-dialog-title"
            className="text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            {project.title}
          </h2>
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
        </div>
        <div className="border-border flex shrink-0 flex-wrap gap-2 border-t p-4">
          <a
            href={`/projects/${project.slug}`}
            className="bg-primary text-primary-foreground focus-visible:ring-ring inline-flex min-h-11 items-center rounded-md px-4 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
            onClick={() => dialogRef.current?.close()}
          >
            Case study
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border-border focus-visible:ring-ring inline-flex min-h-11 items-center gap-2 rounded-md border px-4 text-sm focus-visible:ring-2 focus-visible:outline-none"
          >
            <ExternalLink className="size-4" aria-hidden="true" />
            Live Demo
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border-border focus-visible:ring-ring inline-flex min-h-11 items-center gap-2 rounded-md border px-4 text-sm focus-visible:ring-2 focus-visible:outline-none"
          >
            <Github className="size-4" aria-hidden="true" />
            GitHub
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </dialog>
  );
}
