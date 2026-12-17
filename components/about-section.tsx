import { SectionHeading } from "@/components/section-heading";

const skills = [
  "JavaScript",
  "React",
  "Vue.js",
  "Node.js",
  "React Native",
  "Next.js & Nuxt.js",
  "Java",
  "Firebase",
  "MySQL",
  "MongoDB",
  "AWS",
  "Git",
  "Tailwind",
  "GraphQL",
  "Redux",
];

export function AboutSection() {
  return (
    <section id="about" className="border-border border-t py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="reveal">
          <SectionHeading index="01" title="About Me" />
          <div className="mt-8 max-w-3xl space-y-6">
            <p className="text-muted-foreground text-base leading-relaxed text-pretty sm:text-lg">
              Hello! I&apos;m Emmanuel, a passionate full stack software
              developer with a love for creating digital solutions that make a
              difference. Over the years, I&apos;ve worked on a variety of
              projects that have shaped my expertise in modern web technologies.
            </p>
            <p className="text-muted-foreground text-base leading-relaxed text-pretty sm:text-lg">
              I focus on building efficient, scalable applications—whether
              designing responsive user interfaces, developing robust backends,
              or connecting systems in meaningful ways. When I&apos;m not
              coding, you can find me exploring new technologies, creating apps
              for my community, or sharing time with friends and family.
            </p>
          </div>
        </div>

        <div className="reveal mt-16 sm:mt-20">
          <h3 className="text-lg font-medium tracking-tight">
            Technologies I work with:
          </h3>
          <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {skills.map((skill, index) => (
              <li
                key={skill}
                className="border-border flex items-baseline gap-3 border-b px-2 py-3.5"
              >
                <span className="text-copper font-mono text-[11px] tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm">{skill}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
