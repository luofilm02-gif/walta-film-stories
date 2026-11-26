import type { CSSProperties } from "react";

const AWARDS = [
  {
    image: "/awards/laurel-star.png",
    title: "Kimote — Uganda Film Festival",
    detail:
      "7 awards: Best Actor, Best Feature Film, Best Supporting Actor, Best Director, Best Screenplay, Best Cinematography, and Best Indigenous Film.",
  },
  {
    image: "/awards/laurel-reel.png",
    title: "Kimote — 2026 Academy Awards",
    detail:
      "Chosen by the Uganda Academy Selection Committee to submit in the category of Best International Feature Film.",
  },
];

export function AwardsSection() {
  return (
    <section className="awards-section" id="awards" tabIndex={-1} aria-label="Awards and wins">
      <h3 className="awards-heading">Awards &amp; Wins</h3>
      <ul className="awards-grid" style={{ "--awards-count": AWARDS.length } as CSSProperties}>
        {AWARDS.map(award => (
          <li className="award" key={award.title}>
            <img className="award-image" src={award.image} alt="" />
            <span className="award-title">{award.title}</span>
            <span className="award-detail">{award.detail}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
