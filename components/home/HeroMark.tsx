/**
 * The hero headline, marked like a paper: "a WhatsApp group." is struck through in red pen
 * and corrected underneath to "its own platform." Pure CSS animation, played once on load;
 * with reduced motion the marks are simply already there.
 */
export function HeroMark({ place }: { place?: string }) {
  return (
    <h1 className="hero-h1">
      {/* Screen readers and search engines read this line; country pages name the place in it. */}
      <span className="sr-only">{place ? `Your tuition academy in ${place} runs on its own platform.` : "Your academy runs on its own platform."}</span>
      <span aria-hidden="true">
        <span className="hero-line" style={{ "--i": 0 } as React.CSSProperties}>
          <span>Your academy</span>
        </span>
        <span className="hero-line" style={{ "--i": 1 } as React.CSSProperties}>
          <span>runs on</span>
        </span>
        <span className="hero-line" style={{ "--i": 2 } as React.CSSProperties}>
          <span className="hero-struck">
            a WhatsApp group.
            <svg className="pen-strike" viewBox="0 0 400 40" preserveAspectRatio="none">
              <path d="M4 24 C 70 17, 120 27, 200 20 S 330 15, 396 22" pathLength={1} />
            </svg>
          </span>
        </span>
        <span className="hero-correction">
          <svg className="pen-arrow" viewBox="0 0 60 60">
            <path d="M8 4 C 6 26, 14 44, 50 48 M 38 38 L 51 48 L 38 57" pathLength={1} />
          </svg>
          <span className="hero-correction__text">its own platform.</span>
        </span>
      </span>
    </h1>
  );
}
