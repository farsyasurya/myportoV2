import profile from "@/data/profile";
import skills from "@/data/skill";

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://muhammadfarsyasurya.netlify.app";

export const siteUrl = rawSiteUrl.replace(/\/+$/, "");

export const seoConfig = {
  siteUrl,
  siteName: "Muhammad Farsya Surya — Portfolio",
  title: "Muhammad Farsya Surya — Full Stack Developer",
  shortTitle: "Farsya — Full Stack Developer",
  description:
    `${profile.name} is a ${profile.job} based in ${profile.location}, Indonesia. ${profile.description}`,
  keywords: [
    "Muhammad Farsya Surya",
    "Farsya",
    "Farsya Surya",
    "Full Stack Developer",
    "Full Stack Developer Indonesia",
    "Web Developer",
    "Frontend Developer",
    "Backend Developer",
    "Next.js Developer",
    "React Developer",
    "Portfolio",
    "Software Engineer",
    ...skills.map((skill) => skill.name),
  ],
  author: {
    name: profile.name,
    jobTitle: profile.job,
    location: profile.location,
    email: "suryafarsya16@gmail.com",
    github: "https://github.com/farsyasurya",
  },
};
