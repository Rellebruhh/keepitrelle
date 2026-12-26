import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export const siteUrl = "https://keepitrelle.vercel.app";
export const routes = ["/", "/projects", "/experience", "/contact"];

export function pageMetadata(
  path: string,
  label: string,
  description: string,
): Metadata {
  const title =
    path === "/"
      ? siteConfig.name + " — Portfolio"
      : label + " | " + siteConfig.name;
  const images = [
    {
      url: "/images/ashfall.webp",
      width: 1860,
      height: 846,
      alt: "A burning eclipse above a ruined citadel",
    },
  ];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      type: "website",
      siteName: siteConfig.name,
      url: path,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
