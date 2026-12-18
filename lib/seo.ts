import { LINKS } from "@/lib/constants";
import { SITE_URL, SKILLS } from "@/lib/profile";
import type { Project } from "@/lib/projects";
import type { Metadata } from "next";

const PERSON_ID = `${SITE_URL}/#emmanuel`;

export function pageMetadata({
  title,
  description,
  path,
  image = "/opengraph-image.png",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const url = `${SITE_URL}${path}`;
  const imageUrl = image.startsWith("http") ? image : image;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: "Emmanuel Garcia",
      title,
      description,
      images: [
        {
          url: imageUrl,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export function personSchema() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Emmanuel Garcia",
    jobTitle: "Full Stack Developer",
    url: SITE_URL,
    email: LINKS.email,
    image: `${SITE_URL}/emmanuel-high.jpg`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "El Paso",
      addressRegion: "TX",
      addressCountry: "US",
    },
    sameAs: [LINKS.github, LINKS.linkedin, "https://militolabs.com"],
    knowsAbout: [...SKILLS],
    worksFor: {
      "@type": "Organization",
      name: "Bedrock Digital Marketing",
    },
    affiliation: [
      {
        "@type": "Organization",
        name: "Milito Labs",
        url: "https://militolabs.com",
      },
      {
        "@type": "Organization",
        name: "REG / Call Me REG",
        url: "https://callmereg.com",
      },
      {
        "@type": "Organization",
        name: "Happy Belly",
        url: "https://happybelly.app",
      },
    ],
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "Emmanuel Garcia",
    url: SITE_URL,
    description:
      "Portfolio of Emmanuel Garcia, a full-stack software and app developer in El Paso, TX.",
    inLanguage: "en-US",
    author: { "@id": PERSON_ID },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function projectSchema(project: Project) {
  const applicationCategory =
    project.category === "Mobile"
      ? "MobileApplication"
      : project.category === "Web"
        ? "WebApplication"
        : "BusinessApplication";

  return {
    "@type": ["SoftwareApplication", "CreativeWork"],
    name: project.title,
    description: project.description,
    url: project.liveUrl,
    image: project.image,
    applicationCategory,
    featureList: project.highlights,
    author: { "@id": PERSON_ID },
    isPartOf: { "@id": `${SITE_URL}/#website` },
    sameAs: [project.githubUrl],
    ...(project.slug === "happy-belly"
      ? { operatingSystem: "iOS, Android" }
      : {}),
  };
}

export function jsonLd(graph: object[]) {
  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
