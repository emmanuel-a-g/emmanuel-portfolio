import type { Metadata } from "next";
import Image from "next/image";
import { SiteFrame } from "@/components/site-chrome";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { projects } from "@/lib/projects";
import { breadcrumbSchema, jsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Projects by Emmanuel Garcia, El Paso Software & App Developer",
  description:
    "Apps and websites built by Emmanuel Garcia in El Paso, TX, including Happy Belly, the René Mey Foundation, Addmi, and a real estate operations platform for REG (Call Me REG).",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={jsonLd([
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
          ]),
        ])}
      />
      <SiteFrame>
        <main id="main" className="mx-auto w-full max-w-[1200px] px-4 sm:px-10">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Projects", href: "/projects" },
            ]}
          />
          <p className="text-display font-mono text-xs tracking-[0.18em] uppercase">
            03 — Projects
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl leading-[0.95] font-bold tracking-tight uppercase sm:text-5xl">
            Projects by Emmanuel Garcia
          </h1>
          <p className="text-muted-foreground mt-4 max-w-2xl text-base leading-relaxed">
            Here are some of the projects I&apos;ve worked on. Each one
            represents a unique challenge and showcases different aspects of my
            development skills.
          </p>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {projects.map((project, index) => (
              <li key={project.slug} className="tile overflow-hidden">
                <a href={`/projects/${project.slug}`} className="block">
                  <span className="bg-pane relative block aspect-[16/10]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover object-top"
                    />
                  </span>
                  <span className="block p-4">
                    <span className="text-muted-foreground font-mono text-[11px] tracking-[0.14em] uppercase">
                      {String(index + 1).padStart(2, "0")} · {project.category}
                    </span>
                    <span className="mt-2 block text-xl font-semibold tracking-tight">
                      {project.title}
                    </span>
                    <span className="text-muted-foreground mt-2 block text-sm leading-relaxed">
                      {project.description}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </main>
      </SiteFrame>
    </>
  );
}
