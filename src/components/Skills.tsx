import type { CSSProperties } from "react";
import { capabilities, languages, toolkit } from "../data/profile";
import { externalLinkProps } from "../lib/links";
import { ArrowUpRight } from "./Icons";
import { SectionHead } from "./SectionHead";

const marquee = [
  "TypeScript",
  "Kotlin",
  "Java",
  "Python",
  "JavaScript",
  "HTML & CSS",
  "React",
  "Compose",
  "Three.js",
];

export function Skills() {
  return (
    <section id="skills" className="section skills panel--ink">
      <div className="container">
        <SectionHead
          title="Evidence, not percentages."
          lede="Five things I do, each linked to something I shipped. The toolkit underneath is what I actually reach for."
          meta="Capabilities & tools"
        />

        <div className="capabilities">
          {capabilities.map((capability, index) => (
            <article
              className="capability"
              key={capability.id}
              data-reveal
              style={{ "--reveal-delay": `${index * 50}ms` } as CSSProperties}
            >
              <span className="capability__index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{capability.title}</h3>
              <div className="capability__body">
                <p>{capability.body}</p>
                <div className="capability__proof">
                  {capability.proof.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      {...externalLinkProps(link.href)}
                    >
                      {link.label}
                      <ArrowUpRight />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="skills-marquee" aria-hidden="true" data-marquee>
          <div className="skills-marquee__track">
            {[0, 1].map((copy) => (
              <span key={copy}>
                {marquee.map((item) => (
                  <em key={`${copy}-${item}`}>{item}</em>
                ))}
              </span>
            ))}
          </div>
        </div>

        <div className="skills-toolkit">
          <section className="skills-toolkit__block" data-reveal>
            <h3>Languages</h3>
            <dl className="language-list">
              {languages.map((language) => (
                <div className="language-item" key={language.name}>
                  <dt>{language.name}</dt>
                  <dd>
                    <p>{language.note}</p>
                    <div className="language-item__links">
                      {language.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          {...externalLinkProps(link.href)}
                        >
                          {link.label}
                          <ArrowUpRight />
                        </a>
                      ))}
                    </div>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="skills-toolkit__groups" data-reveal>
            {toolkit.map((group) => (
              <section key={group.group}>
                <h3>{group.group}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
