import { site } from "../data/profile";
import { github } from "../lib/github";
import { externalLinkProps } from "../lib/links";
import { ArrowUpRight, Github, Linkedin } from "./Icons";

const nav = [
  { label: "Work", href: "#work" },
  { label: "Archive", href: "#archive" },
  { label: "Services", href: "#services" },
  { label: "Build log", href: "#build-log" },
  { label: "Credentials", href: "#credentials" },
  { label: "About", href: "#about" },
];

export function Footer() {
  const updated = new Intl.DateTimeFormat("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(github.generatedAt));

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__identity">
            <p className="footer__name">{site.name}</p>
            <p>{site.role} · {site.location}</p>
            <p className="footer__avail">{site.availability}</p>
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
            <a href={site.github} {...externalLinkProps(site.github)}>
              <Github /> GitHub
            </a>
            <a href={site.linkedin} {...externalLinkProps(site.linkedin)}>
              <Linkedin /> LinkedIn
            </a>
            <a href="https://github.com/Tauseef666-ctrl/portfolio" {...externalLinkProps("https://github.com/Tauseef666-ctrl/portfolio")}>
              Source <ArrowUpRight />
            </a>
            <p>Updated {updated}</p>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2026 {site.name}. Built with React and hand-written CSS.</p>
          <p className="footer__note">No template. No analytics. No invented metrics.</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
