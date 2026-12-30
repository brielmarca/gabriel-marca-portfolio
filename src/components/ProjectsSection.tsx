import Image from "next/image";
import { projects } from "@/data/projects";
import type { Messages } from "@/i18n/messages";

export function ProjectsSection({ text }: Readonly<{ text: Messages }>) {
  return (
    <section id="projects" className="content-section page-container" aria-labelledby="projects-title">
      <div className="section-heading">
        <h2 id="projects-title" tabIndex={-1}>{text.projectsSection.title}</h2>
      </div>
      <div className="projects-list">
        {projects.map((project) => {
          const projectText = text.projectsSection[project.id];

          return (
            <article className="project-card" key={project.id} data-project={project.id}>
              <div className="project-image-frame">
                <Image src={project.image} alt={projectText.imageAlt} width={project.imageWidth} height={project.imageHeight} sizes="(max-width: 820px) 100vw, 55vw" className="project-image" />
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
                {!project.url && <p className="screenshot-note">{text.projectsSection.screenshotNote}</p>}
                <a className="project-action" href={project.url ?? project.image} target="_blank" rel="noopener noreferrer">
                  {projectText.action}
                  <span className="sr-only">: {project.name}. {text.accessibility.externalLink}</span>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" /></svg>
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

