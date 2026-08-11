import Blueprint from "./Blueprint.jsx";
import SectionTitle from "./SectionTitle.jsx";
import {
  ADDITIONAL_LEARNING,
  CERTIFICATIONS,
  FEATURED_CERTIFICATION,
} from "../data/portfolioData.js";

function CertificatePreview({ certificate, featured = false }) {
  if (certificate.image) {
    return (
      <img
        className={`cert-image ${featured ? "is-featured" : ""}`}
        src={certificate.image}
        alt={`${certificate.title} certificate`}
      />
    );
  }

  return (
    <div className={`cert-preview ${featured ? "is-featured" : ""}`}>
      <span>{certificate.issuer}</span>
      <strong>{certificate.title}</strong>
      <small>{certificate.date}</small>
    </div>
  );
}

function SkillTags({ skills }) {
  return (
    <div className="tag-row">
      {skills.map((skill) => (
        <span className="tag outline" key={skill}>
          {skill}
        </span>
      ))}
    </div>
  );
}

export default function Certifications() {
  return (
    <section id="certifications" className="section section-tight">
      <div className="container">
        <SectionTitle
          number="08"
          label="Credentials"
          title="Certifications & Training"
        />
        <Blueprint className="featured-cert">
          <CertificatePreview certificate={FEATURED_CERTIFICATION} featured />
          <div>
            <div className="mini-label">Featured certification</div>
            <h3>{FEATURED_CERTIFICATION.title}</h3>
            <div>
              {FEATURED_CERTIFICATION.issuer} / {FEATURED_CERTIFICATION.date}
            </div>
            <SkillTags skills={FEATURED_CERTIFICATION.skills} />
            {FEATURED_CERTIFICATION.file && (
              <a
                className="btn btn-secondary cert-link"
                href={FEATURED_CERTIFICATION.file}
                target="_blank"
                rel="noopener noreferrer"
              >
                View certificate
              </a>
            )}
          </div>
          <p>{FEATURED_CERTIFICATION.summary}</p>
        </Blueprint>
        <div className="cert-grid">
          {CERTIFICATIONS.map((certificate) => (
            <article className="cert-card" key={certificate.title}>
              <CertificatePreview certificate={certificate} />
              <div className="cert-content">
                <span className="period">{certificate.date}</span>
                <h3>{certificate.title}</h3>
                <div className="muted">{certificate.issuer}</div>
                <p>{certificate.summary}</p>
                <SkillTags skills={certificate.skills} />
                {certificate.file && (
                  <a
                    className="btn btn-secondary cert-link"
                    href={certificate.file}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View certificate
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
        <div className="learning">
          <strong>Additional learning</strong>
          {ADDITIONAL_LEARNING.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
