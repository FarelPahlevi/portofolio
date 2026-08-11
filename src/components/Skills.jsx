import Blueprint from "./Blueprint.jsx";
import SectionTitle from "./SectionTitle.jsx";
import { SKILLS } from "../data/portfolioData.js";

export default function Skills() {
  return (
    <section id="skills" className="section section-tight">
      <div className="container">
        <SectionTitle number="03" label="Capability" title="Core Skills" />
        <div className="skills-grid">
          {SKILLS.map((group) => (
            <Blueprint className="skill-card" key={group.title}>
              <div className="skill-head">
                <span>{group.index}</span>
                <h3>{group.title}</h3>
              </div>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>
                    <i aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </Blueprint>
          ))}
        </div>
      </div>
    </section>
  );
}
