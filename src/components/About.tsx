import type { CSSProperties } from "react";
import { education, site } from "../data/profile";
import { externalLinkProps } from "../lib/links";
import { github } from "../lib/github";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "./Icons";
import { SectionHead } from "./SectionHead";

const lead =
  "I'm Tauseef Khan. I live in Bahraich, Uttar Pradesh, and I'm studying for a Diploma in Computer Science & Engineering through BTEUP — third semester, lateral entry.";

export function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <SectionHead
          title="The person behind the index."
          lede="A short version, because the work should do most of the talking."
          meta="About"
        />

        <div className="about__grid">
          <div className="about__copy">
            <p className="about__lead" data-reveal-words>
              {lead.split(" ").map((word, index) => (
                <span key={`${word}-${index}`}>
                  <span style={{ "--i": index } as CSSProperties}>{word}</span>{" "}
                </span>
              ))}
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

            <div className="about__links">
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

          <aside className="about__side">
            <section className="about__facts" data-reveal>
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
            </section>

            <section className="about__colophon" data-reveal>
              <p className="about__colophon-label">Colophon</p>
              <p>
                React 19, TypeScript, and hand-written CSS. Fonts are self-hosted. No template,
                no analytics, no tracking scripts. The GitHub numbers are a daily snapshot from a
                read-only Action.
              </p>
              <a
                href="https://github.com/Tauseef666-ctrl/portfolio"
                {...externalLinkProps("https://github.com/Tauseef666-ctrl/portfolio")}
              >
                Read the source <ArrowUpRight />
              </a>
            </section>
          </aside>
        </div>
      </div>
    </section>
  );
}
