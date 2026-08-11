import Blueprint from "./Blueprint.jsx";
import Icon from "./Icon.jsx";
import SectionTitle from "./SectionTitle.jsx";
import { PROJECT_CATEGORIES, PROJECTS } from "../data/portfolioData.js";

function getCategoryClass(value) {
  const categoryMap = {
    "System Analysis": "category-system",
    "UI/UX Design": "category-uiux",
    "Web WordPress": "category-web",
  };

  return categoryMap[value] || "";
}

function TagList({ tags }) {
  return (
    <div className="tag-row">
      {tags.map((tag) => (
        <span className={`tag outline ${getCategoryClass(tag)}`.trim()} key={tag}>
          {tag}
        </span>
      ))}
    </div>
  );
}

function ProjectKicker({ kicker, period }) {
  return (
    <div className="project-kicker">
      <span>{kicker}</span> / {period}
    </div>
  );
}

function ProjectMeta({ role, org }) {
  return (
    <div className="project-meta">
      <div>
        <span>Role</span>
        <strong>{role}</strong>
      </div>
      <div>
        <span>Organization</span>
        <strong>{org}</strong>
      </div>
    </div>
  );
}

function ProjectVisual({ project }) {
  return (
    <div className="project-visual">
      <span className="figure-label">{project.figure}</span>
      <span className={`project-category-badge ${getCategoryClass(project.category)}`.trim()}>{project.category}</span>
      <div className="visual-board" aria-hidden="true">
        <span>
          <strong>{project.visualTitle || project.title}</strong>
        </span>
        <span />
        <span />
      </div>
    </div>
  );
}
function ProjectCard({ project, index, onOpen }) {
  return (
    <Blueprint className="project-card compact">
      <ProjectVisual project={project} />
      <div className="project-content">
        <ProjectKicker kicker={project.kicker} period={project.period} />
        <h3>{project.title}</h3>
        <span className={`project-type ${getCategoryClass(project.category)}`.trim()}>{project.category}</span>
        <p>{project.description}</p>
        <ProjectMeta role={project.role} org={project.org} />
        <TagList tags={project.tags} />
        <button
          className="btn btn-secondary project-btn"
          type="button"
          onClick={() => onOpen(index)}
        >
          View Case Study <Icon name="arrow" size={15} />
        </button>
      </div>
    </Blueprint>
  );
}

export default function Projects({ onOpen }) {
  return (
    <section id="projects" className="section section-tight">
      <div className="container">
        <SectionTitle number="04" label="Work" title="Projects" />
        <p className="section-intro">
          Selected projects across system analysis, information systems
          planning, and product design. Open any card for the full case study.
        </p>
        <div className="project-category-row" aria-label="Project categories">
          {PROJECT_CATEGORIES.map((category) => (
            <div key={category.label}>
              <span>{category.label}</span>
              <strong>{category.focus}</strong>
            </div>
          ))}
        </div>
        <div className="project-grid">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              project={project}
              index={index}
              key={project.slug}
              onOpen={onOpen}
            />
          ))}
        </div>
      </div>
    </section>
  );
}