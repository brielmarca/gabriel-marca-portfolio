import type { Messages } from "@/i18n/messages";

const principleKeys = ["learn", "build", "communicate", "grow"] as const;

export function CommunitySection({ text }: Readonly<{ text: Messages }>) {
  return (
    <section id="community" className="content-section page-container" aria-labelledby="community-title">
      <div className="section-heading">
        <h2 id="community-title" tabIndex={-1}>{text.community.title}</h2>
      </div>
      <article className="community-panel">
        <div className="community-introduction">
          <p className="community-role">
            <span>{text.community.role}</span>
            <span aria-hidden="true">·</span>
            <span>{text.community.type}</span>
          </p>
          <p className="community-description">{text.community.description}</p>
          <div className="community-vision">
            <p>{text.community.visionLabel}</p>
            <p>{text.community.vision}</p>
          </div>
        </div>
        <ol className="community-principles">
          {principleKeys.map((key) => (
            <li key={key}>
              <div>
                <h3>{text.community.principles[key].title}</h3>
                <p>{text.community.principles[key].description}</p>
              </div>
            </li>
          ))}
        </ol>
      </article>
    </section>
  );
}

