const AWARDS = [
  {
    title: "Kimote — Uganda Film Festival",
    detail:
      "7 awards: Best Actor, Best Feature Film, Best Supporting Actor, Best Director, Best Screenplay, Best Cinematography, and Best Indigenous Film.",
  },
  {
    title: "Kimote — 2026 Academy Awards",
    detail:
      "Chosen by the Uganda Academy Selection Committee to submit in the category of Best International Feature Film.",
  },
];

export function AwardsSection() {
  return (
    <div className="awards-block" id="awards">
      <h3 className="awards-heading">Awards &amp; Wins</h3>
      <ul className="awards-list">
        {AWARDS.map(award => (
          <li key={award.title}>
            <span className="awards-title">{award.title}</span>
            <span className="awards-detail">{award.detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
