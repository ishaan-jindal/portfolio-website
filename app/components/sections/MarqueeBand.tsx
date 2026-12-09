const WORDS = ["Build", "Deploy", "Automate", "Repeat"];

/**
 * Full-bleed disciplines loop. Pure CSS animation (static under
 * prefers-reduced-motion); decorative — the same words live in the header.
 */
const MarqueeBand = () => (
  <div className="marquee" aria-hidden="true">
    <div className="marquee__track">
      {[0, 1].map((copy) => (
        <div key={copy} className="marquee__group">
          {Array.from({ length: 3 }, () => WORDS)
            .flat()
            .map((word, i) => (
              <span key={`${copy}-${i}`} className="marquee__cell">
                <span className="marquee__word">{word}</span>
                <span className="marquee__slash">/</span>
              </span>
            ))}
        </div>
      ))}
    </div>
  </div>
);

export default MarqueeBand;
