import { siteUrl } from "@/lib/seo";

/**
 * Generates /sitemap.xml for search engine crawlers.
 * @returns {import("next").MetadataRoute.Sitemap}
 */
export default function sitemap() {
  const lastModified = new Date();

  return [
    {
      url: `${siteUrl}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
