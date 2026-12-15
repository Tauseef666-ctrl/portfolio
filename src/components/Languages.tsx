import { languages, toolkit } from "../data/profile";
import { externalLinkProps } from "../lib/links";
import { ArrowUpRight } from "./Icons";
import { SectionHead } from "./SectionHead";

export function Languages() {
  return (
    <section id="languages" className="section languages-section">
      <div className="container">
        <SectionHead
          title="Languages, with evidence"
          lede="No percentage bars. The projects are the evidence."
          meta="6 primary languages"
        />

        <div className="languages-grid">
          <div className="language-list">
            {languages.map((language) => (
              <article className="language-row" key={language.name}>
                <h3>{language.name}</h3>
                <div>
                  <p>{language.note}</p>
                  <div className="language-row__links">
                    {language.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        {...externalLinkProps(link.href)}
                      >
                        {link.label} <ArrowUpRight />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className="toolkit" aria-label="Tools and frameworks">
            <h3 className="toolkit__title">Also in the toolkit</h3>
            {toolkit.map((group) => (
              <div className="toolkit-group" key={group.group}>
                <h4>{group.group}</h4>
                <p>{group.items.join(" · ")}</p>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}
