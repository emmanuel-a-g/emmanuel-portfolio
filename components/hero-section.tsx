import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SocialLinks } from "@/components/social-links";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex flex-col justify-center overflow-x-clip pt-28 pb-16 lg:min-h-[100svh] lg:pt-32 lg:pb-20"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-8">
        <div className="rise-in lg:col-span-7">
          <p className="text-copper font-mono text-xs tracking-[0.22em] uppercase">
            Hi, my name is
          </p>
          <h1 className="font-display mt-4 text-[3.35rem] leading-[0.92] tracking-tight text-balance sm:text-7xl lg:text-8xl">
            Emmanuel <span className="text-copper italic">Garcia,</span>
          </h1>
          <p className="mt-4 max-w-xl text-xl font-medium tracking-tight sm:text-2xl">
            full stack software developer.
          </p>
        </div>

        <figure className="rise-in relative z-0 mx-auto w-full max-w-md [animation-delay:120ms] lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:max-w-none">
          <div
            aria-hidden="true"
            className="bg-copper/15 absolute -inset-8 -z-10 rounded-full blur-3xl"
          />
          <div
            aria-hidden="true"
            className="border-copper/30 absolute -right-3 -bottom-3 hidden h-full w-full rounded-[1.75rem] border lg:block"
          />
          <Image
            src="/emmanuel-high.jpg"
            alt="Emmanuel Garcia"
            width={1200}
            height={1200}
            priority
            sizes="(min-width: 1024px) 38vw, 100vw"
            className="border-border relative aspect-square w-full rounded-[1.5rem] border object-cover shadow-2xl"
          />
        </figure>

        <div className="rise-in [animation-delay:180ms] lg:col-span-7">
          <p className="text-muted-foreground max-w-xl text-base leading-relaxed text-pretty sm:text-lg">
            Welcome to my hub! I specialize in building exceptional digital
            experiences with modern web technologies. Feel free to explore my
            work and get in touch.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 px-6">
              <a href="#work">View My Work</a>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 px-6">
              <a href="#contact">Get In Touch</a>
            </Button>
          </div>

          <SocialLinks className="mt-8" />

          <dl className="border-border mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t pt-6">
            <div>
              <dt className="sr-only">Location</dt>
              <dd className="text-muted-foreground font-mono text-xs tracking-[0.16em] uppercase">
                El Paso, TX
              </dd>
            </div>
            <div>
              <dt className="sr-only">Availability</dt>
              <dd className="text-muted-foreground flex items-center gap-2 font-mono text-xs tracking-[0.16em] uppercase">
                <span
                  className="bg-copper size-1.5 rounded-full"
                  aria-hidden="true"
                />
                Open to new opportunities
              </dd>
            </div>
          </dl>

          <a
            href="#about"
            className="text-muted-foreground hover:text-foreground focus-visible:ring-ring group mt-10 inline-flex items-center gap-2 rounded-full font-mono text-[11px] tracking-[0.22em] uppercase focus-visible:ring-2 focus-visible:outline-none"
          >
            About
            <ArrowDown
              className="size-3.5 transition-transform group-hover:translate-y-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
