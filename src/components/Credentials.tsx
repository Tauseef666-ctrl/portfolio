import { certificates, education, type Certificate } from "../data/profile";
import { ArrowUpRight } from "./Icons";
import { SectionHead } from "./SectionHead";

const groups: { type: Certificate["type"]; label: string }[] = [
  { type: "AI", label: "AI & data" },
  { type: "Simulation", label: "Job simulations" },
  { type: "Hackathon", label: "Hackathons" },
  { type: "Learning", label: "Learning" },
];

export function Credentials() {
  return (
    <section id="credentials" className="section credentials panel--blue">
      <div className="container">
        <SectionHead
          title="Credentials"
          lede="Certificates and participations. Each one opens the original document."
          meta={`${certificates.length} documents`}
        />

        <div className="credentials-edu" data-reveal>
          <p className="credentials-edu__label">Education</p>
          <div>
            <h3>{education.credential}</h3>
            <p>
              {education.board} · {education.semester} · {education.entry}
            </p>
          </div>
        </div>

        <div className="credentials-grid">
          {groups.map((group) => {
            const items = certificates.filter((item) => item.type === group.type);
            if (items.length === 0) return null;

            return (
              <section className="credential-group" key={group.type} data-reveal>
                <h3>
                  {group.label} <span>{String(items.length).padStart(2, "0")}</span>
                </h3>
                <ul>
                  {items.map((item) => (
                    <li key={item.id}>
                      <a
                        className="credential__title"
                        href={item.file}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {item.title}
                        <ArrowUpRight />
                      </a>
                      <p className="credential__meta">
                        {item.issuer}
                        {item.date ? ` · ${item.date}` : ""}
                        {item.verify ? (
                          <>
                            {" · "}
                            <a href={item.verify} target="_blank" rel="noreferrer">
                              Verify
                            </a>
                          </>
                        ) : null}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
