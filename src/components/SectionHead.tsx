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
      {meta ? <p className="section-head__meta">{meta}</p> : null}
      <p className="section-head__lede">{lede}</p>
    </header>
  );
}
