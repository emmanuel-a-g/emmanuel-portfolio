const projectSlugs = [
  "realtor-dashboard-crm-cms",
  "happy-belly",
  "rene-mey-foundation-app",
  "happy-belly-web",
  "addmi-ecommerce-pos",
  "netflix-clone",
  "rene-mey-dashboard",
  "dae-woodshop",
  "cruza-ya",
];

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://emmanuelgarcia.dev",
  generateRobotsTxt: true,
  sitemapSize: 7000,
  changefreq: "weekly",
  priority: 0.7,
  transform: async (config, path) => {
    const priority =
      path === "/" ? 1 : path === "/about" || path === "/projects" ? 0.8 : 0.7;
    return {
      loc: path,
      changefreq: config.changefreq,
      priority,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
      alternateRefs: config.alternateRefs ?? [],
    };
  },
  additionalPaths: async (config) => {
    const routes = [
      "/",
      "/about",
      "/projects",
      ...projectSlugs.map((slug) => `/projects/${slug}`),
    ];
    return Promise.all(routes.map((route) => config.transform(config, route)));
  },
};
