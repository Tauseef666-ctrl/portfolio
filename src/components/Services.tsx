import type { CSSProperties } from "react";
import { contact, services, site } from "../data/profile";
import { ArrowUpRight, Mail } from "./Icons";
import { SectionHead } from "./SectionHead";

export function Services() {
  return (
    <section id="services" className="section services panel--coral">
      <div className="container">
        <SectionHead
          title="Small builds, properly finished."
          lede="Freelance work for people who need a site or an app built by one person who will still answer the email after launch."
          meta="Services · how it works"
        />

        <div className="services__grid">
          <div className="services__intro" data-reveal>
            <p className="services__lede">
              I take on a small number of projects at a time. Most are business sites,
              portfolios, educational tools, and focused web apps. If your project needs
              a team of ten, I will say so.
            </p>

            <ul className="services__list">
              {contact.focus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <a className="btn btn--ink btn--lg" href={`mailto:${site.email}`}>
              Start with an email
              <Mail />
            </a>
            <p className="services__fine">
              No price list on this page. Scope changes the number, so the quote comes after
              the brief — not before it.{" "}
              <a href="#contact">
                More about working together <ArrowUpRight />
              </a>
            </p>
          </div>

          <ol className="process">
            {services.map((service, index) => (
              <li
                className="process__step"
                key={service.step}
                data-reveal
                style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
              >
                <span className="process__number" aria-hidden="true">
                  {service.step}
                </span>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.body}</p>
                  <p className="process__out">
                    <span className="mono">You get</span> {service.output}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
