"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { LINKS } from "@/lib/constants";
import { NAV_ITEMS, SECTION_IDS } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<(typeof SECTION_IDS)[number]>("hero");
  const { setTheme } = useTheme();
  const progressRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const scrollY = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, scrollY / maxScroll) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      setScrolled(scrollY > 8);

      const marker = window.innerHeight * 0.32;
      let current: (typeof SECTION_IDS)[number] = "hero";
      for (const id of SECTION_IDS) {
        const section = document.getElementById(id);
        if (!section) continue;
        if (section.getBoundingClientRect().top <= marker) current = id;
      }
      setActive((previous) => (previous === current ? previous : current));
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen]);

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50",
        scrolled
          ? "border-border bg-background/80 border-b backdrop-blur-md"
          : "border-b border-transparent"
      )}
    >
      <div
        ref={progressRef}
        className="scroll-progress bg-copper absolute inset-x-0 top-0 h-px"
        aria-hidden="true"
      />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#hero"
          className="focus-visible:ring-ring flex min-w-0 items-center gap-3 rounded-full focus-visible:ring-2 focus-visible:outline-none"
        >
          <span className="ring-copper/40 relative size-9 shrink-0 overflow-hidden rounded-full ring-1">
            <Image
              src="/emmanuel-circle.png"
              alt=""
              fill
              sizes="36px"
              className="object-cover"
            />
          </span>
          <span className="truncate text-sm font-medium tracking-tight">
            Emmanuel Garcia
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "focus-visible:ring-ring relative py-1 text-sm tracking-wide transition-colors focus-visible:rounded-sm focus-visible:ring-2 focus-visible:outline-none",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "bg-copper absolute -bottom-1 left-0 h-px w-full origin-left transition-transform motion-reduce:transition-none",
                    isActive ? "scale-x-100" : "scale-x-0"
                  )}
                  aria-hidden="true"
                />
              </a>
            );
          })}
          <Button asChild variant="outline" size="sm">
            <a
              href={`/${LINKS.resume}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Button>
        </nav>

        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-11"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
          >
            <Sun className="hidden size-4 dark:block" />
            <Moon className="size-4 dark:hidden" />
          </Button>
          <Button
            ref={menuButtonRef}
            type="button"
            variant="ghost"
            size="icon"
            className="size-11 md:hidden"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? (
              <X className="size-4" />
            ) : (
              <Menu className="size-4" />
            )}
            <span className="sr-only">
              {isMenuOpen ? "Close menu" : "Open menu"}
            </span>
          </Button>
        </div>
      </div>

      {isMenuOpen ? (
        <div
          id="mobile-nav"
          ref={menuRef}
          className="border-border bg-background/95 border-t backdrop-blur-md md:hidden"
        >
          <nav
            className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8"
            aria-label="Mobile"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "focus-visible:ring-ring rounded-xl px-3 py-3 text-base transition-colors focus-visible:ring-2 focus-visible:outline-none",
                    isActive
                      ? "bg-accent text-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={`/${LINKS.resume}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMenuOpen(false)}
              className="border-border text-copper focus-visible:ring-ring mt-2 inline-flex h-11 items-center justify-center rounded-full border px-4 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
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
