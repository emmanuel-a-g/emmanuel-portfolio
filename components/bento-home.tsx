"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { LINKS } from "@/lib/constants";
import { projects } from "@/lib/projects";

const answers: Record<string, string> = {
  "What do you build?":
    "I build full-stack websites, mobile apps, and business software from El Paso, TX. That covers responsive interfaces, backends, and the systems that connect them.",
  "What's your stack?":
    "I ship with JavaScript, React, Vue.js, Node.js, React Native, Next.js, Nuxt.js, TypeScript, Tailwind, Firebase, Supabase, and Payload.",
  "Tell me about Happy Belly":
    "I run Happy Belly, an El Paso restaurant-deals app. It is on the App Store and Play Store, and happybelly.app is live in El Paso so people can discover food deals nearby.",
  "What is Milito Labs?":
    "Milito Labs is where I build websites, automation, and business apps. The studio site is militolabs.com.",
  "Are you available?":
    "Yes. I am open to new opportunities, available for remote work, and usually reply within 24 hours. I work at Bedrock Digital Marketing, run Happy Belly, and build through Milito Labs.",
};

const stackChips = [
  {
    name: "Next.js",
    note: "Happy Belly Web, dashboards, and the REG platform.",
  },
  { name: "React", note: "Interfaces for the web apps I ship." },
  { name: "TypeScript", note: "Used on the REG platform and René Mey apps." },
  { name: "Tailwind", note: "Styling for production interfaces." },
  { name: "Node.js", note: "Addmi's e-commerce and POS backend work." },
  {
    name: "Supabase",
    note: "Data layer on the real estate operations platform.",
  },
  { name: "React Native", note: "Happy Belly, René Mey, and Cruza Ya." },
  {
    name: "Firebase",
    note: "Auth and data for Happy Belly, René Mey, and Cruza Ya.",
  },
  { name: "Payload", note: "CMS on the real estate operations platform." },
  { name: "Vue.js", note: "Addmi and the Netflix clone." },
  { name: "Vercel", note: "Hosting for the DAE Woodshop site." },
  { name: "Git", note: "Version control on every project." },
];

const roles = [
  {
    hash: "b4e1c8",
    title: "Bedrock Digital Marketing",
    tense: "Current",
    summary: "Works at Bedrock Digital Marketing.",
  },
  {
    hash: "a91d27",
    title: "Happy Belly / Milito Labs",
    tense: "Current",
    summary:
      "Runs Happy Belly, an El Paso restaurant-deals app, and builds websites, automation, and business apps through Milito Labs.",
  },
  {
    hash: "c0e55a",
    title: "REG (Call Me REG)",
    tense: "Past",
    summary: "Worked for REG (Call Me REG).",
  },
];

const explorerFilters = ["All", "Mobile", "Web", "Platforms"] as const;
type ExplorerFilter = (typeof explorerFilters)[number];

function Caption({ title, text }: { title: string; text: string }) {
  return (
    <figcaption className="mt-4">
      <h2 className="text-[17px] font-semibold tracking-tight">{title}</h2>
      <p className="text-muted-foreground text-sm">{text}</p>
    </figcaption>
  );
}

function WindowDots() {
  return (
    <span className="flex gap-1.5" aria-hidden="true">
      <span className="size-2.5 rounded-full bg-[#E15A4A]" />
      <span className="size-2.5 rounded-full bg-[#E6B84D]" />
      <span className="size-2.5 rounded-full bg-[#61C454]" />
    </span>
  );
}

function ElPasoClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const parts = useMemo(() => {
    if (!now) return null;
    const formatted = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Denver",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
      hourCycle: "h23",
    }).formatToParts(now);
    const read = (type: string) =>
      Number(formatted.find((part) => part.type === type)?.value ?? 0);
    const hour = read("hour");
    const minute = read("minute");
    const second = read("second");
    const denver = new Date(
      now.toLocaleString("en-US", { timeZone: "America/Denver" })
    );
    const local = new Date(now.toLocaleString("en-US"));
    const diff = Math.round((denver.getTime() - local.getTime()) / 36e5);
    const relation =
      diff === 0
        ? "Same time as you"
        : diff < 0
          ? `${Math.abs(diff)}h behind you`
          : `${diff}h ahead of you`;
    return { hour, minute, second, relation };
  }, [now]);

  const second = parts?.second ?? 0;
  const minute = parts?.minute ?? 0;
  const hour = parts?.hour ?? 0;

  return (
    <article
      className="tile tile-sky bento-tile flex flex-col p-6"
      style={{ ["--i" as string]: 2 }}
    >
      <div className="flex flex-1 flex-col items-center justify-center gap-3">
        <svg
          viewBox="0 0 120 120"
          className="size-32 md:size-20 lg:size-32"
          aria-hidden="true"
        >
          <circle cx="60" cy="60" r="54" fill="var(--tile)" />
          <circle
            cx="60"
            cy="60"
            r="2.5"
            fill="#111111"
            className="dark:fill-[#F7F6F2]"
          />
          {[...Array(12)].map((_, index) => (
            <line
              key={index}
              x1="60"
              y1="12"
              x2="60"
              y2="18"
              stroke="currentColor"
              strokeWidth={index % 3 === 0 ? 2 : 1}
              transform={`rotate(${index * 30} 60 60)`}
            />
          ))}
          <line
            x1="60"
            y1="60"
            x2="60"
            y2="34"
            stroke="#C65D3B"
            strokeWidth="3"
            strokeLinecap="round"
            transform={`rotate(${(hour % 12) * 30 + minute * 0.5} 60 60)`}
          />
          <line
            x1="60"
            y1="60"
            x2="60"
            y2="22"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            transform={`rotate(${minute * 6} 60 60)`}
          />
          <line
            x1="60"
            y1="64"
            x2="60"
            y2="18"
            stroke="#C65D3B"
            strokeWidth="1"
            strokeLinecap="round"
            transform={`rotate(${second * 6} 60 60)`}
          />
        </svg>
        <p className="text-center text-2xl font-semibold tabular-nums">
          {parts
            ? `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:${String(second).padStart(2, "0")}`
            : "--:--:--"}
        </p>
        <p className="text-muted-foreground text-center text-sm">
          El Paso, TX · {parts?.relation ?? "Mountain Time"}
        </p>
      </div>
    </article>
  );
}

function AskEmmanuel() {
  const [messages, setMessages] = useState<
    { role: "user" | "assistant"; text: string; id: number }[]
  >([]);
  const [asked, setAsked] = useState<string[]>([]);
  const [typing, setTyping] = useState(false);
  const chat = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (chat.current) chat.current.scrollTop = chat.current.scrollHeight;
  }, [messages, typing]);
  const nextId = useRef(1);
  const timers = useRef<number[]>([]);
  const remaining = Object.keys(answers).filter(
    (question) => !asked.includes(question)
  );

  useEffect(() => {
    const active = timers.current;
    return () => active.forEach((timer) => window.clearTimeout(timer));
  }, []);

  function resetChat() {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
    setTyping(false);
    setMessages([]);
    setAsked([]);
  }

  function ask(question: string) {
    if (typing || asked.includes(question)) return;
    setAsked((current) => [...current, question]);
    const answer = answers[question];
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const userId = nextId.current++;
    setMessages((current) => [
      ...current,
      { role: "user", text: question, id: userId },
    ]);
    if (reduce) {
      setMessages((current) => [
        ...current,
        { role: "assistant", text: answer, id: nextId.current++ },
      ]);
      return;
    }
    setTyping(true);
    const start = window.setTimeout(() => {
      setTyping(false);
      const id = nextId.current++;
      let count = 0;
      const step = () => {
        count += 1;
        const text = answer.slice(0, count);
        setMessages((current) => {
          const existing = current.find((item) => item.id === id);
          if (!existing) return [...current, { role: "assistant", text, id }];
          return current.map((item) =>
            item.id === id ? { ...item, text } : item
          );
        });
        if (count < answer.length) {
          const timer = window.setTimeout(step, 28);
          timers.current.push(timer);
        }
      };
      step();
    }, 650);
    timers.current.push(start);
  }

  return (
    <article
      className="tile tile-ice bento-tile flex h-[32rem] flex-col p-5 sm:p-6 lg:h-[28rem]"
      style={{ ["--i" as string]: 6 }}
    >
      <div className="mock flex min-h-0 flex-1 flex-col overflow-hidden bg-white dark:bg-[#202938]">
        <div className="flex items-center gap-3 px-4 py-3">
          <WindowDots />
          <p className="text-muted-foreground font-mono text-[11px]">
            ask-emmanuel
          </p>
        </div>
        <div
          ref={chat}
          className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-4 pb-3"
        >
          {messages.length === 0 && (
            <p className="bg-surface max-w-[90%] self-start rounded-2xl px-3 py-2 text-sm leading-relaxed">
              Hi, I’m Emmanuel. Pick a question to explore my work, tech stack,
              or availability.
            </p>
          )}
          {messages.map((message) => (
            <p
              key={message.id}
              className={
                message.role === "user"
                  ? "bg-primary text-primary-foreground ml-auto max-w-[85%] rounded-2xl px-3 py-2 text-sm"
                  : "bg-surface max-w-[90%] rounded-2xl px-3 py-2 text-sm leading-relaxed"
              }
            >
              {message.text}
            </p>
          ))}
          {typing ? (
            <p
              className="bg-surface w-fit rounded-2xl px-3 py-2 text-sm"
              aria-label="Typing"
            >
              <span className="inline-flex gap-1">
                <span className="bg-muted-foreground size-1.5 rounded-full" />
                <span className="bg-muted-foreground size-1.5 rounded-full" />
                <span className="bg-muted-foreground size-1.5 rounded-full" />
              </span>
            </p>
          ) : null}
        </div>
        <div className="flex shrink-0 flex-wrap gap-2 px-3 pb-3">
          {remaining.map((question) => (
            <button
              key={question}
              type="button"
              onClick={() => ask(question)}
              className="pill bg-surface hover:bg-background focus-visible:ring-ring min-h-10 px-3 text-left text-xs font-medium focus-visible:ring-2 focus-visible:outline-none"
            >
              {question}
            </button>
          ))}
          {remaining.length === 0 ? (
            <button
              type="button"
              onClick={resetChat}
              className="pill text-muted-foreground focus-visible:ring-ring min-h-10 px-3 text-xs focus-visible:ring-2 focus-visible:outline-none"
            >
              Reset chat
            </button>
          ) : null}
        </div>
      </div>
      <Caption title="Ask Emmanuel" text="Choose a question to get started." />
    </article>
  );
}

