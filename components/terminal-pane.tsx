"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Pane } from "@/components/pane";
import { LINKS } from "@/lib/constants";
import { AFFILIATIONS, BIO, SKILLS, WELCOME } from "@/lib/profile";
import { projects } from "@/lib/projects";

const COMMANDS = [
  "help",
  "whoami",
  "projects",
  "stack",
  "experience",
  "contact",
  "clear",
] as const;

type Command = (typeof COMMANDS)[number];

type Line = {
  text: string;
  href?: string;
};

type Entry = {
  id: number;
  command?: string;
  lines: Line[];
};

const welcome: Line[] = [
  { text: "emmanuelgarcia.dev" },
  {
    text: "Emmanuel Garcia — full stack software developer, El Paso, TX",
  },
  { text: WELCOME },
  { text: "Type help, or tap a command." },
];

function isCommand(value: string): value is Command {
  return COMMANDS.includes(value as Command);
}

function runCommand(command: Command): Line[] {
  switch (command) {
    case "help":
      return [
        { text: "Commands" },
        { text: "help        show this list" },
        { text: "whoami      bio and current work" },
        { text: "projects    shipped apps and sites" },
        { text: "stack       technologies" },
        { text: "experience  build log" },
        { text: "contact     email and links" },
        { text: "clear       clear the terminal" },
      ];
    case "whoami":
      return [
        { text: "Emmanuel Garcia" },
        { text: "full stack software developer" },
        { text: "El Paso, TX" },
        { text: "" },
        ...BIO.map((paragraph) => ({ text: paragraph })),
        { text: "" },
        ...AFFILIATIONS.map((item) => ({
          text: `${item.name} — ${item.role}`,
          href: item.url,
        })),
      ];
    case "projects":
      return projects.flatMap((project, index) => [
        {
          text: `${String(index + 1).padStart(2, "0")}  ${project.title}  [${project.category}]`,
          href: `/projects/${project.slug}`,
        },
        { text: `    ${project.liveUrl}`, href: project.liveUrl },
      ]);
    case "stack":
      return [
        { text: "Technologies I work with:" },
        ...SKILLS.map((skill, index) => ({
          text: `${String(index + 1).padStart(2, "0")}  ${skill}`,
        })),
      ];
    case "experience":
      return [
        { text: "Selected work" },
        ...projects.flatMap((project, index) => [
          {
            text: `${String(index + 1).padStart(2, "0")}  ${project.title}`,
            href: `/projects/${project.slug}`,
          },
          { text: `    ${project.description}` },
        ]),
      ];
    case "contact":
      return [
        { text: LINKS.email, href: `mailto:${LINKS.email}` },
        { text: "Available for remote work" },
        { text: "Usually within 24 hours" },
        { text: "Open to new opportunities" },
        { text: "GitHub", href: LINKS.github },
        { text: "LinkedIn", href: LINKS.linkedin },
        { text: "Resume", href: `/${LINKS.resume}` },
        { text: "Or use the contact pane on this page.", href: "#contact" },
      ];
    case "clear":
      return welcome;
  }
}

export function TerminalPane() {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [entries, setEntries] = useState<Entry[]>([{ id: 0, lines: welcome }]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [live, setLive] = useState("Terminal ready. Type help.");
  const nextId = useRef(1);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target?.isContentEditable;
      if (typing || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key.toLowerCase() !== "t") return;
      event.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const node = scrollerRef.current;
    if (!node) return;
    node.scrollTop = node.scrollHeight;
  }, [entries]);

  function submit(raw: string) {
    const command = raw.trim().toLowerCase();
    if (!command) return;

    if (!isCommand(command)) {
      const lines = [
        { text: `${command}: command not found` },
        { text: "Type help for the command list." },
      ];
      setEntries((current) => [
        ...current,
        { id: nextId.current++, command, lines },
      ]);
      setLive(`${command}: command not found`);
    } else if (command === "clear") {
      setEntries([{ id: nextId.current++, lines: welcome }]);
      setLive("Terminal cleared.");
    } else {
      const lines = runCommand(command);
      setEntries((current) => [
        ...current,
        { id: nextId.current++, command, lines },
      ]);
      setLive(lines.map((line) => line.text).join(" "));
    }

    setHistory((current) => [command, ...current].slice(0, 30));
    setHistoryIndex(-1);
    setValue("");
  }

  return (
    <Pane
      id="terminal"
      index="01"
      title="Terminal"
      meta="zsh"
      className="min-h-[28rem]"
      bodyClassName="flex min-h-0 flex-col"
    >
      <div
        ref={scrollerRef}
        className="max-h-[22rem] min-h-48 flex-1 overflow-y-auto px-3 py-3 sm:max-h-[26rem] sm:px-4"
      >
        <div className="space-y-3 font-mono text-[13px] leading-relaxed">
          {entries.map((entry) => (
            <div key={entry.id}>
              {entry.command ? (
                <p className="text-foreground">
                  <span className="text-display">~ $</span> {entry.command}
                </p>
              ) : null}
              {entry.lines.map((line, index) =>
                line.href ? (
                  <a
                    key={`${entry.id}-${index}`}
                    href={line.href}
                    className="text-foreground hover:text-display focus-visible:ring-ring block rounded-sm underline decoration-[#C65D3B] underline-offset-2 focus-visible:ring-2 focus-visible:outline-none"
                    {...(line.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {line.text || "\u00a0"}
                    {line.href.startsWith("http") ? (
                      <span className="sr-only"> (opens in a new tab)</span>
                    ) : null}
                  </a>
                ) : (
                  <p
                    key={`${entry.id}-${index}`}
                    className="text-muted-foreground break-words whitespace-pre-wrap"
                  >
                    {line.text || "\u00a0"}
                  </p>
                )
              )}
            </div>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {live}
      </p>
      <div className="border-border flex flex-wrap gap-2 border-t px-3 py-3">
        {COMMANDS.map((command) => (
          <button
            key={command}
            type="button"
            onClick={() => submit(command)}
            className="border-border hover:border-display focus-visible:ring-ring min-h-11 rounded-md border px-3 font-mono text-xs tracking-wide focus-visible:ring-2 focus-visible:outline-none"
          >
            {command}
          </button>
        ))}
      </div>
      <form
        className="border-border bg-field flex items-center gap-2 border-t px-3 py-3"
        onSubmit={(event) => {
          event.preventDefault();
          submit(value);
        }}
      >
        <label htmlFor={inputId} className="text-display font-mono text-sm">
          ~ $
        </label>
        <input
          ref={inputRef}
          id={inputId}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
            event.preventDefault();
            if (!history.length) return;
            const next =
              event.key === "ArrowUp"
                ? Math.min(history.length - 1, historyIndex + 1)
                : Math.max(-1, historyIndex - 1);
            setHistoryIndex(next);
            setValue(next === -1 ? "" : history[next]);
          }}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="help"
          className="placeholder:text-muted-foreground focus-visible:ring-ring min-h-11 w-full bg-transparent font-mono text-sm focus-visible:ring-2 focus-visible:outline-none"
          aria-label="Terminal command"
        />
      </form>
    </Pane>
  );
}
