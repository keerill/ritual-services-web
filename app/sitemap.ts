import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { siteConfig } from "@/lib/site";

const staticPaths = [
  "",
  "/uslugi",
  "/pakety",
  "/o-kompanii",
  "/pomoshch",
  "/kontakty",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const lastModified = new Date();

  const routes: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${base}${path || "/"}`,
    lastModified,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));

  const helpArticles = articles.map((a) => ({
    url: `${base}/pomoshch/${a.slug}`,
    lastModified: new Date(a.datePublished),
    changeFrequency: "monthly" as const,
    priority: 0.64,
  }));

  return [...routes, ...helpArticles];
}