function TerminalTile() {
  const [lines, setLines] = useState<string[]>([
    "emmanuelgarcia.dev",
    "Type help. It answers.",
  ]);
  const [value, setValue] = useState("");
  const [booting, setBooting] = useState(true);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const script = [
      "$ whoami",
      "Emmanuel Garcia · full stack software developer · El Paso, TX",
      "$ stack --top",
      "Next.js · React · TypeScript · Node.js",
      "$ status",
      "9 projects shipped · El Paso, TX",
    ];
    if (reduce) {
      setLines(script);
      setBooting(false);
      return;
    }
    let index = 0;
    let timer = 0;
    const step = () => {
      index += 1;
      setLines(script.slice(0, index));
      if (index < script.length) timer = window.setTimeout(step, 420);
      else setBooting(false);
    };
    timer = window.setTimeout(step, 400);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (scroller.current)
      scroller.current.scrollTop = scroller.current.scrollHeight;
  }, [lines]);

  function run(raw: string) {
    const command = raw.trim().toLowerCase();
    if (!command) return;
    if (command === "clear") {
      setLines(["Type help. It answers."]);
      setValue("");
      setBooting(false);
      return;
    }
    const reply = commandOutput(command);
    setLines((current) => [...current, `$ ${command}`, ...reply]);
    setValue("");
    setBooting(false);
  }

  return (
    <article
      id="terminal"
      className="tile tile-mint bento-tile flex h-[30rem] flex-col p-5 sm:p-6"
      style={{ ["--i" as string]: 7 }}
    >
      <div
        className="mock flex min-h-0 flex-1 flex-col overflow-hidden text-[#F7F6F2]"
        style={{ background: "#0E1013" }}
      >
        <div className="flex items-center gap-3 px-4 py-3 text-white/70">
          <WindowDots />
          <p className="font-mono text-[11px]">zsh</p>
        </div>
        <div
          ref={scroller}
          className="min-h-32 flex-1 space-y-1 overflow-y-auto px-4 pb-2 font-mono text-[11.5px] leading-relaxed"
        >
          {lines.map((line, index) => (
            <p
              key={`${line}-${index}`}
              className="break-words whitespace-pre-wrap"
            >
              {line}
            </p>
          ))}
        </div>
        <form
          className="flex items-center gap-2 px-4 py-3"
          onSubmit={(event) => {
            event.preventDefault();
            if (!booting) run(value);
          }}
        >
          <label
            htmlFor="terminal-input"
            className="font-mono text-[11.5px] text-[#D96B46]"
          >
            $
          </label>
          <input
            id="terminal-input"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            disabled={booting}
            autoComplete="off"
            spellCheck={false}
            placeholder="help"
            aria-label="Terminal command"
            className="min-h-10 w-full bg-transparent font-mono text-[11.5px] outline-none placeholder:text-white/40"
          />
        </form>
      </div>
      <Caption title="Terminal" text="Type help. It answers." />
    </article>
  );
}

