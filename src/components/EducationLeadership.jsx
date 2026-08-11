import { useState } from "react";
import Blueprint from "./Blueprint.jsx";
import SectionTitle from "./SectionTitle.jsx";
import { ORGANIZATIONS } from "../data/portfolioData.js";

export default function EducationLeadership() {
  const [all, setAll] = useState(false);
  const shown = all ? ORGANIZATIONS : ORGANIZATIONS.slice(0, 2);
  return (
    <section id="education" className="section section-tight">
      <div className="container dual-grid">
        <div>
          <SectionTitle number="06" label="Education" title="Education" />
          <Blueprint className="education-card">
            <span className="period">September 2022 - July 2026</span>
            <h3>Bachelor of Information Systems</h3>
            <div className="muted">Telkom University</div>
            <p>
              Developed knowledge and practical experience in information
              systems analysis, business process modeling, information systems
              development, UI/UX design, and technology-based problem solving.
            </p>
          </Blueprint>
        </div>
        <div>
          <SectionTitle
            number="07"
            label="Leadership"
            title="Leadership & Organizations"
          />
          <ul className="org-list">
            {shown.map((org) => (
              <li key={org.role}>
                <div className="split-line">
                  <h3>{org.role}</h3>
                  <span>{org.period}</span>
                </div>
                <div className="muted">{org.org}</div>
                <p>{org.description}</p>
              </li>
            ))}
          </ul>
          <button
            className="btn btn-ghost"
            type="button"
            onClick={() => setAll((v) => !v)}
          >
            {all ? "Show fewer" : `Show all ${ORGANIZATIONS.length} roles`}
          </button>
        </div>
      </div>
    </section>
  );
}
