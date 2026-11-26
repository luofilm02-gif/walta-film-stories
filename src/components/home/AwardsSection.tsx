const FESTIVAL_AWARDS = [
  "Best Actor",
  "Best Feature Film",
  "Best Supporting Actor",
  "Best Director",
  "Best Screenplay",
  "Best Cinematography",
  "Best Indigenous Film",
];

export function AwardsSection() {
  return (
    <section className="awards-section" id="awards" tabIndex={-1} aria-label="Awards and wins">
      <h2 className="awards-heading">Awards &amp; Wins</h2>
      <ul className="awards-grid">
        {FESTIVAL_AWARDS.map(title => (
          <li className="award" key={title}>
            <img className="award-image" src="/awards/laurel-star.png" alt="" />
            <span className="award-title">{title}</span>
            <span className="award-detail">Kimote<br />Uganda Film Festival</span>
          </li>
        ))}
      </ul>
      <div className="award-selection">
        <img className="award-image" src="/awards/laurel-reel.png" alt="" />
        <div>
          <h3 className="award-title">2026 Academy Awards — Uganda’s Submission</h3>
          <p className="award-detail">Kimote · Best International Feature Film<br />Selected by the Uganda Academy Selection Committee.</p>
        </div>
      </div>
    </section>
  );
}
