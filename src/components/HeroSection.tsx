import Image from "next/image";
import { FaArrowRight } from "react-icons/fa6";
import type { Messages } from "@/i18n/messages";

const technologies = [
  "Java & Spring Boot",
  "REST APIs",
  "React & TypeScript",
  "PostgreSQL",
  "Docker & Linux",
] as const;

export function HeroSection({ text }: Readonly<{ text: Messages }>) {
  return (
    <section id="home" className="hero-section page-container" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="availability"><span aria-hidden="true" />{text.hero.availability}</p>
        <p className="hero-name">{text.hero.name}</p>
        <h1 id="hero-title" tabIndex={-1}>{text.hero.role}</h1>
        <p className="hero-summary">{text.hero.summary}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">{text.hero.projects}<FaArrowRight aria-hidden="true" /></a>
          <a className="button button-secondary" href="#contact">{text.hero.contact}</a>
        </div>
        <ul className="technology-strip" aria-label={text.accessibility.coreTechnologies}>
          {technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </div>
      <div className="hero-visual">
        <div className="portrait-frame">
          <div className="portrait-glow" aria-hidden="true" />
          <Image
            src="/images/gabriel/portrait-professional.webp"
            alt={text.accessibility.portraitAlt}
            width={1122}
            height={1402}
            priority
            sizes="(max-width: 767px) 70vw, (max-width: 1023px) 40vw, 34vw"
            className="portrait-image"
          />
        </div>
      </div>
    </section>
  );
}


