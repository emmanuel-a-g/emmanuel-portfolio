import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/site-chrome";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { getProject, projects } from "@/lib/projects";
import {
  breadcrumbSchema,
  jsonLd,
  pageMetadata,
  projectSchema,
} from "@/lib/seo";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return pageMetadata({
    title: `${project.title} — Emmanuel Garcia, El Paso`,
    description: `${project.description} Built by Emmanuel Garcia, a software and app developer in El Paso, TX.`,
    path: `/projects/${project.slug}`,
    image: project.image,
  });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const others = projects
    .filter((item) => item.slug !== project.slug)
    .slice(0, 3);

  return (
    <>
      <JsonLd
        data={jsonLd([
          projectSchema(project),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: project.title, path: `/projects/${project.slug}` },
          ]),
        ])}
      />
      <SiteFrame>
        <main id="main" className="mx-auto w-full max-w-[1200px] px-4 sm:px-10">
          <div className="tile p-6 sm:p-10">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Projects", href: "/projects" },
                { name: project.title, href: `/projects/${project.slug}` },
              ]}
            />
            <p className="text-display font-mono text-xs tracking-[0.18em] uppercase">
              {project.category} · Emmanuel Garcia · El Paso, TX
            </p>
            <h1 className="mt-3 max-w-4xl text-4xl leading-[0.95] font-bold tracking-tight sm:text-5xl">
              {project.title}
            </h1>
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pill bg-primary text-primary-foreground focus-visible:ring-ring inline-flex h-11 items-center px-4 text-sm font-semibold focus-visible:ring-2 focus-visible:outline-none"
              >
                Live Demo
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pill bg-surface focus-visible:ring-ring inline-flex h-11 items-center px-4 text-sm font-semibold focus-visible:ring-2 focus-visible:outline-none"
              >
                GitHub
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
              <figure className="mock bg-surface overflow-hidden">
                <div className="relative aspect-[16/10]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    priority
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    className="object-contain"
                  />
                </div>
              </figure>
              <div>
                <h2 className="text-xl font-semibold">Overview</h2>
                <p className="text-muted-foreground mt-3 leading-relaxed">
                  {project.description}
                </p>
                <h2 className="mt-8 text-xl font-semibold">
                  Stack and highlights
                </h2>
                <ul
                  className="mt-3 flex flex-wrap gap-2"
                  aria-label="Technologies"
                >
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="bg-surface rounded-xl px-2.5 py-1 font-mono text-xs"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
                <ul className="mt-4 space-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2 text-sm leading-relaxed"
                    >
                      <span
                        className="text-display mt-2 size-1.5 shrink-0 rounded-full bg-current"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <section className="mt-14">
              <h2 className="text-xl font-semibold">More projects</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                {others.map((item) => (
                  <li key={item.slug}>
                    <a
                      href={`/projects/${item.slug}`}
                      className="bg-surface focus-visible:ring-ring block min-h-11 rounded-2xl p-3 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </main>
      </SiteFrame>
    </>
  );
}
