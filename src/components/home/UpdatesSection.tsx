import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const updates = [
  { image: "/site-assets/02048c5e978e4029.avif", source: "KPIX CBS BAY AREA NEWS", title: "City respects First Amendment rights", href: "https://www.youtube.com/watch?v=Vtz6gk91SzQ" },
  { image: "/site-assets/c89b1b2bbf1e3e1f.avif", source: "ABC NEWS CHANNEL 7", title: "Interview with Santa Rosa Mayor", href: "https://www.instagram.com/p/DbOc1dWOgxr/" },
  { image: "/site-assets/11691588a204b622.avif", source: "BEHIND THE SCENES", title: "The people behind The Silence We Flee", href: "/blank-2" },
];

export function UpdatesSection() {
  return (
    <section id="updates" className="film-updates" aria-labelledby="updates-title">
      <div className="film-updates-inner">
        <div className="film-updates-heading">
          <h2 id="updates-title">UPDATES</h2>
          <Button asChild variant="link" className="updates-subscribe"><a href="#comp-mrxygxjn">FILM UPDATES <ArrowUpRight aria-hidden="true" /></a></Button>
        </div>
        <div className="film-updates-grid">
          {updates.map((update) => (
            <article key={update.title} className="film-update">
              <img src={update.image} alt={update.title} loading="lazy" />
              <p>{update.source}</p>
              <h3>{update.title}</h3>
              <Button asChild variant="link" className="update-details">
                <a href={update.href} {...(update.href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>READ MORE <ArrowUpRight aria-hidden="true" /></a>
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}