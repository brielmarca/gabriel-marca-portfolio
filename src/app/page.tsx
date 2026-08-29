import type { Metadata } from "next";
import { PortfolioApp } from "@/components/PortfolioApp";
import { LanguageProvider } from "@/i18n/LanguageProvider";

const siteUrl = "https://brielmarca-portfolio.pages.dev";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Gabriel Marca Portfolio",
    title: "Gabriel Marca | Full-Stack Developer",
    description: "Gabriel Marca builds secure, production-ready web systems for businesses.",
  },
  twitter: {
    card: "summary",
    title: "Gabriel Marca | Full-Stack Developer",
    description: "Gabriel Marca builds secure, production-ready web systems for businesses.",
  },
  robots: { index: true, follow: true },
};

const personStructuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Gabriel Marca",
  url: "https://brielmarca-portfolio.pages.dev",
  jobTitle: "Full-Stack Developer",
  sameAs: [
    "https://github.com/brielmarca",
    "https://www.linkedin.com/in/gabrielmarca",
  ],
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "University of the People",
  },
  knowsAbout: ["Java", "Spring Boot", "REST APIs", "React", "TypeScript", "PostgreSQL", "Docker", "Linux"],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personStructuredData).replace(/</g, "\\u003c") }}
      />
      <LanguageProvider>
        <PortfolioApp />
      </LanguageProvider>
    </>
  );
}
