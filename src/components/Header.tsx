import { site } from "../data/profile";
import { Mail } from "./Icons";

const nav = [
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Build log", href: "#build-log" },
  { label: "Credentials", href: "#credentials" },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="container header__inner">
        <a className="brand" href="#top" aria-label={`${site.name} — back to top`}>
          <span className="brand__name">{site.name}</span>
          <span className="brand__sub">Portfolio · 2026</span>
        </a>

        <nav className="header__nav" aria-label="Primary">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="header__cta" href={`mailto:${site.email}`}>
          <Mail />
          Email me
        </a>

        <details className="mobile-menu">
          <summary>Menu</summary>
          <nav
            aria-label="Mobile"
            onClick={(event) => {
              event.currentTarget.closest("details")?.removeAttribute("open");
            }}
          >
            {nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            <a href={`mailto:${site.email}`}>Email me</a>
          </nav>
        </details>
      </div>
    </header>
  );
}
