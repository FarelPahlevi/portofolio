import Blueprint from "./Blueprint.jsx";
import Icon from "./Icon.jsx";
import { SOCIALS } from "../data/portfolioData.js";

const contactLinks = [
  {
    icon: "mail",
    label: "Email",
    value: "farelpahleviazhar@gmail.com",
    href: SOCIALS.email,
  },
  {
    icon: "linkedin",
    label: "LinkedIn",
    value: "farel-pahlevi",
    href: SOCIALS.linkedin,
    external: true,
  },
  {
    icon: "instagram",
    label: "Instagram",
    value: "@farelpahlevii",
    href: SOCIALS.instagram,
    external: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section section-tight contact-section">
      <div className="container">
        <Blueprint className="contact-card">
          <div>
            <span className="section-kicker">09 / Contact</span>
            <h2>Let's Connect</h2>
            <p>
              I'm currently open to opportunities where I can contribute and
              grow as an entry-level System Analyst with strengths in System
              Analysis, Information Systems Development, and UI/UX Design.
            </p>
            <p>
              If you would like to discuss an opportunity, project, or
              collaboration, feel free to contact me.
            </p>
          </div>
          <div className="contact-links">
            {contactLinks.map(({ icon, label, value, href, external }) => (
              <a
                href={href}
                key={label}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
              >
                <Icon name={icon} size={20} />
                <span>
                  <small>{label}</small>
                  <strong>{value}</strong>
                </span>
              </a>
            ))}
            <div className="location">
              <Icon name="pin" size={15} />
              Klaten, Indonesia
            </div>
          </div>
        </Blueprint>
      </div>
    </section>
  );
}