function commandOutput(command: string): string[] {
  switch (command) {
    case "help":
      return ["help, whoami, projects, stack, experience, contact, clear"];
    case "whoami":
      return [
        "Emmanuel Garcia",
        "full stack software developer",
        "El Paso, TX",
        "Works at Bedrock Digital Marketing.",
        "Runs Happy Belly, an El Paso restaurant-deals app.",
        "Builds websites, automation, and business apps through Milito Labs.",
        "Worked for REG (Call Me REG).",
      ];
    case "projects":
      return projects.map(
        (project, index) =>
          `${String(index + 1).padStart(2, "0")}  ${project.title}  /projects/${project.slug}`
      );
    case "stack":
    case "stack --top":
      return [
        "Next.js, React, TypeScript, Tailwind, Node.js,",
        "React Native, Vue.js, Firebase, Supabase, Payload, Vercel, Git",
      ];
    case "experience":
      return [
        "Bedrock Digital Marketing — Works at Bedrock Digital Marketing.",
        "Happy Belly — Runs an El Paso restaurant-deals app.",
        "Milito Labs — Builds websites, automation, and business apps.",
        "REG (Call Me REG) — Worked for REG (Call Me REG).",
      ];
    case "status":
      return ["9 projects shipped · El Paso, TX"];
    case "contact":
      return [
        LINKS.email,
        "Available for remote work",
        "Usually within 24 hours",
        "Open to new opportunities",
      ];
    case "clear":
      return ["Type help. It answers."];
    default:
      return [`${command}: command not found`, "Type help."];
  }
}

