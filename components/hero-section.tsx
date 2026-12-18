import Image from "next/image";
import { LINKS } from "@/lib/constants";
import { WELCOME } from "@/lib/profile";

export function HeroSection() {
  return (
    <section id="hero" className="scroll-mt-24">
      <div className="grid items-end gap-8 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <p className="text-display font-mono text-xs tracking-[0.2em] uppercase">
            00 — Hi, my name is
          </p>
          <h1 className="mt-3 text-[clamp(2.8rem,11vw,7.4rem)] leading-[0.84] font-bold tracking-[-0.045em] uppercase">
            Emmanuel
            <span className="text-display block">Garcia</span>
          </h1>
          <p className="mt-4 text-xl font-medium tracking-tight sm:text-2xl">
            full stack software developer.
          </p>
          <p className="text-muted-foreground mt-4 max-w-xl text-base leading-relaxed">
            {WELCOME}
          </p>
          <dl className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] tracking-[0.14em] uppercase">
            <div>
              <dt className="sr-only">Location</dt>
              <dd>El Paso, TX</dd>
            </div>
            <div>
              <dt className="sr-only">Availability</dt>
              <dd className="text-display">Open to new opportunities</dd>
            </div>
            <div>
              <dt className="sr-only">Work mode</dt>
              <dd>Available for remote work</dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <a
              href="#work"
              className="bg-primary text-primary-foreground focus-visible:ring-ring inline-flex min-h-11 items-center justify-center rounded-md px-4 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="border-border hover:border-display focus-visible:ring-ring inline-flex min-h-11 items-center justify-center rounded-md border px-4 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
            >
              Get In Touch
            </a>
            <a
              href={`/${LINKS.resume}`}
              target="_blank"
              rel="noopener noreferrer"
              className="border-border hover:border-display focus-visible:ring-ring inline-flex min-h-11 items-center justify-center rounded-md border px-4 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
            >
              Resume
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
        <figure className="border-border bg-card min-w-0 border lg:col-span-5">
          <figcaption className="border-border text-muted-foreground border-b px-3 py-2 font-mono text-[11px] tracking-[0.16em] uppercase">
            El Paso, TX
          </figcaption>
          <Image
            src="/emmanuel-high.jpg"
            alt="Emmanuel Garcia"
            width={1200}
            height={1200}
            priority
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-square w-full object-cover"
          />
        </figure>
      </div>
    </section>
  );
}
