import Blueprint from "./Blueprint.jsx";
import Icon from "./Icon.jsx";
import SectionTitle from "./SectionTitle.jsx";

const items = [
  [
    "layers",
    "System Analysis",
    "I analyze business processes and user requirements to identify system needs and translate them into structured documentation and system models.",
  ],
  [
    "process",
    "Business Process Modeling",
    "I use modeling techniques such as BPMN, use cases, and flowcharts to visualize business processes and system interactions.",
  ],
  [
    "layout",
    "UI/UX Design",
    "I design wireframes and interactive prototypes based on user needs, with a focus on usability and clear user experiences.",
  ],
  [
    "tree",
    "Information Systems Planning",
    "I analyze organizational needs and develop recommendations for information systems that can support operational and strategic objectives.",
  ],
];

export default function WhatIDo() {
  return (
    <section className="section section-tight">
      <div className="container">
        <SectionTitle number="02" label="Practice" title="What I Do" />
        <div className="practice-grid">
          {items.map(([icon, title, text]) => (
            <Blueprint className="practice-card" key={title}>
              <Icon name={icon} size={26} />
              <h3>{title}</h3>
              <p>{text}</p>
            </Blueprint>
          ))}
        </div>
      </div>
    </section>
  );
}
