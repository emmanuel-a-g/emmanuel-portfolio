"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BriefcaseBusiness,
  House,
  Layers,
  Mail,
  Moon,
  Sun,
  User,
} from "lucide-react";
import { useTheme } from "next-themes";
import { LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const navigation = [
  { href: "/", label: "Home", icon: House },
  { href: "/projects", label: "Projects", icon: BriefcaseBusiness },
  { href: "/about", label: "About", icon: User },
  { href: "/#stack", label: "Stack", icon: Layers },
  { href: "/#contact", label: "Contact", icon: Mail },
];

function Navigation({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();
  const [hash, setHash] = useState("");

  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [pathname]);

  const current =
    pathname === "/" && ["#stack", "#contact"].includes(hash)
      ? "/" + hash
      : pathname.startsWith("/projects/")
        ? "/projects"
        : pathname;

  return (
    <nav
      aria-label="Primary"
      className={
        mobile
          ? "bg-tile/95 fixed inset-x-0 bottom-0 z-50 border-t px-2 pt-1.5 pb-[calc(env(safe-area-inset-bottom)+0.375rem)] backdrop-blur-xl md:hidden"
          : "bg-surface hidden items-center gap-1 rounded-full p-1 md:flex"
      }
    >
      {navigation.map(({ href, label, icon: Icon }) => {
        const active = current === href;
        return (
          <a
            key={href}
            href={href}
            aria-current={active ? "location" : undefined}
            className={cn(
              "focus-visible:ring-ring inline-flex items-center justify-center font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none",
              mobile
                ? "h-13 w-1/5 flex-col gap-1 rounded-xl text-[11px]"
                : "h-10 rounded-full px-2.5 text-sm lg:px-4",
              active
                ? mobile
                  ? "bg-tint-peach text-foreground"
                  : "bg-tile text-foreground shadow-sm"
                : "text-muted-foreground hover:bg-tile/70 hover:text-foreground"
            )}
          >
            {mobile && (
              <Icon
                aria-hidden="true"
                className={cn("size-5", active && "text-display")}
              />
            )}
            {label}
          </a>
        );
      })}
    </nav>
  );
}

function ThemeButton() {
  const { setTheme } = useTheme();
  return (
    <button
      type="button"
      aria-label="Toggle color theme"
      onClick={() => {
        const isDark = document.documentElement.classList.contains("dark");
        setTheme(isDark ? "light" : "dark");
      }}
      className="pill text-foreground focus-visible:ring-ring hover:bg-surface inline-flex size-11 items-center justify-center focus-visible:ring-2 focus-visible:outline-none"
    >
      <Sun className="hidden size-4 dark:block" />
      <Moon className="size-4 dark:hidden" />
    </button>
  );
}

export function Header() {
  return (
    <header className="bg-background/95 md:sticky md:top-0 md:z-50 md:backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-[1200px] items-center justify-between gap-2 px-4 sm:px-10 md:h-21 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          className="focus-visible:ring-ring flex min-w-0 items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:outline-none"
        >
          <span className="relative hidden size-9 shrink-0 overflow-hidden rounded-full min-[360px]:block">
            <Image
              src="/emmanuel-circle.png"
              alt=""
              fill
              sizes="36px"
              className="object-cover"
            />
          </span>
          <span className="truncate text-sm font-semibold tracking-tight min-[390px]:text-base lg:text-lg">
            Emmanuel Garcia
          </span>
        </Link>
        <Navigation />
        <div className="flex shrink-0 items-center gap-1 justify-self-end">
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
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto w-full max-w-[1200px] px-4 pt-16 pb-[calc(7rem+env(safe-area-inset-bottom))] sm:px-10 md:pb-12">
      <div className="grid gap-10 sm:grid-cols-[1.4fr_auto_auto]">
        <div>
          <p className="text-4xl font-semibold tracking-tight">
            Have a project in mind?
          </p>
          <a
            href={`mailto:${LINKS.email}`}
            className="text-display mt-3 inline-flex text-base font-medium break-all underline decoration-[#C65D3B] underline-offset-4 sm:text-lg"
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
      <Navigation mobile />
    </>
  );
}
