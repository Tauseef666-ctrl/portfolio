const items = [
  "Open to freelance work",
  "Web · Android · Desktop",
  "Bahraich, Uttar Pradesh",
  "Proof of work / 2026",
];

export function Ticker() {
  return (
    <div className="ticker" data-marquee aria-hidden="true">
      <div className="ticker__track">
        {[0, 1].map((copy) => (
          <div className="ticker__group" key={copy}>
            {[0, 1]
              .flatMap(() => items)
              .map((item, index) => (
                <span className="ticker__item" key={`${copy}-${index}-${item}`}>
                  {item}
                  <span className="ticker__mark" />
                </span>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}
