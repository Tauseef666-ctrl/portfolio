import type { ReactNode } from "react";

type SectionHeadProps = {
  title: ReactNode;
  lede: ReactNode;
  meta?: ReactNode;
};

export function SectionHead({ title, lede, meta }: SectionHeadProps) {
  return (
    <header className="section-head" data-reveal>
      <h2 className="section-head__title">{title}</h2>
      <div className="section-head__aside">
        {meta ? (
          <p className="section-head__meta">
            <span className="section-head__tick" aria-hidden="true" />
            {meta}
          </p>
        ) : null}
        <p className="section-head__lede">{lede}</p>
      </div>
    </header>
  );
}