function ProjectExplorer() {
  const [filter, setFilter] = useState<ExplorerFilter>("All");
  const visible = projects.filter((project) => {
    if (filter === "All") return true;
    if (filter === "Platforms") return project.category === "Platform";
    return project.category === filter;
  });

  return (
    <article
      id="board"
      className="tile tile-peach bento-tile flex h-[30rem] flex-col p-5 sm:p-6"
      style={{ ["--i" as string]: 8 }}
    >
      <div
        className="flex flex-wrap gap-1.5"
        role="tablist"
        aria-label="Filter projects"
      >
        {explorerFilters.map((item) => {
          const active = filter === item;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(item)}
              className={`pill focus-visible:ring-ring min-h-10 px-3 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none ${
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground bg-white/80 dark:bg-black/20"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>
      <ul className="mt-3 min-h-0 flex-1 space-y-2 overflow-y-auto pr-1">
        {visible.map((project) => (
          <li key={project.slug}>
            <Link
              href={`/projects/${project.slug}`}
              className="bg-tile focus-visible:ring-ring flex min-h-16 items-center gap-3 rounded-2xl p-2 focus-visible:ring-2 focus-visible:outline-none"
            >
              <span className="bg-surface relative hidden h-12 w-16 shrink-0 overflow-hidden rounded-xl sm:block">
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover object-top"
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="text-display text-[11px] font-semibold tracking-wide uppercase">
                  {project.category === "Platform"
                    ? "Platforms"
                    : project.category}
                </span>
                <span className="block truncate text-sm font-semibold">
                  {project.title}
                </span>
                <span className="text-muted-foreground block truncate text-xs">
                  {project.description}
                </span>
              </span>
              <span className="text-muted-foreground hidden shrink-0 text-xs font-medium lg:block">
                {project.technologies[0]}
              </span>
              <span aria-hidden="true" className="text-display pr-1 text-lg">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Caption
        title="Project explorer"
        text="Filter the list, then open a case study."
      />
    </article>
  );
}

function CareerLog() {
  const [open, setOpen] = useState<string | null>(roles[0].hash);
  return (
    <article
      className="tile bento-tile flex min-h-[28rem] flex-col p-5 sm:p-6"
      style={{ ["--i" as string]: 9 }}
    >
      <div className="mock min-h-0 flex-1 overflow-y-auto bg-white p-4 dark:bg-[#202938]">
        <p className="text-muted-foreground mb-3 font-mono text-[11px]">main</p>
        <ol className="space-y-2">
          {roles.map((role) => {
            const expanded = open === role.hash;
            return (
              <li key={role.hash}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? null : role.hash)}
                  className="hover:bg-surface focus-visible:ring-ring flex min-h-11 w-full items-start gap-3 rounded-xl px-2 py-2 text-left focus-visible:ring-2 focus-visible:outline-none"
                >
                  <span className="bg-display mt-1.5 size-2.5 shrink-0 rounded-full" />
                  <span className="min-w-0">
                    <span className="text-muted-foreground block font-mono text-[11px]">
                      {role.hash} · {role.tense}
                    </span>
                    <span className="block text-sm font-semibold">
                      {role.title}
                    </span>
                  </span>
                </button>
                {expanded ? (
                  <p className="text-muted-foreground px-8 pb-2 text-sm leading-relaxed">
                    {role.summary}
                  </p>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
      <Caption title="Experience" text="Click a commit to inspect the role." />
    </article>
  );
}

export function BentoHome() {
  const featured =
    projects.find((project) => project.slug === "happy-belly") ?? projects[0];
  const gallery = projects.slice(0, 3);

  return (
    <div className="bento">
      <article
        className="tile bento-tile @container flex flex-col justify-center p-6 sm:p-7"
        style={{ ["--i" as string]: 0 }}
      >
        <div>
          <p className="bg-surface inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm">
            <span
              className="size-2 rounded-full bg-[#2F9E62]"
              aria-hidden="true"
            />
            El Paso, TX · Available for remote work
          </p>
          <h1 className="mt-5 text-[min(17cqi,5.5rem)] leading-[0.9] font-bold tracking-[-0.045em] uppercase">
            Emmanuel
            <span className="text-display block">Garcia</span>
          </h1>
          <p className="mt-4 text-xl font-medium tracking-tight sm:text-2xl">
            Full stack software developer.
          </p>
          <p className="text-muted-foreground mt-3 max-w-md text-base leading-relaxed">
            I build web platforms, mobile apps, and business software from El
            Paso, TX, including Happy Belly and tools local teams actually use.
          </p>
        </div>
        <div className="mt-6 flex flex-col gap-2 min-[375px]:flex-row min-[375px]:flex-wrap">
          <a
            href="#board"
            className="pill bg-primary text-primary-foreground focus-visible:ring-ring inline-flex h-[45px] items-center justify-center px-5 text-sm font-semibold hover:bg-[var(--primary-hover)] focus-visible:ring-2 focus-visible:outline-none"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="pill bg-tile text-foreground focus-visible:ring-ring inline-flex h-[45px] items-center justify-center px-5 text-sm font-semibold shadow-[var(--tile-shadow)] focus-visible:ring-2 focus-visible:outline-none"
          >
            Get in touch
          </a>
        </div>
      </article>

      <article
        className="tile bento-tile relative min-h-80 overflow-hidden p-0 sm:min-h-96"
        style={{ ["--i" as string]: 1 }}
      >
        <Image
          src="/emmanuel-high.jpg"
          alt="Emmanuel Garcia"
          fill
          priority
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover"
        />
        <p className="absolute bottom-4 left-4 rounded-full bg-white/80 px-3 py-1 text-sm font-medium text-[#111111] backdrop-blur-md">
          El Paso, TX
        </p>
      </article>

      <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
        <ElPasoClock />
        <article
          className="tile tile-cream bento-tile flex flex-col justify-center p-6 text-center"
          style={{ ["--i" as string]: 3 }}
        >
          <div>
            <p className="text-display text-7xl font-semibold tracking-tight">
              15+
            </p>
            <p className="mt-3 text-lg font-semibold">Projects shipped</p>
            <p className="text-muted-foreground text-sm">
              Web, mobile & full-stack platforms
            </p>
          </div>
        </article>
      </div>

      <article
        id="stack"
        className="tile bento-tile flex flex-col p-5 sm:p-6"
        style={{ ["--i" as string]: 4 }}
      >
        <ul className="grid flex-1 grid-cols-3 gap-2 md:grid-cols-2 lg:grid-cols-3">
          {stackChips.map((chip) => (
            <li key={chip.name}>
              <button
                type="button"
                title={chip.note}
                className="bg-surface hover:bg-background focus-visible:ring-ring h-full min-h-12 w-full rounded-xl px-1 text-center text-xs font-semibold transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:outline-none motion-reduce:transform-none sm:text-sm"
              >
                {chip.name}
              </button>
            </li>
          ))}
        </ul>
        <Caption title="Stack" text="Tools I ship production apps with." />
      </article>

      <article
        className="tile tile-sky bento-tile flex min-h-[24rem] flex-col p-5 sm:p-6 lg:min-h-[28rem]"
        style={{ ["--i" as string]: 5 }}
      >
        <a
          href={`/projects/${featured.slug}`}
          className="mock group relative block min-h-48 flex-1 overflow-hidden bg-white"
        >
          <Image
            src={featured.image}
            alt={featured.title}
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transform-none"
          />
        </a>
        <figcaption className="mt-4 flex flex-wrap items-end justify-between gap-3">
          <span>
            <span className="block text-[17px] font-semibold">
              {featured.title}
            </span>
            <span className="text-muted-foreground text-sm">
              {featured.category}
            </span>
          </span>
          <span className="text-display text-sm font-semibold">
            View case study →
          </span>
        </figcaption>
      </article>

      <AskEmmanuel />

      <ProjectExplorer />

      <TerminalTile />

      <CareerLog />

      <article
        className="tile tile-blush bento-tile flex flex-col p-5 sm:p-6"
        style={{ ["--i" as string]: 10 }}
      >
        <div className="grid min-h-40 flex-1 grid-cols-3 gap-2">
          {gallery.map((project) => (
            <a
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="mock group relative block overflow-hidden bg-white"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="180px"
                className="object-cover object-top transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none"
              />
            </a>
          ))}
        </div>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <Caption
            title="Selected work"
            text="A few of the nine shipped projects."
          />
          <Link
            href="/projects"
            className="pill bg-tile text-foreground inline-flex h-10 shrink-0 items-center px-4 text-sm font-semibold shadow-[var(--tile-shadow)]"
          >
            See all 9 projects →
          </Link>
        </div>
      </article>

      <article
        id="contact"
        className="tile bento-tile col-span-full p-5 sm:p-7"
        style={{ ["--i" as string]: 11 }}
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <h2 className="text-[17px] font-semibold">Contact</h2>
            <p className="text-muted-foreground mt-1 text-sm">
              I&apos;m always interested in new opportunities and
              collaborations. Whether you have a project in mind or just want to
              say hello, feel free to reach out!
            </p>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href={`mailto:${LINKS.email}`}
                  className="bg-surface flex min-h-14 items-center gap-3 rounded-2xl px-4"
                >
                  <Mail className="text-display size-4" aria-hidden="true" />
                  <span>
                    <span className="block text-sm font-semibold">Email</span>
                    <span className="text-muted-foreground text-sm break-all">
                      {LINKS.email}
                    </span>
                  </span>
                </a>
              </li>
              <li className="bg-surface flex min-h-14 items-center gap-3 rounded-2xl px-4">
                <MapPin className="text-display size-4" aria-hidden="true" />
                <span>
                  <span className="block text-sm font-semibold">
                    El Paso, TX
                  </span>
                  <span className="text-muted-foreground text-sm">
                    Available for remote work
                  </span>
                </span>
              </li>
              <li className="bg-surface flex min-h-14 items-center gap-3 rounded-2xl px-4">
                <Phone className="text-display size-4" aria-hidden="true" />
                <span>
                  <span className="block text-sm font-semibold">
                    Response time
                  </span>
                  <span className="text-muted-foreground text-sm">
                    Usually within 24 hours
                  </span>
                </span>
              </li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="pill bg-surface inline-flex h-10 items-center px-4 text-sm font-medium"
              >
                GitHub
              </a>
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="pill bg-surface inline-flex h-10 items-center px-4 text-sm font-medium"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${LINKS.email}`}
                className="pill bg-surface inline-flex h-10 items-center px-4 text-sm font-medium"
              >
                Email
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Send a Message</h3>
            <p className="text-muted-foreground mt-1 mb-3 text-sm">
              Fill out the form below and I&apos;ll get back to you as soon as
              possible.
            </p>
            <ContactForm />
          </div>
        </div>
      </article>
    </div>
  );
}
