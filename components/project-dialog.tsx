"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ExternalLink, Github, X } from "lucide-react";
import type { Project } from "@/lib/projects";

type ProjectDialogProps = {
  project: Project;
  onClose: () => void;
};

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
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
      <div className="bg-popover text-popover-foreground border-border flex max-h-[calc(100svh-1.5rem)] flex-col overflow-hidden rounded-2xl border shadow-2xl">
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
            className="bg-background/80 text-foreground hover:bg-background focus-visible:ring-ring border-border absolute top-3 right-3 inline-flex size-11 items-center justify-center rounded-full border backdrop-blur-sm focus-visible:ring-2 focus-visible:outline-none"
            aria-label="Close preview"
            onClick={() => dialogRef.current?.close()}
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5 sm:space-y-5 sm:p-8">
          <p className="text-copper font-mono text-xs tracking-[0.18em] uppercase">
            {project.category}
          </p>
          <h2
            id="project-dialog-title"
            className="font-display text-3xl tracking-tight sm:text-4xl"
          >
            {project.title}
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed">
            {project.description}
          </p>
          <ul className="flex flex-wrap gap-2" aria-label="Technologies">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="border-border bg-background rounded-full border px-2.5 py-1 font-mono text-[11px] tracking-wide"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="border-border flex shrink-0 flex-wrap gap-3 border-t p-4 sm:px-8">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
          >
            <ExternalLink className="size-4" aria-hidden="true" />
            Live Demo
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={project.githubUrl}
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
    </dialog>
  );
}
