import type { CSSProperties } from "react";
import { contact, site } from "../data/profile";
import { externalLinkProps } from "../lib/links";
import { ArrowUpRight, Asterisk, Github, Linkedin, Mail, MapPin } from "./Icons";

export function Contact() {
  return (
    <section id="contact" className="section contact panel--ink">
      <Asterisk className="contact__star" aria-hidden="true" />
      <div className="container">
        <div className="contact__top" data-reveal>
          <h2 className="contact__title">{contact.heading}</h2>
          <a className="contact__email" href={`mailto:${site.email}`}>
            {site.email}
            <ArrowUpRight />
          </a>
        </div>

        <div
          className="contact__grid"
          data-reveal
          style={{ "--reveal-delay": "110ms" } as CSSProperties}
        >
          <div className="contact__main">
            <p className="contact__note">{contact.note}</p>
            <p className="contact__reply">{contact.replyNote}</p>

            <div className="contact__links">
              <a href={site.github} {...externalLinkProps(site.github)}>
                <Github /> GitHub
              </a>
              <a href={site.linkedin} {...externalLinkProps(site.linkedin)}>
                <Linkedin /> LinkedIn
              </a>
              <a href={`mailto:${site.email}`}>
                <Mail /> Email
              </a>
            </div>
          </div>

          <aside className="contact__aside">
            <h3>What I can help with</h3>
            <ul>
              {contact.focus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="contact__where">
              <p>
                <MapPin /> {site.location}
              </p>
              <p>Working remotely · replies by email</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
