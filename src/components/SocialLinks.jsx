import Icon from "./Icon.jsx";
import { SOCIALS } from "../data/portfolioData.js";

const socialLinks = [
  {
    name: "linkedin",
    label: "LinkedIn",
    href: SOCIALS.linkedin,
    external: true,
  },
  {
    name: "instagram",
    label: "Instagram",
    href: SOCIALS.instagram,
    external: true,
  },
  {
    name: "mail",
    label: "Email",
    href: SOCIALS.email,
  },
];

export default function SocialLinks({ iconSize = 16 }) {
  return (
    <div className="socials">
      {socialLinks.map(({ name, label, href, external }) => (
        <a
          className="icon-btn"
          href={href}
          key={label}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          aria-label={label}
        >
          <Icon name={name} size={iconSize} />
        </a>
      ))}
    </div>
  );
}
