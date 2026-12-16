import { education, site } from "../data/profile";
import { externalLinkProps } from "../lib/links";
import { github } from "../lib/github";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "./Icons";
import { SectionHead } from "./SectionHead";

export function About() {
  return (
    <section id="about" className="section about-v2">
      <div className="container">
        <SectionHead
          title="The person behind the index."
          lede="A short version, because the work should do most of the talking."
          meta="About"
        />

        <div className="about-v2__grid">
          <div className="about-v2__copy">
            <p className="about-v2__drop">
              I'm Tauseef Khan. I live in Bahraich, Uttar Pradesh, and I'm studying for a
              Diploma in Computer Science & Engineering through BTEUP — third semester,
              lateral entry.
            </p>
            <p>
              Most of what I know about software came from building small things in public and
              fixing what broke. I started publishing repositories in July 2026. Since then the
              work has moved between React front ends, Kotlin apps, offline-first data, and the
              unglamorous release checks that decide whether any of it holds up.
            </p>
            <p>
              NP Desktop is a maintained fork of NewPipe and PipePipe; the upstream credit belongs
              to those teams. Everything else on this page is mine: the copy, the interfaces, the
              data work, and the testing.
            </p>
            <p>
              I care about the last ten percent — keyboard paths, small screens, slow connections,
              metadata, and a deploy that still works when the repository goes quiet.
            </p>

            <div className="about-v2__links">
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

          <aside className="about-v2__facts">
            <h3>At a glance</h3>
            <dl>
              <div>
                <dt>Based</dt>
                <dd>
                  <MapPin /> {site.location}
                </dd>
              </div>
              <div>
                <dt>Studying</dt>
                <dd>
                  {education.credential}, {education.board} · {education.semester} ·{" "}
                  {education.entry}
                </dd>
              </div>
              <div>
                <dt>Publishing since</dt>
                <dd>
                  {new Intl.DateTimeFormat("en-GB", {
                    month: "long",
                    year: "numeric",
                    timeZone: "UTC",
                  }).format(new Date(github.user.createdAt))}
                </dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd>{site.availability}</dd>
              </div>
              <div>
                <dt>Résumé</dt>
                <dd>Not published yet.</dd>
              </div>
            </dl>

            <div className="about-v2__colophon">
              <p className="mono">Colophon</p>
              <p>
                React 19, TypeScript, and hand-written CSS. Fonts are self-hosted. No template,
                no analytics, no tracking scripts. The GitHub numbers are a daily snapshot from a
                read-only Action.
              </p>
              <a href="https://github.com/Tauseef666-ctrl/portfolio" {...externalLinkProps("https://github.com/Tauseef666-ctrl/portfolio")}>
                Read the source <ArrowUpRight />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
