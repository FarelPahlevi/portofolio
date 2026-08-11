import Icon from "./Icon.jsx";
import SocialLinks from "./SocialLinks.jsx";
import { CV_PATH } from "../data/portfolioData.js";
import profileImage from "../assets/profile/farel-profile.png";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div>
          <h1 id="hero-title">
            Designing clear systems for real workflows.
          </h1>

          <p className="hero-copy">
            Information Systems graduate focused on System Analysis,
            Information Systems Development, and UI/UX Design. Skilled in
            requirements analysis, BPMN, use cases, flowcharts, documentation,
            wireframing, and prototyping, with a goal to grow as an entry-level
            System Analyst.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              View My Projects
              <Icon name="arrow" size={15} />
            </a>

            <a
              className="btn btn-secondary"
              href={CV_PATH}
              download
            >
              <Icon name="download" size={15} />
              Download CV
            </a>
          </div>

          <div className="hero-proof">
            <div>
              <strong>System Analyst</strong>
              <span>process, requirements, documentation</span>
            </div>
            <div>
              <strong>UI/UX Designer</strong>
              <span>research, wireframes, prototypes</span>
            </div>
          </div>

          <div className="hero-meta">
            <SocialLinks iconSize={17} />

            <span className="location">
              <Icon name="pin" size={15} />
              Based in Klaten, Indonesia
            </span>
          </div>
        </div>

        <div className="hero-visual">
          <figure className="portrait-card">
            <div className="profile-frame">
              <img
                src={profileImage}
                alt="Farel Pahlevi Azhar"
                className="profile-image"
              />
            </div>
            <figcaption>
              <span>
                <small>Portfolio owner</small>
                Farel Pahlevi Azhar
              </span>
              <strong>Information Systems</strong>
            </figcaption>
          </figure>

          <div className="quick-grid">
            <div>
              <span>Focus</span>
              <strong>System Analyst</strong>
            </div>

            <div>
              <span>Degree</span>
              <strong>Information Systems</strong>
            </div>

            <div>
              <span>University</span>
              <strong>Telkom University</strong>
            </div>

            <div>
              <span>Status</span>
              <strong>Open to opportunities</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
