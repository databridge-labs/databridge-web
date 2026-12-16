import type { MetadataRoute } from "next";
import { origin, integrations } from "@/lib/product";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/product",
    "/architecture",
    "/integrations",
    "/solutions",
    "/docs",
    "/docs/getting-started",
    "/docs/installation",
    "/docs/configuration",
    "/docs/execution",
    "/cloud",
    "/changelog",
    "/community",
    "/roadmap",
    "/about",
    "/privacy",
    ...integrations.map((i) => "/integrations/" + i.slug),
  ].map((path) => ({ url: origin + path }));
}
