"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { IconType } from "react-icons";
import { FaLinkedin } from "react-icons/fa6";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import { SiGithub, SiGmail, SiWhatsapp } from "react-icons/si";
import { LanguageSelector } from "@/components/LanguageSelector";
import { CommunitySection } from "@/components/CommunitySection";
import { EducationSection } from "@/components/EducationSection";

import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillGlyph } from "@/components/SkillGlyph";
import { emailAddress, socialLinks, whatsappUrl } from "@/data/contact";
import { navigationLinks } from "@/data/navigation";
import { coreSkillCategories, skillCategories } from "@/data/skills";
import { useLanguage } from "@/i18n/LanguageProvider";
import { messages } from "@/i18n/messages";

const themeStorageKey = "portfolio-theme";
type Theme = "dark" | "light";

const coreItemIcons = new Set([
  "java",
  "springBoot",
  "restApi",
  "react",
  "typescript",
  "postgresql",
  "docker",
  "linux",
  "git",
  "authenticationAuthorization",
  "springSecurity",
  "https",
]);

function subscribeToTheme(onThemeChange: () => void) {
  const observer = new MutationObserver(onThemeChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

function getThemeSnapshot(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function ThemeControl({ label, theme, onClick }: Readonly<{ label: string; theme: Theme; onClick: () => void }>) {
  return (
    <button type="button" className="header-control-button" aria-label={label} title={label} onClick={onClick}>
      {theme === "dark" ? <MdLightMode aria-hidden="true" /> : <MdDarkMode aria-hidden="true" />}
    </button>
  );
}

function ContactAction({
  label,
  detail,
  accessibleLabel,
  href,
  icon: Icon,
  color,
  platform,
  primary = false,
}: Readonly<{
  label: string;
  detail: string;
  accessibleLabel: string;
  href?: string;
  icon: IconType;
  color: string;
  platform: string;
  primary?: boolean;
}>) {
  const content = (
    <>
      <span className="contact-action-icon is-platform" data-platform={platform} aria-hidden="true" style={{ color }}>
        <Icon />
      </span>
      <span className="contact-action-copy">
        <strong>{label}</strong>
        <small>{detail}</small>
      </span>
    </>
  );

  if (!href) {
    return <span className="contact-action is-unavailable" aria-label={`${accessibleLabel}. ${detail}`} aria-disabled="true">{content}</span>;
  }

  const isExternal = href.startsWith("http");
  return (
    <a
      className={`contact-action ${primary ? "is-primary" : ""}`}
      href={href}
      aria-label={accessibleLabel}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
    >
      {content}
    </a>
  );
}

function format(template: string, key: string, value: string) {
  return template.replace(`{${key}}`, value);
}

export function PortfolioApp() {
  const { locale } = useLanguage();
  const text = messages[locale];
  const theme = useSyncExternalStore<Theme>(subscribeToTheme, getThemeSnapshot, () => "dark");
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLElement>(null);
  const menuWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: light)");
    const followSystemTheme = (event: MediaQueryListEvent) => {
      let savedTheme: string | null = null;
      try {
        savedTheme = window.localStorage.getItem(themeStorageKey);
      } catch {}
      if (savedTheme === "dark" || savedTheme === "light") return;
      document.documentElement.dataset.theme = event.matches ? "light" : "dark";
    };

    mediaQuery.addEventListener("change", followSystemTheme);
    return () => mediaQuery.removeEventListener("change", followSystemTheme);
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const headerHeight = document.querySelector("header")?.getBoundingClientRect().height ?? 72;
      const threshold = headerHeight + Math.min(160, window.innerHeight * 0.22);
      const sections = navigationLinks.map(({ id }) => document.getElementById(id)).filter((item): item is HTMLElement => item !== null);
      let current = sections[0]?.id ?? "home";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= threshold) current = section.id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = "contact";
      setActiveSection(current);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const desktopQuery = window.matchMedia("(min-width: 1200px)");
    const previousOverflow = document.body.style.overflow;
    const main = document.querySelector("main");
    const footer = document.querySelector("footer");
    document.body.style.overflow = "hidden";
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    requestAnimationFrame(() => menuPanelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus());

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const keepFocusInMenu = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const links = Array.from(menuPanelRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);
      const focusableElements = menuButtonRef.current ? [menuButtonRef.current, ...links] : links;
      const firstElement = focusableElements[0];
      const lastElement = focusableElements.at(-1);

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    };
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!menuWrapperRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("keydown", keepFocusInMenu);
    document.addEventListener("pointerdown", closeOnOutsideClick);
    desktopQuery.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("keydown", keepFocusInMenu);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      desktopQuery.removeEventListener("change", closeOnDesktop);
      document.body.style.overflow = previousOverflow;
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
    };
  }, [isOpen]);

  const closeAndFocusSection = (href: string) => {
    setIsOpen(false);
    requestAnimationFrame(() => {
      document.querySelector<HTMLElement>(`${href} h1, ${href} h2`)?.focus({ preventScroll: true });
    });
  };

  const toggleTheme = () => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    try {
      window.localStorage.setItem(themeStorageKey, nextTheme);
    } catch {}
  };

  const themeLabel = theme === "dark" ? text.theme.light : text.theme.dark;
  const externalContactLabel = (method: string) => `${format(text.accessibility.contactAction, "method", method)}. ${text.accessibility.externalLink}`;

  return (
    <>
      <a className="skip-link" href="#main-content">{text.accessibility.skip}</a>
      <div className="ambient ambient-purple" aria-hidden="true" />
      <div className="ambient ambient-blue" aria-hidden="true" />
      <header className="site-header">
        <div className="page-container header-inner enhanced-header-inner">
          <a className="brand" href="#home" aria-label={text.accessibility.brand}>GM<span>.</span></a>
          <nav aria-label={text.accessibility.primaryNavigation} className="hidden md:block">
            <ul className="flex items-center gap-1 lg:gap-4">
              {navigationLinks.map((link) => (
                <li key={link.id}>
                  <a className="nav-link" href={link.href} aria-current={activeSection === link.id ? "location" : undefined}>{text.navigation[link.id]}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header-actions">
            <div className="header-controls">
              <LanguageSelector text={text.language} />
              <ThemeControl label={themeLabel} theme={theme} onClick={toggleTheme} />
            </div>
            <div className="md:hidden mobile-menu-wrapper" ref={menuWrapperRef}>
              <button
                ref={menuButtonRef}
                type="button"
                className="menu-button"
                aria-expanded={isOpen}
                aria-controls="mobile-navigation"
                aria-label={isOpen ? text.accessibility.closeMenu : text.accessibility.openMenu}
                onClick={() => setIsOpen((open) => !open)}
              >
                <span className="sr-only">{isOpen ? text.accessibility.closeMenu : text.accessibility.openMenu}</span>
                <span aria-hidden="true" className={`menu-lines ${isOpen ? "is-open" : ""}`}><span /><span /></span>
              </button>
              {isOpen && (
                <nav ref={menuPanelRef} id="mobile-navigation" aria-label={text.accessibility.mobileNavigation} className="mobile-nav-panel">
                  <ul>
                    {navigationLinks.map((link) => (
                      <li key={link.id}>
                        <a href={link.href} aria-current={activeSection === link.id ? "location" : undefined} onClick={() => closeAndFocusSection(link.href)}>
                          {text.navigation[link.id]}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </div>
          </div>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        <HeroSection text={text} />
        <ProjectsSection text={text} />
        <CommunitySection text={text} />
        <section id="about" className="content-section page-container" aria-labelledby="about-title">
          <div className="about-layout">
            <div className="section-heading">
              <h2 id="about-title" tabIndex={-1}>{text.about.title}</h2>
            </div>
            <div className="about-copy">{text.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          </div>
        </section>
        <section id="skills" className="content-section page-container" aria-labelledby="skills-title">
          <div className="section-heading">
            <h2 id="skills-title" tabIndex={-1}>{text.skillsSection.title}</h2>
            <p className="section-description">{text.skillsSection.description}</p>
          </div>

          {/* Core Stack - primary engineering profile */}
          <div className="skills-grid enhanced-skills-grid">
            {coreSkillCategories.map((category) => (
              <article className="skill-card enhanced-skill-card" data-category={category.icon} key={category.code}>
                <div className="skill-card-header">
                  <span className="skill-icon" aria-hidden="true"><SkillGlyph icon={category.icon} /></span>
                  <h3>{text.skillLabels[category.icon]}</h3>
                  </div>
                <ul>
                  {category.items.map((item, index) => {
                    const startsGroup = item.group && item.group !== category.items[index - 1]?.group;
                    return (
                      <li className={startsGroup ? "skill-group-start" : undefined} data-group={item.group} key={item.icon}>
                        {startsGroup && item.group ? <span className="skill-group-label">{text.skillsSection.groups[item.group]}</span> : null}
                        <span className="skill-item-icon" data-icon={item.icon} aria-hidden="true" style={{ color: item.color }}><SkillGlyph icon={item.icon} /></span>
                        <span>{text.skillLabels[item.icon]}</span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            ))}
          </div>

          {/* Additional Technologies - complete verified technical inventory */}
          {skillCategories.length > 0 && (
            <details className="additional-skills-section">
              <summary>{text.skillsSection.additionalTitle}<span className="details-chevron" aria-hidden="true" /></summary>
              <div className="additional-skills-body">
              {skillCategories.map((category) => {
                const nonCoreItems = category.items.filter((item) => !coreItemIcons.has(item.icon));
                if (nonCoreItems.length === 0) return null;

                return (
                  <div key={category.code} className="additional-skill-category">
                    <h3 className="additional-skill-category-label">{text.skillLabels[category.icon]}</h3>
                    <ul className="additional-skill-list">
                      {nonCoreItems.map((item) => (
                        <li key={item.icon} className="additional-skill-item">
                          <span className="skill-item-icon" data-icon={item.icon} aria-hidden="true" style={{ color: item.color }}><SkillGlyph icon={item.icon} /></span>
                          <span>{text.skillLabels[item.icon]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
              </div>
            </details>
          )}
        </section>
        <EducationSection text={text} />
        <section id="contact" className="contact-section page-container" aria-labelledby="contact-title">
          <div className="contact-panel">
            <h2 id="contact-title" tabIndex={-1}>{text.contact.titleStart} <em>{text.contact.titleEmphasis}</em></h2>
            <p>{text.contact.description}</p>
            <div className="contact-links">
              <ContactAction label={text.contact.email} detail={text.contact.emailAction} accessibleLabel={format(text.accessibility.contactAction, "method", text.contact.email)} href={`mailto:${emailAddress}`} icon={SiGmail} color="#EA4335" platform="email" primary />
              <ContactAction label={text.contact.whatsapp} detail={whatsappUrl ? text.contact.whatsappAction : text.contact.availableSoon} accessibleLabel={whatsappUrl ? externalContactLabel(text.contact.whatsapp) : format(text.accessibility.contactAction, "method", text.contact.whatsapp)} href={whatsappUrl} icon={SiWhatsapp} color="#25B95A" platform="whatsapp" />
              <ContactAction label={text.contact.linkedin} detail={text.contact.linkedinAction} accessibleLabel={externalContactLabel(text.contact.linkedin)} href={socialLinks.find((link) => link.id === "linkedin")?.href} icon={FaLinkedin} color="#0A66C2" platform="linkedin" />
              <ContactAction label={text.contact.github} detail={text.contact.githubAction} accessibleLabel={externalContactLabel(text.contact.github)} href={socialLinks.find((link) => link.id === "github")?.href} icon={SiGithub} color="var(--monochrome-icon)" platform="github" />
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="page-container footer-inner">
          <p>{text.footer} {new Date().getFullYear()}</p>
          <nav aria-label={text.accessibility.socialLinks}>
            <a href={socialLinks.find((link) => link.id === "github")!.href} target="_blank" rel="noopener noreferrer" aria-label={`GitHub. ${text.accessibility.externalLink}`}>GitHub</a>
            <a href={socialLinks.find((link) => link.id === "linkedin")!.href} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn. ${text.accessibility.externalLink}`}>LinkedIn</a>
            <a href={`mailto:${emailAddress}`}>{text.contact.email}</a>
          </nav>
        </div>
      </footer>
    </>
  );
}

