import { SITE_URL, site } from "./site";
import { featuredCredential } from "./credentials";

/*
 * schema.org data that tells search engines this site is the official page of
 * one person, and links it to the same person's LinkedIn and GitHub profiles.
 * This is what lets Google connect searches for the name to this site.
 */
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: site.name,
      givenName: "Mohammad",
      familyName: "Alhawamdeh",
      alternateName: ["Mohamad Alhawamdeh", "M. Alhawamdeh"],
      url: SITE_URL,
      image: `${SITE_URL}/image.jpeg`,
      jobTitle: "Software Engineer",
      description:
        "Software engineer in Toronto building backend systems, APIs, cloud infrastructure and full-stack products.",
      email: `mailto:${site.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Toronto",
        addressRegion: "ON",
        addressCountry: "CA",
      },
      worksFor: {
        "@type": "Organization",
        name: "WebSolArch",
        url: site.studio,
      },
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "McMaster University" },
        { "@type": "CollegeOrUniversity", name: "Humber Polytechnic" },
        { "@type": "CollegeOrUniversity", name: "Mohawk College" },
      ],
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          name: `${featuredCredential.name} – ${featuredCredential.level}`,
          credentialCategory: "Professional certification",
          url: featuredCredential.verifyUrl,
          dateCreated: featuredCredential.issuedISO,
          recognizedBy: { "@type": "Organization", name: "Anthropic" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Bachelor of Software Engineering Technology",
          credentialCategory: "degree",
          recognizedBy: { "@type": "CollegeOrUniversity", name: "McMaster University" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Advanced Diploma, Computer Programming & Analysis",
          credentialCategory: "diploma",
          recognizedBy: { "@type": "CollegeOrUniversity", name: "Humber Polytechnic" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Certificate, Business Management",
          credentialCategory: "certificate",
          recognizedBy: { "@type": "CollegeOrUniversity", name: "Mohawk College" },
        },
      ],
      knowsAbout: [
        "Claude",
        "AI Agents",
        "Model Context Protocol",
        "Software Engineering",
        "Backend Development",
        "REST APIs",
        "Node.js",
        "Next.js",
        "TypeScript",
        "AWS",
        "PostgreSQL",
        "MongoDB",
        "Spring Boot",
      ],
      sameAs: [site.linkedin, site.github],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: site.name,
      inLanguage: "en-CA",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: `${site.name} | Software Engineer`,
      mainEntity: { "@id": `${SITE_URL}/#person` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
  ],
};
