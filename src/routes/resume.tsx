import { createFileRoute } from '@tanstack/react-router';
import { Link } from '@tanstack/react-router';
import { Printer, ArrowUpRight, Quote, Mail, Globe, Award, Film } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { films, pageMeta, profileUrl, contactEmail, studioEmail, upcoming } from '@/components/portfolio/data';
import portrait from '../assets/hero-portrait-cutout.png.asset.json';

export const Route = createFileRoute('/resume')({
  head: () => pageMeta('Résumé', 'Film credits, education, international labs and recognition of Ugandan-Canadian filmmaker Walta Gabriel Busulwa.'),
  component: Resume,
});

const skills = [['Directing', 95], ['Writing', 90], ['Producing', 88], ['Documentary', 94], ['Post-production', 80]] as const;
const scales = [['Documentary', 'Fiction', 35], ['Local', 'Global', 70], ['Historical', 'Afrofuturist', 62]] as const;
const tags = ['Director', 'Writer', 'Producer', 'Storyteller', 'Editor', 'Mentor'];
const labs = ['Cinephilia Film & TV Workroom · USA', 'Interaction Doc Lab · Serbia', 'Ogo-Tawa Black Arts Lab · Canada', 'DocLab Montréal · 2025', 'Linz / Cannes Talent Lab · 2025–2026'];
const stats = [
  { icon: Film, value: String(films.length), label: 'Films' },
  { icon: Globe, value: String(labs.length), label: 'Labs' },
  { icon: Award, value: '8', label: 'Awards' },
];

function Resume() {
  return (
    <main className="rv">
      <div className="rv-top">
        <div>
          <p className="portfolio-eyebrow">Experience &amp; filmography</p>
          <h1>RÉSUMÉ</h1>
        </div>
        <Button className="portfolio-button" onClick={() => window.print()}>
          <Printer /> PRINT RÉSUMÉ
        </Button>
      </div>

      <div className="rv-board">
        <aside className="rv-card rv-profile">
          <div className="rv-avatar"><img src={portrait.url} alt="Walta Gabriel Busulwa" /></div>
          <h2>Walta Gabriel Busulwa</h2>
          <p className="rv-role">Writer · Director · Producer</p>
          <Quote className="rv-quote-icon" />
          <p className="rv-quote">Telling African and diasporic stories that connect two continents.</p>

          <div className="rv-facts">
            <p><b>Company:</b> Waltadocs Media</p>
            <p><b>Based:</b> Toronto, Canada</p>
            <p><b>Roots:</b> Uganda</p>
            <p><b>Focus:</b> Documentary &amp; fiction</p>
            <div className="rv-tags">{tags.map(t => <span key={t}>{t}</span>)}</div>
          </div>

          <div className="rv-block">
            <h4>In development</h4>
            <ul>{upcoming.map(u => <li key={u.title}><b>{u.title}</b><span>{u.type}</span></li>)}</ul>
          </div>

          <div className="rv-block">
            <h4>Festivals &amp; screenings</h4>
            <ul>
              <li>New York African Film Festival · 2026</li>
              <li>Uganda Film Festival · 2025</li>
              <li>Canada Shorts Film Festival · 2024</li>
              <li>DocLab Montréal · 2025</li>
            </ul>
          </div>

          <div className="rv-stats">
            {stats.map(s => (
              <div className="rv-stat" key={s.label}>
                <s.icon />
                <b>{s.value}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>

          <div className="rv-contact">
            <a href={`mailto:${contactEmail}`}><Mail /> {contactEmail}</a>
            <a href={`mailto:${studioEmail}`}><Mail /> {studioEmail}</a>
            <a href={profileUrl} target="_blank" rel="noreferrer"><Globe /> FilmFreeway profile <ArrowUpRight /></a>
          </div>

          <Button asChild className="portfolio-button rv-cta">
            <Link to="/contact">GET IN TOUCH</Link>
          </Button>
        </aside>

        <div className="rv-card rv-main-card">
          <div className="rv-content-grid">
            <div className="rv-col">
              <section className="rv-section"><h3>Bio</h3><p>Award-winning Ugandan-Canadian filmmaker exploring African and diasporic narratives, Afrofuturism, Pan-Africanism and Black Canadian cinema. His work moves between documentary and fiction, from Masaka to Toronto.</p></section>
              <section className="rv-section"><h3>Creative range</h3>{scales.map(([a, b, v]) => <div className="rv-scale" key={a}><div><span>{a}</span><span>{b}</span></div><i><em style={{ left: `${v}%` }} /></i></div>)}</section>
              <section className="rv-section"><h3>Education</h3><ul className="rv-list"><li><b>Toronto Metropolitan University</b> — Film Studies</li><li><b>Trebas Institute</b> — Television Production &amp; Post-Production</li><li><b>CDI College</b> — Animation &amp; Graphic Design</li></ul></section>
            </div>
            <div className="rv-col">
              <section className="rv-section"><h3>Craft</h3>{skills.map(([n, v]) => <div className="rv-bar" key={n}><span>{n}</span><i><em style={{ width: `${v}%` }} /></i></div>)}</section>
              <section className="rv-section"><h3>International labs</h3><ul className="rv-list">{labs.map(l => <li key={l}>{l}</li>)}</ul></section>
              <section className="rv-section"><h3>Recognition</h3><ul className="rv-list"><li><b>Best Documentary · 2025</b> — Uganda Film Festival</li><li><b>Award of Distinction · 2024</b> — Canada Shorts Film Festival</li><li><b>Grants</b> — Toronto Arts Council, Peter Wintonick, Arts Abroad</li></ul></section>
            </div>
          </div>
          <section className="rv-credits">
            <h3>Selected film credits</h3>
            <div className="rv-credit-grid">{films.map(f => <article key={f.title}><time>{f.year}</time><h4>{f.title}</h4><p>{f.type} · {f.credit}</p></article>)}</div>
            <a className="bio-text-link" href={profileUrl} target="_blank" rel="noreferrer">OFFICIAL FILMOGRAPHY <ArrowUpRight /></a>
          </section>
        </div>
      </div>
    </main>
  );
}
