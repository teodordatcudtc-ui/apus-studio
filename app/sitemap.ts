import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.apusstudio.ro";

  const routes = [
    "",
    "/despre-noi",
    "/servicii",
    "/servicii/frizerie",
    "/servicii/coafor",
    "/servicii/manichiura",
    "/galerie",
    "/contact",
    "/legal"
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.7
  }));
}

