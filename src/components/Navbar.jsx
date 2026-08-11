import { useState } from "react";
import Icon from "./Icon.jsx";

const navLinks = [
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["certifications", "Certifications"],
  ["contact", "Contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a href="#top" className="brand" onClick={close}>
          Farel Pahlevi
        </a>
        <nav
          className={`nav-links ${open ? "is-open" : ""}`}
          aria-label="Primary"
        >
          {navLinks.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={close}>
              {label}
            </a>
          ))}
        </nav>
        <button
          className="menu-btn"
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          <Icon name={open ? "close" : "menu"} size={20} />
        </button>
      </div>
    </header>
  );
}
