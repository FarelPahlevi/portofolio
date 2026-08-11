import Blueprint from "./Blueprint.jsx";
import SectionTitle from "./SectionTitle.jsx";
import { EXPERIENCE } from "../data/portfolioData.js";

export default function Experience() {
  return (
    <section id="experience" className="section section-tight">
      <div className="container">
        <SectionTitle number="05" label="Track record" title="Experience" />
        <div className="experience-grid">
          <ol className="timeline">
            {EXPERIENCE.map((job) => (
              <li key={job.role}>
                <i aria-hidden="true" />
                <span className="period">{job.period}</span>
                <h3>{job.role}</h3>
                <div className="muted">{job.org}</div>
                <p>{job.description}</p>
              </li>
            ))}
          </ol>
          <Blueprint className="other-experience">
            <div className="mini-label bordered">
              Other professional experience
            </div>
            <article>
              <div className="split-line">
                <h4>Swimming Coach</h4>
                <span>2025 - Present</span>
              </div>
              <div className="muted">Tirta Kamandanu</div>
              <p>
                Train participants in swimming techniques based on their skill
                levels while focusing on technique, endurance, confidence, and
                structured training.
              </p>
              <div className="tag-row">
                <span className="tag neutral">Communication</span>
                <span className="tag neutral">Mentoring</span>
                <span className="tag neutral">Responsibility</span>
                <span className="tag neutral">Interpersonal Skills</span>
              </div>
            </article>
            <article className="with-rule">
              <div className="split-line">
                <h4>Swimming Pool Employee</h4>
                <span>2020 - 2021</span>
              </div>
              <div className="muted">Tirta Kamandanu, Klaten</div>
              <p>
                Supported customer service and ticketing operations, helped
                maintain the swimming pool environment, assisted with event
                security, supervised swimmers, and provided emergency assistance
                when required.
              </p>
            </article>
          </Blueprint>
        </div>
      </div>
    </section>
  );
}
