import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

const ROUTES = [
  "",
  "/o-grze",
  "/mechaniki",
  "/faq",
  "/kontakt",
  "/polityka-prywatnosci",
  "/regulamin",
  "/polityka-cookies",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ROUTES.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.6,
  }));
}
