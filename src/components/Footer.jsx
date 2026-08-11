import SocialLinks from "./SocialLinks.jsx";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong>Farel Pahlevi Azhar</strong>
          <span>System Analyst & UI/UX Designer</span>
        </div>
        <SocialLinks />
        <div className="copyright">
          <span>Designed & Built with React.js</span>
          <span>&copy; 2026 Farel Pahlevi Azhar. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
