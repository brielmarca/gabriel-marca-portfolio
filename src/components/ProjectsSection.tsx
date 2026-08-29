import Image from "next/image";
import { personalProjects, projects } from "@/data/projects";
import type { Messages } from "@/i18n/messages";

export function ProjectsSection({ text }: Readonly<{ text: Messages }>) {
  return (
    <section id="projects" className="content-section page-container" aria-labelledby="projects-title">
      <div className="section-heading">
        <p className="technical-label">{text.annotations.projects}</p>
        <h2 id="projects-title" tabIndex={-1}>{text.projectsSection.title}</h2>
        <span className="heading-rule" aria-hidden="true" />
      </div>
      <div className="projects-list">
        {projects.map((project) => {
          const projectText = text.projectsSection[project.id];

          return (
            <article className="project-card" key={project.id}>
              <div className="project-image-frame">
                <Image src={project.image} alt={projectText.imageAlt} width={project.imageWidth} height={project.imageHeight} sizes="(max-width: 1099px) 100vw, 52vw" className="project-image" />
              </div>
              <div className="project-content">
                <p className="project-type">{projectText.type}</p>
                <h3>{project.name}</h3>
                <ul className="status-list" aria-label={text.accessibility.projectStatus}>
                  {project.statuses.map((status) => <li key={status}>{text.projectsSection.statuses[status]}</li>)}
                </ul>
                <dl className="project-summary-list">
                  <div>
                    <dt>{text.projectsSection.contextLabel}</dt>
                    <dd>{projectText.context}</dd>
                  </div>
                  <div>
                    <dt>{text.projectsSection.buildLabel}</dt>
                    <dd>{projectText.build}</dd>
                  </div>
                </dl>
                <ul className="technology-list" aria-label={text.accessibility.technologiesUsed}>
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology === "Responsive Design" ? text.projectsSection.technologyLabels[technology] : technology}</li>
                  ))}
                </ul>
                <a className="project-action" href={project.url} target="_blank" rel="noopener noreferrer">
                  {projectText.action}
                  <span className="sr-only">: {project.name}. {text.accessibility.externalLink}</span>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" /></svg>
                </a>
              </div>
            </article>
          );
        })}
      </div>
      <div className="personal-projects-heading">
        <p className="technical-label">{text.projectsSection.personalTitle}</p>
        <span aria-hidden="true" />
      </div>
      <div className="personal-projects-list">
        {personalProjects.map((project) => {
          const projectText = text.projectsSection[project.id];

          return (
            <article className="personal-project" key={project.id}>
              <header>
                <p>{text.projectsSection.personalType}</p>
                <h3>{projectText.name}</h3>
              </header>
              <dl className="personal-project-details">
                <div>
                  <dt>{text.projectsSection.personalLabels.goal}</dt>
                  <dd>{projectText.goal}</dd>
                </div>
                <div>
                  <dt>{text.projectsSection.personalLabels.implementation}</dt>
                  <dd>{projectText.implementation}</dd>
                </div>
                <div>
                  <dt>{text.projectsSection.personalLabels.reliability}</dt>
                  <dd>{projectText.reliability}</dd>
                </div>
              </dl>
              <ul className="personal-project-technologies" aria-label={text.accessibility.technologiesUsed}>
                {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
