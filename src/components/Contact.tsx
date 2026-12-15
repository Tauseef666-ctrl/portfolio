import { contact, site } from "../data/profile";
import { ArrowUpRight, Github } from "./Icons";

export function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact__head">
          <p className="eyebrow">Contact</p>
          <h2>{contact.heading}</h2>
        </div>

        <div className="contact__grid">
          <div className="contact__main">
            <p className="contact__note">{contact.note}</p>
            <a className="contact__email" href={`mailto:${site.email}`}>
              {site.email}
              <ArrowUpRight />
            </a>
            <p className="contact__reply">{contact.replyNote}</p>
          </div>

          <aside className="contact__aside">
            <p className="eyebrow">What I can help with</p>
            <ul>
              {contact.focus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a className="text-link" href={site.github} target="_blank" rel="noreferrer">
              GitHub
              <Github />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
