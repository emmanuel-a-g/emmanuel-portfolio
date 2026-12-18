"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const links = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { setTheme } = useTheme();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="border-border bg-background/95 fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md">
      <div
        ref={progressRef}
        className="scroll-progress bg-display absolute inset-x-0 top-0 h-px"
        aria-hidden="true"
      />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="focus-visible:ring-ring flex min-w-0 items-center gap-2 rounded-sm focus-visible:ring-2 focus-visible:outline-none"
        >
          <span className="relative size-8 shrink-0 overflow-hidden rounded-full">
            <Image
              src="/emmanuel-circle.png"
              alt=""
              fill
              sizes="32px"
              className="object-cover"
            />
          </span>
          <span className="truncate text-sm font-semibold tracking-tight uppercase">
            Emmanuel Garcia
          </span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {links.map((link) => {
            const active =
              link.href === "/about"
                ? pathname === "/about"
                : link.href === "/projects"
                  ? pathname.startsWith("/projects")
                  : false;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "focus-visible:ring-ring rounded-sm text-sm tracking-wide focus-visible:ring-2 focus-visible:outline-none",
                  active
                    ? "text-display"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href={`/${LINKS.resume}`}
            target="_blank"
            rel="noopener noreferrer"
            className="border-border hover:border-display focus-visible:ring-ring inline-flex h-9 items-center rounded-md border px-3 text-sm focus-visible:ring-2 focus-visible:outline-none"
          >
            Resume
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </nav>
        <div className="flex items-center gap-1">
          <p className="text-muted-foreground mr-2 hidden font-mono text-[11px] tracking-[0.14em] uppercase xl:block">
            El Paso, TX
          </p>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-11 rounded-md"
            aria-label="Toggle color theme"
            onClick={() => {
              const isDark =
                document.documentElement.classList.contains("dark");
              setTheme(isDark ? "light" : "dark");
            }}
          >
            <Sun className="hidden size-4 dark:block" />
            <Moon className="size-4 dark:hidden" />
          </Button>
          <Button
            ref={menuButtonRef}
            type="button"
            variant="ghost"
            size="icon"
            className="size-11 rounded-md md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </Button>
        </div>
      </div>
      {open ? (
        <div
          id="mobile-nav"
          className="border-border bg-background border-t md:hidden"
        >
          <nav
            className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3"
            aria-label="Mobile"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="hover:bg-pane focus-visible:ring-ring min-h-11 rounded-md px-3 py-3 text-base focus-visible:ring-2 focus-visible:outline-none"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`/${LINKS.resume}`}
              target="_blank"
              rel="noopener noreferrer"
              className="border-border text-display focus-visible:ring-ring mt-2 inline-flex min-h-11 items-center justify-center rounded-md border px-4 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
            >
              Resume
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
