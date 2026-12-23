import profile from "@/data/profile";
import projects from "@/data/project";
import skills from "@/data/skill";
import work from "@/data/work";
import { seoConfig, siteUrl } from "@/lib/seo";

/**
 * Emits Schema.org JSON-LD structured data for Person, WebSite, ProfilePage, and Projects.
 */
export default function JsonLd() {
  const currentWork = work[0];

  const personSchema = {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: profile.name,
    alternateName: "Farsya",
    jobTitle: profile.job,
    description: profile.description,
    url: siteUrl,
    image: `${siteUrl}${profile.photo}`,
    email: `mailto:${seoConfig.author.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.location,
      addressCountry: "ID",
    },
    sameAs: [seoConfig.author.github],
    knowsAbout: skills.map((skill) => skill.name),
    ...(currentWork
      ? {
          worksFor: {
            "@type": "Organization",
            name: currentWork.company,
          },
        }
      : {}),
  };

  const websiteSchema = {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: seoConfig.siteName,
    description: seoConfig.description,
    publisher: { "@id": `${siteUrl}/#person` },
  };

  const profilePageSchema = {
    "@type": "ProfilePage",
    "@id": `${siteUrl}/#profilepage`,
    url: siteUrl,
    name: seoConfig.title,
    isPartOf: { "@id": `${siteUrl}/#website` },
    mainEntity: { "@id": `${siteUrl}/#person` },
  };

  const projectsSchema = {
    "@type": "ItemList",
    "@id": `${siteUrl}/#projects`,
    name: "Featured Projects",
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareApplication",
        name: project.title,
        description: project.description,
        applicationCategory: "WebApplication",
        url: project.demo || project.github || siteUrl,
        author: { "@id": `${siteUrl}/#person` },
      },
    })),
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [personSchema, websiteSchema, profilePageSchema, projectsSchema],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
