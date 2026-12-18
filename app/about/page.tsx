import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { AFFILIATIONS, BIO, FAQS, SKILLS } from "@/lib/profile";
import { breadcrumbSchema, jsonLd, pageMetadata } from "@/lib/seo";
import { projects } from "@/lib/projects";

export const metadata: Metadata = pageMetadata({
  title: "About Emmanuel Garcia — Software & App Developer in El Paso, TX",
  description:
    "Emmanuel Garcia is a full-stack software and app developer in El Paso, TX. He runs Happy Belly, builds through Milito Labs, handles technology for REG / Call Me REG, and works at Bedrock Digital Marketing.",
  path: "/about",
});

export default function AboutPage() {
  const happyBelly = projects.find((project) => project.slug === "happy-belly");
  const realtor = projects.find(
    (project) => project.slug === "realtor-dashboard-crm-cms"
  );

  return (
    <>
      <JsonLd
        data={jsonLd([
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
          {
            "@type": "FAQPage",
            mainEntity: FAQS.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            })),
          },
        ])}
      />
      <Header />
      <main id="main" className="mx-auto max-w-3xl px-4 pt-24 pb-20 sm:px-6">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "About", href: "/about" },
          ]}
        />
        <p className="text-display font-mono text-xs tracking-[0.18em] uppercase">
          01 — About
        </p>
        <h1 className="mt-3 text-4xl leading-[0.95] font-bold tracking-tight uppercase sm:text-5xl">
          About Emmanuel Garcia — Software &amp; App Developer in El Paso, TX
        </h1>
        <p className="text-muted-foreground mt-4 text-base leading-relaxed">
          Emmanuel Garcia is a full-stack software and app developer in El Paso,
          TX. He builds websites, mobile apps, and the business software behind
          them.
        </p>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">
            Engineering story
          </h2>
          {BIO.map((paragraph) => (
            <p
              key={paragraph}
              className="text-muted-foreground leading-relaxed"
            >
              {paragraph}
            </p>
          ))}
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold tracking-tight">
            El Paso roots
          </h2>
          <p className="text-muted-foreground mt-3 leading-relaxed">
            Emmanuel is based in El Paso, TX. Happy Belly, his restaurant-deals
            app, is live there. Milito Labs builds websites, automation, and
            business apps, and REG / Call Me REG is an El Paso real estate team
            where he handles Digital Operations, technology, and automation. He
            is available for remote work and open to new opportunities.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold tracking-tight">
            Web and mobile apps
          </h2>
          <p className="text-muted-foreground mt-3 leading-relaxed">
            The work covers full-stack websites and mobile apps: responsive
            interfaces, backends, and the connections between them. Public
            projects include Happy Belly on the App Store, Play Store, and web,
            the René Mey Foundation app and dashboard, an Addmi e-commerce and
            POS system, and the Call Me REG operations platform.
          </p>
          <h3 className="mt-6 text-lg font-medium">
            Technologies I work with:
          </h3>
          <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {SKILLS.map((skill) => (
              <li
                key={skill}
                className="border-border bg-card border px-3 py-2 text-sm"
              >
                {skill}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold tracking-tight">
            Ventures and work
          </h2>
          <ul className="mt-4 space-y-4">
            {AFFILIATIONS.map((item) => (
              <li key={item.name} className="border-border bg-card border p-4">
                <h3 className="text-lg font-semibold">{item.name}</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                  {item.role}
                </p>
                {item.name === "Happy Belly" && happyBelly ? (
                  <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                    {happyBelly.description}
                  </p>
                ) : null}
                {item.name === "REG / Call Me REG" && realtor ? (
                  <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                    {realtor.description}
                  </p>
                ) : null}
                <div className="mt-3 flex flex-wrap gap-3 text-sm">
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-display underline underline-offset-2"
                    >
                      {item.url.replace(/^https:\/\//, "")}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : null}
                  {item.name === "Happy Belly" ? (
                    <Link
                      href="/projects/happy-belly"
                      className="underline underline-offset-2"
                    >
                      Happy Belly case study
                    </Link>
                  ) : null}
                  {item.name === "REG / Call Me REG" ? (
                    <Link
                      href="/projects/realtor-dashboard-crm-cms"
                      className="underline underline-offset-2"
                    >
                      REG platform case study
                    </Link>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight">
            Questions about Emmanuel Garcia in El Paso
          </h2>
          <div className="mt-4 space-y-6">
            {FAQS.map((item) => (
              <article key={item.question}>
                <h3 className="text-lg font-medium">{item.question}</h3>
                <p className="text-muted-foreground mt-2 leading-relaxed">
                  {item.answer}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
