import { useEffect, useRef, useState } from "react";
import Blueprint from "./Blueprint.jsx";
import Icon from "./Icon.jsx";
import { PROJECTS } from "../data/portfolioData.js";

const CASE_STUDY_PLACEHOLDER = "Case study details will be added soon.";
function getCategoryClass(value) {
  const categoryMap = {
    "System Analysis": "category-system",
    "UI/UX Design": "category-uiux",
    "Web WordPress": "category-web",
  };

  return categoryMap[value] || "";
}

function DetailTitle({ children }) {
  return <h2 className="detail-title">{children}</h2>;
}

function EvidenceLinks({ links = [], onOpenScreenshot }) {
  if (!links.length) {
    return null;
  }

  const getActionText = (type) => {
    if (type === "Figma") return "Open Figma file";
    if (type === "Screenshot") return "View fullscreen";
    return "Open document";
  };

  const renderContent = (link) => (
    <>
      <span>{link.type}</span>
      <strong>{link.label}</strong>
      {link.note && <small>{link.note}</small>}
      <em>
        {getActionText(link.type)}
        <Icon name="arrow" size={15} />
      </em>
    </>
  );

  return (
    <section className="detail-section">
      <DetailTitle>Project evidence</DetailTitle>
      <div className="evidence-links">
        {links.map((link) =>
          link.type === "Screenshot" ? (
            <button
              className="evidence-link"
              key={link.label}
              type="button"
              onClick={() => onOpenScreenshot(link)}
            >
              {renderContent(link)}
            </button>
          ) : (
            <a
              className="evidence-link"
              href={link.href}
              key={link.label}
              target="_blank"
              rel="noopener noreferrer"
            >
              {renderContent(link)}
            </a>
          ),
        )}
      </div>
    </section>
  );
}

function ScreenshotViewer({ screenshot, onClose, closeButtonRef }) {
  return (
    <div className="screenshot-viewer" role="dialog" aria-modal="true" aria-labelledby="screenshot-viewer-title">
      <div className="screenshot-toolbar">
        <div>
          <span>Screenshot</span>
          <strong id="screenshot-viewer-title">{screenshot.label}</strong>
        </div>
        <button className="btn btn-secondary" type="button" onClick={onClose} ref={closeButtonRef}>
          <Icon name="close" size={15} />
          Close
        </button>
      </div>
      <div className="screenshot-browser" aria-label={`${screenshot.label} full page screenshot`}>
        <div className="browser-bar" aria-hidden="true">
          <span />
          <span />
          <span />
          <em>{screenshot.label}</em>
        </div>
        <div className="screenshot-page">
          <img src={screenshot.href} alt={`${screenshot.label} full page screenshot`} />
        </div>
      </div>
    </div>
  );
}

export default function ProjectDetail({ index, onClose, onNext }) {
  const project = PROJECTS[index];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];
  const [selectedScreenshot, setSelectedScreenshot] = useState(null);
  const closeButtonRef = useRef(null);
  const screenshotCloseButtonRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const previousActiveElement = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const getFocusableElements = () =>
      Array.from(
        (selectedScreenshot ? dialogRef.current?.querySelector(".screenshot-viewer") : dialogRef.current)?.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) || [],
      );

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        if (selectedScreenshot) {
          setSelectedScreenshot(null);
          return;
        }

        onClose();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const focusableElements = getFocusableElements();
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!firstElement || !lastElement) {
        event.preventDefault();
        return;
      }

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    if (selectedScreenshot) {
      screenshotCloseButtonRef.current?.focus();
    } else {
      closeButtonRef.current?.focus();
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousActiveElement?.focus?.();
    };
  }, [onClose, selectedScreenshot]);

  return (
    <div
      className="detail-overlay"
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <div className="detail-header">
        <div>
          <button
            className="btn btn-secondary"
            type="button"
            onClick={onClose}
            ref={closeButtonRef}
          >
            <Icon name="back" size={15} />
            Back to projects
          </button>
          <span>/projects/{project.slug}</span>
        </div>
      </div>
      <article className="detail-article">
        <div className="section-kicker">
          {project.kicker} / {project.period}
        </div>
        <h1 id="case-study-title">{project.title}</h1>
        <div className="tag-row detail-tags">
          {project.tags.map((tag) => (
            <span className={`tag outline ${getCategoryClass(tag)}`.trim()} key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <Blueprint className="detail-cover">
          <span>{project.figure}</span>
          <strong>{project.title}</strong>
          <small>{project.role}</small>
        </Blueprint>
        <div className="detail-two">
          <section>
            <DetailTitle>Project overview</DetailTitle>
            <p>{project.description}</p>
          </section>
          <section>
            <DetailTitle>My role</DetailTitle>
            <h3>{project.role}</h3>
            <p className="muted">{project.org}</p>
          </section>
        </div>
        <section className="detail-section">
          <DetailTitle>Problem / background</DetailTitle>
          <p>{project.background || CASE_STUDY_PLACEHOLDER}</p>
        </section>
        <section className="detail-section">
          <DetailTitle>Responsibilities</DetailTitle>
          <ul className="responsibilities">
            {project.responsibilities.map((text, itemIndex) => (
              <li key={text}>
                <span>{String(itemIndex + 1).padStart(2, "0")}</span>
                {text}
              </li>
            ))}
          </ul>
        </section>
        <EvidenceLinks links={project.evidence} onOpenScreenshot={setSelectedScreenshot} />
        <div className="detail-four">
          <section>
            <DetailTitle>Process</DetailTitle>
            <p>{project.process || CASE_STUDY_PLACEHOLDER}</p>
          </section>
          <section>
            <DetailTitle>Tools / methods</DetailTitle>
            <p>{project.tools || CASE_STUDY_PLACEHOLDER}</p>
          </section>
          <section>
            <DetailTitle>Result</DetailTitle>
            <p>{project.result || CASE_STUDY_PLACEHOLDER}</p>
          </section>
          <section>
            <DetailTitle>Key learnings</DetailTitle>
            <p>{project.learnings || CASE_STUDY_PLACEHOLDER}</p>
          </section>
        </div>
        <div className="next-project">
          <span>Next project</span>
          <button className="btn btn-primary" type="button" onClick={onNext}>
            {nextProject.title}
            <Icon name="arrow" size={15} />
          </button>
        </div>
      </article>
      {selectedScreenshot && (
        <ScreenshotViewer
          screenshot={selectedScreenshot}
          onClose={() => setSelectedScreenshot(null)}
          closeButtonRef={screenshotCloseButtonRef}
        />
      )}
    </div>
  );
}
