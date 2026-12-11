import { projects, type Project } from "@/constants/projects";
import type { FaqItem } from "@/constants/faq";

export const notableProjects = projects.slice(0, 5);

const baseUrl = "https://roshansharma.net";

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Roshan Sharma",
  jobTitle: "Software Engineer",
  url: baseUrl,
  sameAs: [
    "https://github.com/RoshanSharma11",
    "https://www.linkedin.com/in/theroshansharma",
    "https://x.com/RoshanS25033",
    "https://www.instagram.com/roshansharma_11/",
  ],
  image: `${baseUrl}/profile.jpeg`,
  description:
    "Software engineer and Computer Science undergraduate at NSUT with experience building production applications, transactional backends, concurrent systems, and scalable software.",
  knowsAbout: [
    "Software Engineering",
    "Backend Engineering",
    "System Design",
    "Concurrency",
    "Python",
    "TypeScript",
    "Go",
    "Node.js",
    "React",
    "Next.js",
    "Distributed Systems",
    "Database Design",
    "API Development",
    "Mobile App Development",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "professional inquiries",
    url: `${baseUrl}/contact`,
    availableLanguage: ["English"],
  },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Roshan Sharma — Software Engineer",
  url: baseUrl,
  description:
    "Portfolio of Roshan Sharma, a software engineer working on backend systems, product engineering, and production software.",
  author: {
    "@type": "Person",
    name: "Roshan Sharma",
  },
  publisher: {
    "@type": "Person",
    name: "Roshan Sharma",
  },
};

export const professionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Roshan Sharma — Software Engineering Services",
  url: `${baseUrl}/services`,
  description:
    "Software engineering across transactional backends, real-time systems, and production web and mobile platforms.",
  provider: {
    "@type": "Person",
    name: "Roshan Sharma",
    jobTitle: "Software Engineer",
    url: baseUrl,
  },
  areaServed: "Worldwide",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Software Engineering Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Full-Stack Web Platform Development",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Backend & API Development",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Mobile Application Development",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "System Design & Architecture",
        },
      },
    ],
  },
};

export const breadcrumbSchema = (items: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

export const faqSchema = (items: FaqItem[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
});

export const notableProjectsSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Notable projects by Roshan Sharma",
  numberOfItems: notableProjects.length,
  itemListElement: notableProjects.map((project, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: project.title,
    url: `${baseUrl}/projects/${project.id}`,
    description: project.description,
  })),
};

export const projectSchema = (project: Project) => ({
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name: project.title,
  description: project.longDescription,
  url: `${baseUrl}/projects/${project.id}`,
  image: project.image.startsWith("http")
    ? project.image
    : `${baseUrl}${project.image}`,
  author: {
    "@type": "Person",
    name: "Roshan Sharma",
    url: baseUrl,
  },
  keywords: project.techStack.join(", "),
  ...(project.repository && { codeRepository: project.repository }),
});
