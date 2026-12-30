import type { Messages } from "@/i18n/messages";

export function CommunitySection({ text }: Readonly<{ text: Messages }>) {
  return (
    <section id="community" className="content-section page-container" aria-labelledby="community-title">
      <div className="about-layout">
        <div className="section-heading">
          <h2 id="community-title" tabIndex={-1}>{text.community.title}</h2>
          <p className="community-role">{text.community.role}</p>
        </div>
        <div className="about-copy">
          <p>{text.community.description}</p>
          <p>{text.community.vision}</p>
        </div>
      </div>
    </section>
  );
}
