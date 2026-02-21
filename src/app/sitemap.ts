import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://permatautem.com";
  const now = new Date();

  const routes = [
    "",
    "/about/permata",
    "/about/visi-misi",
    "/about/organisasi",
    "/about/exco",
    "/programmes",
    "/programmes/akademik",
    "/programmes/budaya",
    "/programmes/kebajikan",
    "/programmes/rangkaian",
    "/news",
    "/gallery",
    "/contact",
    "/join",
    "/privacy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
