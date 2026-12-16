import { contact, site } from "../data/profile";
import { externalLinkProps } from "../lib/links";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "./Icons";

export function Contact() {
  return (
    <section id="contact" className="section contact-v2">
      <div className="container">
        <div className="contact-v2__head">
          <p className="eyebrow">Contact · open for freelance</p>
          <h2>{contact.heading}</h2>
        </div>

        <div className="contact-v2__grid">
          <div className="contact-v2__main">
            <p className="contact-v2__note">{contact.note}</p>
            <a className="contact-v2__email" href={`mailto:${site.email}`}>
              {site.email}
              <ArrowUpRight />
            </a>
            <p className="contact-v2__reply">{contact.replyNote}</p>

            <div className="contact-v2__links">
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

          <aside className="contact-v2__aside">
            <p className="eyebrow">What I can help with</p>
            <ul>
              {contact.focus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="contact-v2__where">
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
