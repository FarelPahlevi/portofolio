import Blueprint from "./Blueprint.jsx";
import SectionTitle from "./SectionTitle.jsx";
import { LANGUAGES } from "../data/portfolioData.js";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionTitle number="01" label="About" title="About Me" />
        <div className="about-grid">
          <div className="copy-block">
            <p className="lead">
              I am an Information Systems graduate from Telkom University with a
              strong interest in System Analysis, Information Systems
              Development, and UI/UX Design.
            </p>
            <p>
              My experience includes analyzing business processes, identifying
              system requirements, creating BPMN diagrams, use cases,
              flowcharts, system documentation, wireframes, and interactive
              prototypes.
            </p>
            <p>
              I enjoy understanding how users and organizations work,
              identifying their problems, and translating those needs into
              structured system solutions. Through academic projects,
              internships, and organizational activities, I have also developed
              communication, teamwork, adaptability, and project coordination
              skills.
            </p>
            <p>
              My current career goal is to grow as an entry-level System Analyst while
              continuing to develop my knowledge in UI/UX Design and information
              systems development.
            </p>
          </div>
          <Blueprint className="quick-info">
            <div className="mini-label">Quick information</div>
            <dl>
              <div>
                <dt>Location</dt>
                <dd>Klaten, Indonesia</dd>
              </div>
              <div>
                <dt>Education</dt>
                <dd>Bachelor of Information Systems</dd>
              </div>
              <div>
                <dt>University</dt>
                <dd>Telkom University</dd>
              </div>
              <div>
                <dt>Career focus</dt>
                <dd>Entry-level System Analyst</dd>
              </div>
              <div>
                <dt>Languages</dt>
                <dd className="tag-row">
                  {LANGUAGES.map((language) => (
                    <span className="tag neutral" key={language.name}>
                      {language.name} - {language.level}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt>Additional interests</dt>
                <dd className="tag-row">
                  <span className="tag filled">UI/UX Design</span>
                  <span className="tag filled">
                    Information Systems Development
                  </span>
                  <span className="tag neutral">Web Development</span>
                </dd>
              </div>
            </dl>
          </Blueprint>
        </div>
      </div>
    </section>
  );
}
