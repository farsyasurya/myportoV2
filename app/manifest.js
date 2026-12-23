import { seoConfig } from "@/lib/seo";

/**
 * Generates /manifest.webmanifest for PWA & mobile SEO metadata.
 * @returns {import("next").MetadataRoute.Manifest}
 */
export default function manifest() {
  return {
    name: seoConfig.siteName,
    short_name: "Farsya",
    description: seoConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0F1117",
    theme_color: "#2563eb",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/profile.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
