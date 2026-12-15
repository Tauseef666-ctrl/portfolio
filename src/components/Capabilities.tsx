import { capabilities } from "../data/profile";
import { externalLinkProps } from "../lib/links";
import { ArrowUpRight } from "./Icons";
import { SectionHead } from "./SectionHead";

export function Capabilities() {
  return (
    <section id="skills" className="section capabilities-section">
      <div className="container">
        <SectionHead
          title="What I do"
          lede="Five capabilities, each backed by shipped work rather than a percentage bar."
          meta="Capabilities"
        />

        <div className="capability-list">
          {capabilities.map((capability, index) => (
            <article className="capability" key={capability.id}>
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
                      {link.label} <ArrowUpRight />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
