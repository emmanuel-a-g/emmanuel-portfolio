import { LINKS } from "@/lib/constants";

export const SITE_URL = "https://emmanuelgarcia.dev";

export const BIO = [
  "Hello! I'm Emmanuel, a passionate full stack software developer with a love for creating digital solutions that make a difference. Over the years, I've worked on a variety of projects that have shaped my expertise in modern web technologies.",
  "I focus on building efficient, scalable applications—whether designing responsive user interfaces, developing robust backends, or connecting systems in meaningful ways. When I'm not coding, you can find me exploring new technologies, creating apps for my community, or sharing time with friends and family.",
] as const;

export const WELCOME =
  "Welcome to my hub! I specialize in building exceptional digital experiences with modern web technologies. Feel free to explore my work and get in touch.";

export const SKILLS = [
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
] as const;

export const AFFILIATIONS = [
  {
    name: "Happy Belly",
    role: "Runs Happy Belly, an El Paso restaurant-deals app.",
    url: "https://happybelly.app",
  },
  {
    name: "Milito Labs",
    role: "Builds websites, automation, and business apps through Milito Labs.",
    url: "https://militolabs.com",
  },
  {
    name: "REG / Call Me REG",
    role: "Handles Digital Operations, technology, and automation for this El Paso real estate team.",
    url: "https://callmereg.com",
  },
  {
    name: "Bedrock Digital Marketing",
    role: "Works at Bedrock Digital Marketing.",
    url: undefined,
  },
] as const;

export const FAQS = [
  {
    question: "Who is Emmanuel Garcia?",
    answer:
      "Emmanuel Garcia is a full-stack software and app developer in El Paso, TX. He designs and builds websites, mobile apps, and business software, from responsive interfaces to backends and the systems that connect them.",
  },
  {
    question: "Is Emmanuel Garcia based in El Paso?",
    answer:
      "Yes. Emmanuel Garcia is based in El Paso, TX. He is also available for remote work and usually replies within 24 hours.",
  },
  {
    question: "What does Emmanuel Garcia build?",
    answer:
      "He builds full-stack websites, mobile apps, and business software. His stack includes JavaScript, React, Vue.js, Node.js, React Native, Next.js, Nuxt.js, Firebase, and related tools listed on this site.",
  },
  {
    question: "What is Happy Belly?",
    answer:
      "Happy Belly is an El Paso restaurant-deals app run by Emmanuel Garcia. It is on the App Store and Play Store, and the website at happybelly.app is live in El Paso, TX. People use it to discover food deals nearby.",
  },
  {
    question: "What is Milito Labs?",
    answer:
      "Milito Labs is where Emmanuel Garcia builds websites, automation, and business apps. The studio site is militolabs.com.",
  },
  {
    question: "What does Emmanuel Garcia do for REG / Call Me REG?",
    answer:
      "He handles Digital Operations, technology, and automation for REG / Call Me REG, an El Paso real estate team. The public site is callmereg.com, and he built the team's real estate operations platform with a CRM and CMS.",
  },
  {
    question: "Where does Emmanuel Garcia work?",
    answer:
      "Emmanuel Garcia works at Bedrock Digital Marketing. He also runs Happy Belly, builds through Milito Labs, and handles technology and automation for REG / Call Me REG in El Paso.",
  },
  {
    question: "How can I contact Emmanuel Garcia?",
    answer: `Email ${LINKS.email}, use the contact form on emmanuelgarcia.dev, or reach him on LinkedIn and GitHub. He is open to new opportunities.`,
  },
] as const;
