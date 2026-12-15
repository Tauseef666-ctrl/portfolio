import { site } from "../data/profile";
import { ArrowUpRight } from "./Icons";

const nav = [
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Build log", href: "#build-log" },
  { label: "Credentials", href: "#credentials" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__identity">
            <p className="footer__name">{site.name}</p>
            <p>{site.role}</p>
          </div>

          <nav className="footer__nav" aria-label="Footer">
            {nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            <a href="#contact">Contact</a>
          </nav>

          <div className="footer__meta">
            <a href="https://github.com/Tauseef666-ctrl/portfolio" target="_blank" rel="noreferrer">
              Source on GitHub
              <ArrowUpRight />
            </a>
            <p>Updated December 2026</p>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2026 {site.name}. Built with React and hand-written CSS.</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
