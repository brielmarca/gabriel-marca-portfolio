import Image from "next/image";
import type { Messages } from "@/i18n/messages";

export function HeroSection({ text }: Readonly<{ text: Messages }>) {
  return (
    <section id="home" className="hero-section page-container" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title" tabIndex={-1}>{text.hero.name}</h1>
        <p className="hero-role">{text.hero.role}</p>
        <p className="hero-summary">{text.hero.summary}</p>
        <p className="availability">{text.hero.availability}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">{text.hero.projects}</a>
          <a className="button button-secondary" href="#contact">{text.hero.contact}</a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="portrait-frame">
          <Image
            src="/images/gabriel/portrait-professional.webp"
            alt={text.accessibility.portraitAlt}
            width={1122}
            height={1402}
            priority
            sizes="(max-width: 720px) 100vw, 38vw"
            className="portrait-image"
          />
        </div>
      </div>
    </section>
  );
}
