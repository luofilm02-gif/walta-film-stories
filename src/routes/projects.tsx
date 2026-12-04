import { useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { films, upcoming, pageMeta, profileUrl } from '@/components/portfolio/data';
import { PageHeading } from '@/components/portfolio/PageHeading';
import { HeroSlide, type HeroSlideItem } from '@/components/portfolio/HeroSlide';

export const Route = createFileRoute('/projects')({
  head: () => pageMeta('Films & Projects', 'Discover Walta Gabriel Busulwa’s upcoming films and browse his documentary and fiction filmography.'),
  component: Projects,
});

type Entry = {
  title: string;
  category: 'Documentary' | 'Fiction' | 'Upcoming';
  label: string;
  kicker: string;
  meta: string;
  year: string;
  credit?: string;
  description: string;
  tone: string;
  link: string;
};

const entries: Entry[] = [
  ...films.map(f => ({
    title: f.title,
    category: f.type as Entry['category'],
    label: f.type.toUpperCase(),
    kicker: `${f.type.toUpperCase()} · ${f.year}`,
    meta: `${f.year} · ${f.type}`,
    year: f.year,
    credit: f.credit,
    description: f.description,
    tone: f.tone,
    link: profileUrl,
  })),
  ...upcoming.map((u, i) => ({
    title: u.title,
    category: 'Upcoming' as const,
    label: 'UPCOMING',
    kicker: i === 0 ? 'UPCOMING · IN DEVELOPMENT' : 'UPCOMING · RELEASE TO BE ANNOUNCED',
    meta: u.type,
    year: 'SOON',
    description: u.description,
    tone: i === 0 ? 'zona' : 'disco',
    link: i === 0 ? 'https://filmtalentacademy.com/gabriel-walta-busulwa/' : profileUrl,
  })),
];

const slides: HeroSlideItem[] = entries.map(e => ({
  title: e.title,
  kicker: e.kicker,
  description: e.description,
  tone: e.tone,
}));

const categories = ['All', 'Documentary', 'Fiction', 'Upcoming'] as const;

function Projects() {
  const [filter, setFilter] = useState<(typeof categories)[number]>('All');
  const [active, setActive] = useState<Entry | null>(null);
  const visible = entries.filter(e => filter === 'All' || e.category === filter);

  return (
    <main className="portfolio-main">
      <PageHeading
        eyebrow="Waltadocs Media"
        title="FILMS & PROJECTS"
        intro="African stories. Global perspectives. Explore the films—and the stories still to come."
      />

      <HeroSlide slides={slides} onOpen={i => setActive(entries[i] ?? null)} />

      <section className="portfolio-section">
        <div className="section-top">
          <h2>THE FILM COLLECTION</h2>
          <div className="filter-tabs" aria-label="Film categories">
            {categories.map(c => (
              <Button key={c} variant="ghost" className="filter-tab" aria-pressed={filter === c} onClick={() => setFilter(c)}>
                {c.toUpperCase()}
              </Button>
            ))}
          </div>
        </div>

        <div className="film-grid">
          {visible.map(e => (
            <article key={e.title} className="film-item">
              <Button className={`film-poster poster-${e.tone}`} aria-label={`View ${e.title}`} onClick={() => setActive(e)}>
                <small>{e.label}</small>
                <strong>{e.title.toUpperCase()}</strong>
                <small>{e.category === 'Upcoming' ? 'IN DEVELOPMENT' : e.year}</small>
              </Button>
              <h3>{e.title}</h3>
              <p>{e.meta}</p>
            </article>
          ))}
        </div>
      </section>

      <Dialog open={active !== null} onOpenChange={o => { if (!o) setActive(null); }}>
        <DialogContent className="dialog-panel">
          <DialogTitle>{active?.title}</DialogTitle>
          <DialogDescription>{active?.meta}</DialogDescription>
          <p>{active?.description}</p>
          {active?.credit && <p>{active.credit}</p>}
          <Button asChild className="portfolio-button">
            <a href={active?.link} target="_blank" rel="noreferrer">OFFICIAL PROJECT PROFILE <ArrowUpRight /></a>
          </Button>
          <Button asChild variant="outline">
            <Link to="/contact">SCREENING & COLLABORATION ENQUIRIES</Link>
          </Button>
        </DialogContent>
      </Dialog>
    </main>
  );
}
