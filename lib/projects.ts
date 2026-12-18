export const PROJECT_FILTERS = ["All", "Mobile", "Web", "Platform"] as const;

export type ProjectFilter = (typeof PROJECT_FILTERS)[number];
export type ProjectCategory = Exclude<ProjectFilter, "All">;

export type Project = {
  slug: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  highlights: string[];
  liveUrl: string;
  githubUrl: string;
  category: ProjectCategory;
};

export const projects: Project[] = [
  {
    slug: "realtor-dashboard-crm-cms",
    title: "Realtor Dashboard CRM + CMS Page",
    description:
      "Built a custom real estate operations platform with Next.js, Payload for CMS, Supabase, role-based admin workflows, transaction tracking, form-engine tools, HighLevel synchronization, and Dotloop integration foundations.",
    image:
      "https://res.cloudinary.com/milito/image/upload/v1785950577/mypage/Screenshot_2026-08-05_at_11.20.29_AM_hul2ir.png",
    technologies: ["Next.js", "Payload", "High Level", "Dotloop", "Typescript"],
    highlights: [
      "Custom real estate operations platform",
      "Payload for CMS",
      "Supabase",
      "Role-based admin workflows",
      "Transaction tracking",
      "Form-engine tools",
      "HighLevel synchronization",
      "Dotloop integration foundations",
    ],
    liveUrl: "https://callmereg.com",
    githubUrl: "https://github.com/emmanuel-a-g",
    category: "Platform",
  },
  {
    slug: "happy-belly",
    title: "Happy Belly",
    description:
      "Available on the App Store and Play Store, Happy Belly – Local Deals helps users discover the best food deals nearby. Built with a full-featured, user-focused experience, ready to expand to new cities.",
    image:
      "https://res.cloudinary.com/milito/image/upload/v1756431970/mypage/happybellyiosscreen_g8qev7.png",
    technologies: [
      "React Native CLI",
      "Firebase",
      "Google Maps SDK",
      "Javascript",
    ],
    highlights: [
      "Available on the App Store and Play Store",
      "Helps users discover the best food deals nearby",
      "Full-featured, user-focused experience",
      "Ready to expand to new cities",
    ],
    liveUrl:
      "https://apps.apple.com/us/app/happy-belly-local-deals/id6747798295",
    githubUrl: "https://github.com/emmanuel-a-g",
    category: "Mobile",
  },
  {
    slug: "rene-mey-foundation-app",
    title: "Mobile App: René Mey Foundation",
    description:
      "Developed the official React Native cross-platform mobile application for the René Mey Foundation, providing members with access to events, multimedia content, organization updates, and role-based features for instructors to submit workshop and therapy reports.",
    image:
      "https://res.cloudinary.com/milito/image/upload/v1785950960/mypage/Screenshot_2026-08-05_at_11.28.30_AM_vsiqwa.png",
    technologies: [
      "React Native",
      "Firebase",
      "Google Maps",
      "Typescript",
      "Sentry.io",
    ],
    highlights: [
      "Official React Native cross-platform mobile application",
      "Access to events, multimedia content, and organization updates",
      "Role-based features for instructors to submit workshop and therapy reports",
    ],
    liveUrl: "https://play.google.com/store/apps/details?id=com.renemey",
    githubUrl: "https://github.com/emmanuel-a-g",
    category: "Mobile",
  },
  {
    slug: "happy-belly-web",
    title: "Happy Belly Web",
    description:
      "Happy Belly website is a location-based deals app built with Next.js. Features include user authentication, QR code redemption, and real-time deal expiration. Currently live in El Paso, TX.",
    image:
      "https://res.cloudinary.com/milito/image/upload/v1747969923/mypage/happybellyscreen.png",
    technologies: ["Next.js", "Firebase", "Google Maps", "Javascript"],
    highlights: [
      "Location-based deals app built with Next.js",
      "User authentication",
      "QR code redemption",
      "Real-time deal expiration",
      "Currently live in El Paso, TX",
    ],
    liveUrl: "https://happybelly.app",
    githubUrl: "https://github.com/emmanuel-a-g",
    category: "Web",
  },
  {
    slug: "addmi-ecommerce-pos",
    title: "Addmi E-Commerce & POS",
    description:
      "Full-stack developer at Addmi, contributing to their e-commerce platform and POS system. Built and enhanced features across frontend and backend, integrated APIs, and collaborated closely with design to elevate the user experience.",
    image:
      "https://res.cloudinary.com/milito/image/upload/v1750830438/mypage/addmicafe_d4sznm.png",
    technologies: ["Vue.js", "Node.js", "GraphQL", "Nuxt.js", "Redux"],
    highlights: [
      "E-commerce platform and POS system",
      "Features across frontend and backend",
      "Integrated APIs",
    ],
    liveUrl: "https://addmi.com/b/addmi-cafe.-Mj0Zlrus2IVT2S6j44e/store",
    githubUrl: "https://github.com/emmanuel-a-g",
    category: "Platform",
  },
  {
    slug: "netflix-clone",
    title: "Netflix Clone",
    description:
      "Built entirely from scratch with vanilla CSS, this Netflix clone replicates the authentic experience. Developed with Vue.js and JavaScript, and secured with Firebase Authentication.",
    image:
      "https://res.cloudinary.com/milito/image/upload/v1663637768/mypage/netflix_y57pei.png",
    technologies: ["Vue.js", "Javascript", "CSS", "Netlify", "Firebase"],
    highlights: [
      "Built entirely from scratch with vanilla CSS",
      "Developed with Vue.js and JavaScript",
      "Secured with Firebase Authentication",
    ],
    liveUrl: "https://main--moviesiteclone.netlify.app/login",
    githubUrl: "https://github.com/emmanuel-a-g/netflix-clone",
    category: "Web",
  },
  {
    slug: "rene-mey-dashboard",
    title: "Rene Mey International Foundation Dashboard",
    description:
      "Developed an internal administration dashboard for the René Mey Foundation to manage users, instructors, events, multimedia content, and workshop/therapy reporting across the organization.",
    image:
      "https://res.cloudinary.com/milito/image/upload/v1776824009/mypage/renemey_dashboard_ygxg65.png",
    technologies: ["Next.js", "Firebase", "Google Maps", "Typescript"],
    highlights: [
      "Internal administration dashboard",
      "Manage users, instructors, events, and multimedia content",
      "Workshop and therapy reporting across the organization",
    ],
    liveUrl: "https://renemeyportal.org",
    githubUrl: "https://github.com/emmanuel-a-g",
    category: "Web",
  },
  {
    slug: "dae-woodshop",
    title: "DAE Woodshop",
    description:
      "Landing page for DAE, a woodworking workshop in Mexico City. Designed to showcase their craft and create a smooth first impression for potential customers.",
    image:
      "https://res.cloudinary.com/milito/image/upload/v1663637627/mypage/daeMin_pnq2wk.png",
    technologies: ["Next.js", "Material-UI", "Vercel", "Vanilla CSS"],
    highlights: [
      "Landing page for a woodworking workshop in Mexico City",
      "Designed to showcase their craft",
      "A smooth first impression for potential customers",
    ],
    liveUrl: "https://cdmx-xi.vercel.app/",
    githubUrl: "https://github.com/emmanuel-a-g/cdmx",
    category: "Web",
  },
  {
    slug: "cruza-ya",
    title: "Cruza Ya: Upcoming Mobile App",
    description:
      "Cruza Ya provides real-time border crossing updates—a must-have app for busy travelers. Currently in active development.",
    image:
      "https://res.cloudinary.com/milito/image/upload/v1756422958/mypage/cruzayawebsitescreenshot.png",
    technologies: ["React Native CLI", "Google Maps", "Nativewind", "Firebase"],
    highlights: [
      "Real-time border crossing updates",
      "For busy travelers",
      "Currently in active development",
    ],
    liveUrl: "https://cruzayaweb.vercel.app/",
    githubUrl: "https://github.com/emmanuel-a-g",
    category: "Mobile",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

const skillMatchers: Record<string, (tech: string) => boolean> = {
  JavaScript: (tech) => /javascript/i.test(tech),
  React: (tech) => /^react$/i.test(tech.trim()),
  "Vue.js": (tech) => /vue/i.test(tech),
  "Node.js": (tech) => /node/i.test(tech),
  "React Native": (tech) => /react native/i.test(tech),
  "Next.js & Nuxt.js": (tech) => /next\.js|nuxt/i.test(tech),
  Java: (tech) => /^java$/i.test(tech.trim()),
  Firebase: (tech) => /firebase/i.test(tech),
  MySQL: (tech) => /mysql/i.test(tech),
  MongoDB: (tech) => /mongo/i.test(tech),
  AWS: (tech) => /\baws\b/i.test(tech),
  Git: (tech) => /^git$/i.test(tech.trim()),
  Tailwind: (tech) => /tailwind/i.test(tech),
  GraphQL: (tech) => /graphql/i.test(tech),
  Redux: (tech) => /redux/i.test(tech),
};

export function projectsForSkill(skill: string) {
  const match = skillMatchers[skill];
  if (!match) return [];
  return projects.filter((project) => project.technologies.some(match));
}
