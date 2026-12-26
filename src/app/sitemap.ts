import type { MetadataRoute } from "next";
import { routes, siteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({ url: siteUrl + path }));
}
