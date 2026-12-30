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
          const statuses = project.statuses.filter(status => status !== "live" || !project.statuses.includes("production"));

          return (
            <article className="project-card" key={project.id} data-project={project.id}>
              <figure className="project-figure">
                <div className="project-image-frame">
                  <Image src={project.image} alt={projectText.imageAlt} width={project.imageWidth} height={project.imageHeight} sizes="(max-width: 820px) 100vw, 58vw" className="project-image" />
                </div>
                {!project.url && <figcaption className="screenshot-note">{text.projectsSection.screenshotNote}</figcaption>}
              </figure>
              <div className="project-content">
                <h3>{project.name}</h3>
                <p className="project-type">{projectText.type}</p>
                <p className="project-status" aria-label={text.accessibility.projectStatus + ": " + statuses.map(status => text.projectsSection.statuses[status]).join(", ")}>
                  {statuses.map(status => text.projectsSection.statuses[status]).join(", ")}
                </p>
                <p>{projectText.context}</p>
                <p>{projectText.build}</p>
                <p className="project-stack" aria-label={text.accessibility.technologiesUsed + ": " + project.technologies.map(technology => technology === "Responsive Design" ? text.projectsSection.technologyLabels[technology] : technology).join(", ")}>
                  {project.technologies.map(technology => technology === "Responsive Design" ? text.projectsSection.technologyLabels[technology] : technology).join(", ")}
                </p>
                <div className="project-actions">
                  <a className="project-action" href={project.url ?? project.image} target="_blank" rel="noopener noreferrer">
                    {projectText.action}
                    <span className="sr-only">: {project.name}. {text.accessibility.externalLink}</span>
                  </a>
                  {project.repositoryUrl && (
                    <a className="project-action project-repository" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" aria-label={`GitHub: ${project.name}. ${text.accessibility.externalLink}`}>
                      GitHub <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
