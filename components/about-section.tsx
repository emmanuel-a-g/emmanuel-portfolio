import { Pane } from "@/components/pane";
import { BIO } from "@/lib/profile";

export function AboutSection() {
  return (
    <Pane
      id="about"
      index="05"
      title="About"
      meta="El Paso, TX"
      bodyClassName="p-4 sm:p-5"
    >
      <div className="space-y-4">
        {BIO.map((paragraph) => (
          <p
            key={paragraph}
            className="text-muted-foreground text-sm leading-relaxed sm:text-base"
          >
            {paragraph}
          </p>
        ))}
      </div>
      <a
        href="/about"
        className="border-border hover:border-display focus-visible:ring-ring mt-5 inline-flex min-h-11 items-center rounded-md border px-4 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
      >
        About Emmanuel Garcia
      </a>
    </Pane>
  );
}
