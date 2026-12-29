import type { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://vtmaquinarias.cl";
// Single-locale site with localePrefix "never": URLs carry no /en or /es prefix.
// Listing prefixed URLs sent crawlers to redirects and 404s that each ran a server function.
function makeUrls(path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]) {
  return [
    {
      url: `${BASE_URL}${path || "/"}`,
      lastModified: new Date(),
      changeFrequency,
      priority,
    },
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", priority: 1.0, freq: "weekly" as const },
    { path: "/fabrication", priority: 0.8, freq: "monthly" as const },
    { path: "/fabrication/fiber-laser-cutting-machine", priority: 0.9, freq: "monthly" as const },
    { path: "/fabrication/4-in-1-laser-machine", priority: 0.9, freq: "monthly" as const },
    { path: "/fabrication/laser-cleaning-machine", priority: 0.9, freq: "monthly" as const },
    { path: "/fabrication/cnc-press-brake", priority: 0.9, freq: "monthly" as const },
    { path: "/fabrication/herramientas", priority: 0.7, freq: "monthly" as const },
    { path: "/fabrication/ironworker", priority: 0.9, freq: "monthly" as const },
    { path: "/fabrication/panel-bender", priority: 0.8, freq: "monthly" as const },
    { path: "/fabrication/air-compressor", priority: 0.8, freq: "monthly" as const },
    { path: "/automation", priority: 0.8, freq: "monthly" as const },
    { path: "/automation/collaborative-welding-arm", priority: 0.9, freq: "monthly" as const },
    { path: "/solutions/metal-fabrication", priority: 0.7, freq: "monthly" as const },
    { path: "/solutions/mineria", priority: 0.7, freq: "monthly" as const },
    { path: "/solutions/equipo-gastronomico", priority: 0.7, freq: "monthly" as const },
    { path: "/solutions/hvac-construction", priority: 0.7, freq: "monthly" as const },
    { path: "/about", priority: 0.6, freq: "monthly" as const },
    { path: "/contact", priority: 0.7, freq: "monthly" as const },
    { path: "/quote", priority: 0.8, freq: "monthly" as const },
    { path: "/blog", priority: 0.7, freq: "weekly" as const },
    { path: "/blog/vt-maquinarias-en-fabtech-2026", priority: 0.6, freq: "monthly" as const },
    { path: "/blog/fiber-laser-vs-co2-laser-cutting", priority: 0.6, freq: "monthly" as const },
    { path: "/blog/cobot-welding-roi-real-numbers", priority: 0.6, freq: "monthly" as const },
    { path: "/blog/press-brake-tonnage-calculator", priority: 0.6, freq: "monthly" as const },
    { path: "/blog/laser-cleaning-vs-sandblasting", priority: 0.6, freq: "monthly" as const },
    { path: "/blog/laser-welding-vs-tig-welding-comparison", priority: 0.6, freq: "monthly" as const },
    { path: "/privacy-policy", priority: 0.3, freq: "yearly" as const },
    { path: "/terms-of-service", priority: 0.3, freq: "yearly" as const },
  ];

  return pages.flatMap(({ path, priority, freq }) => makeUrls(path, priority, freq));
}
