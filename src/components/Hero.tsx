import { site } from "../data/profile";
import { ArrowDown, ArrowUpRight, Mail } from "./Icons";

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero__masthead">
          <p className="hero__name">{site.name}</p>
          <p>{site.role}</p>
          <p className="hero__edition">Portfolio · 2026</p>
        </div>

        <h1 className="hero__title" id="hero-title">
          <span className="hero__line">
            <span>I build web, Android,</span>
          </span>
          <span className="hero__line">
            <span>and desktop products.</span>
          </span>
          <span className="hero__line hero__line--accent">
            <span>Then I test them</span>
          </span>
          <span className="hero__line hero__line--accent">
            <span>until they hold up.</span>
          </span>
        </h1>

        <div className="hero__lower">
          <div className="hero__intro">
            <p>{site.intro}</p>
            <div className="hero__actions">
              <a className="button" href="#work">
                View selected work
                <ArrowDown />
              </a>
              <a className="text-link" href={`mailto:${site.email}`}>
                {site.email}
                <Mail />
              </a>
            </div>
          </div>

          <aside className="hero__current" aria-label="Recent work">
            <p className="eyebrow">Recent work</p>
            <ol>
              {site.current.map((item) => (
                <li key={item.name}>
                  <a href={item.href}>
                    <span>{item.name}</span>
                    <small>{item.note}</small>
                    <ArrowUpRight />
                  </a>
                </li>
              ))}
            </ol>
          </aside>
        </div>

        <dl className="hero__stats">
          {site.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
