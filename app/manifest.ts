import type { MetadataRoute } from "next";
import { siteMetadata } from "@/content/site/metadata";
import { brand } from "@/content/site/brand";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteMetadata.siteName}: ${brand.tagline}`,
    short_name: siteMetadata.siteName,
    description: siteMetadata.defaultDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#f7faf8",
    theme_color: "#006a4e",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }]
  };
}
