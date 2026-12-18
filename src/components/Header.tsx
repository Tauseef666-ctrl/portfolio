import { useEffect, useRef } from "react";
import { site } from "../data/profile";
import { Mail } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

const nav = [
  { label: "Work", href: "#work" },
  { label: "Archive", href: "#archive" },
  { label: "Services", href: "#services" },
  { label: "Build log", href: "#build-log" },
  { label: "About", href: "#about" },
];

export function Header() {
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const close = () => {
      if (menu.current?.open) menu.current.open = false;
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !menu.current?.open) return;
      close();
      menu.current.querySelector("summary")?.focus();
    };
    const onPointer = (event: Event) => {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) close();
    };
    const onNavigate = (event: Event) => {
      if (event.target instanceof Element && menu.current?.contains(event.target)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("click", onPointer);
    window.addEventListener("hashchange", onNavigate);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("click", onPointer);
      window.removeEventListener("hashchange", onNavigate);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="container header__inner">
        <a className="brand" href="#top">
          <span className="brand__mark" aria-hidden="true">
            TK
          </span>
          <span className="brand__text">
            <span className="brand__name">{site.name}</span>
            <span className="brand__sub">Web · Android · Desktop</span>
          </span>
          <span className="sr-only"> — back to top</span>
        </a>

        <nav className="header__nav" aria-label="Primary">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <ThemeToggle />
          <a className="header__cta" href={`mailto:${site.email}`}>
            <Mail />
            Hire me
          </a>
        </div>

        <details className="mobile-menu" ref={menu}>
          <summary>
            Menu
            <span className="mobile-menu__bars" aria-hidden="true">
              <i />
              <i />
            </span>
          </summary>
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
            <a className="mobile-menu__cta" href={`mailto:${site.email}`}>
              Hire me — {site.email}
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
