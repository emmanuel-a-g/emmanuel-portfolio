"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const dockItems = [
  { href: "/", label: "Home", match: "home" },
  { href: "/projects", label: "Projects", match: "projects" },
  { href: "/about", label: "About", match: "about" },
  { href: "/#stack", label: "Stack", match: "stack" },
  { href: "/#contact", label: "Contact", match: "contact" },
] as const;

const headerLinks = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
] as const;

function ThemeButton({ className }: { className?: string }) {
  const { setTheme } = useTheme();
  return (
    <button
      type="button"
      aria-label="Toggle color theme"
      onClick={() => {
        const isDark = document.documentElement.classList.contains("dark");
        setTheme(isDark ? "light" : "dark");
      }}
      className={cn(
        "pill text-foreground focus-visible:ring-ring inline-flex size-10 items-center justify-center focus-visible:ring-2 focus-visible:outline-none",
        className
      )}
    >
      <Sun className="hidden size-4 dark:block" />
      <Moon className="size-4 dark:hidden" />
    </button>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="mx-auto w-full max-w-[1200px] bg-transparent px-4 sm:px-10">
      <div className="flex h-[84px] items-center justify-between gap-3">
        <Link
          href="/"
          className="focus-visible:ring-ring flex min-w-0 items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:outline-none"
        >
          <span className="relative size-9 shrink-0 overflow-hidden rounded-full">
            <Image
              src="/emmanuel-circle.png"
              alt=""
              fill
              sizes="36px"
              className="object-cover"
            />
          </span>
          <span className="truncate text-lg font-semibold tracking-tight">
            Emmanuel Garcia
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {headerLinks.map((link) => {
            const active =
              link.href === "/about"
                ? pathname === "/about"
                : link.href === "/projects"
                  ? pathname.startsWith("/projects")
                  : false;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "focus-visible:ring-ring rounded-full px-3 py-2 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none",
                  active
                    ? "bg-surface text-foreground"
                    : "text-muted-foreground hover:bg-surface hover:text-foreground"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-1">
          <ThemeButton />
          <a
            href={`/${LINKS.resume}`}
            target="_blank"
            rel="noopener noreferrer"
            className="pill bg-tile text-foreground focus-visible:ring-ring inline-flex h-10 items-center px-3 text-sm font-semibold shadow-[var(--tile-shadow)] focus-visible:ring-2 focus-visible:outline-none sm:h-11 sm:px-4"
          >
            Resume
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <button
            type="button"
            className="pill text-foreground focus-visible:ring-ring inline-flex size-11 items-center justify-center focus-visible:ring-2 focus-visible:outline-none md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>
      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="tile mb-3 flex flex-col gap-1 p-2 md:hidden"
        >
          {headerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:bg-surface min-h-11 rounded-full px-4 py-3 text-base font-medium"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

export function Dock() {
  const pathname = usePathname();
  const [hash, setHash] = useState("");
  const { setTheme } = useTheme();

  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [pathname]);

  return (
    <nav
      aria-label="Sections"
      className="dock-bar fixed bottom-4 left-1/2 z-50 flex h-12 max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-0.5 rounded-full p-1 backdrop-blur-[20px]"
    >
      {dockItems.map((item) => {
        const active =
          item.match === "home"
            ? pathname === "/" && hash !== "#stack" && hash !== "#contact"
            : item.match === "projects"
              ? pathname.startsWith("/projects")
              : item.match === "about"
                ? pathname === "/about"
                : item.match === "stack"
                  ? pathname === "/" && hash === "#stack"
                  : pathname === "/" && hash === "#contact";
        return (
          <a
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "dock-link focus-visible:ring-ring inline-flex h-10 items-center rounded-full px-2.5 text-[13px] font-medium focus-visible:ring-2 focus-visible:outline-none sm:px-3 sm:text-sm",
              active && "dock-link-active"
            )}
          >
            {item.label}
          </a>
        );
      })}
      <button
        type="button"
        aria-label="Toggle color theme"
        onClick={() => {
          const isDark = document.documentElement.classList.contains("dark");
          setTheme(isDark ? "light" : "dark");
        }}
        className="pill dock-link focus-visible:ring-ring inline-flex size-10 items-center justify-center focus-visible:ring-2 focus-visible:outline-none"
      >
        <Sun className="hidden size-4 dark:block" />
        <Moon className="size-4 dark:hidden" />
      </button>
    </nav>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto w-full max-w-[1200px] px-4 pt-16 pb-[120px] sm:px-10">
      <div className="grid gap-10 sm:grid-cols-[1.4fr_auto_auto]">
        <div>
          <p className="text-4xl font-semibold tracking-tight">
            Have a project in mind?
          </p>
          <a
            href={`mailto:${LINKS.email}`}
            className="text-display mt-3 inline-flex text-lg font-medium underline decoration-[#C65D3B] underline-offset-4"
          >
            {LINKS.email}
          </a>
        </div>
        <div>
          <p className="text-muted-foreground text-sm font-medium">Pages</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/projects">Projects</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/#contact">Contact</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-muted-foreground text-sm font-medium">Elsewhere</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="text-muted-foreground mt-10 text-sm">
        © {year} Emmanuel Garcia. All rights reserved.
      </p>
    </footer>
  );
}

export function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
      <Dock />
    </>
  );
}
