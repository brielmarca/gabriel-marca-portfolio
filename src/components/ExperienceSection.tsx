import { experiences } from "@/data/experience";
import type { Messages } from "@/i18n/messages";

export function ExperienceSection({ text }: Readonly<{ text: Messages }>) {
  return (
    <section id="experience" className="content-section page-container" aria-labelledby="experience-title">
      <div className="section-heading">
        <p className="technical-label">{text.annotations.experience}</p>
        <h2 id="experience-title" tabIndex={-1}>{text.experience.title}</h2>
        <span className="heading-rule" aria-hidden="true" />
      </div>
      <div className="experience-list">
        {experiences.map((experience) => {
          const experienceText = text.experience.items[experience.id];

          return (
            <article className="experience-entry" data-priority={experience.priority} key={experience.id}>
              <header className="experience-header">
                <div>
                  <p className="experience-company">{experience.company}</p>
                  <h3>{experienceText.role}</h3>
                  {experienceText.relationship && <p className="experience-relationship">{experienceText.relationship}</p>}
                </div>
                <div className="experience-meta">
                  <p>{experienceText.period}</p>
                  <p>{experienceText.location}</p>
                  {experience.current && <span>{text.experience.current}</span>}
                </div>
              </header>
              <p className="experience-summary">{experienceText.summary}</p>
              {experienceText.highlights.length > 0 && (
                <ul className="experience-highlights">
                  {experienceText.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              )}
              {experience.technologies && (
                <p className="experience-technologies">
                  <span>{text.experience.technologyLabel}</span>
                  {experience.technologies.join(" · ")}
                </p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
