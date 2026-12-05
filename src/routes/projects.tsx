import { useEffect, useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight, Info, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { films, upcoming, pageMeta, profileUrl } from '@/components/portfolio/data';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { HeroSlide, type HeroSlideItem } from '@/components/portfolio/HeroSlide';
import { filmArt } from '@/components/portfolio/filmArt';
import '@/styles/films.css';

export const Route = createFileRoute('/projects')({
  head: () => ({ meta: [...pageMeta('Films & Projects', 'Discover Walta Gabriel Busulwa’s upcoming films and browse his documentary and fiction filmography.').meta, ...(filmArt['taxi'] ? [{ property: 'og:image', content: filmArt['taxi'] }, { name: 'twitter:image', content: filmArt['taxi'] }] : [])] }),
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
  const [columns, setColumns] = useState(4);
  const visible = entries.filter(e => filter === 'All' || e.category === filter);

  useEffect(() => {
    const measure = () => setColumns(window.innerWidth <= 700 ? 2 : 4);
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const remainder = visible.length % columns;
  const lastRowStart = Math.max(0, visible.length - (remainder === 0 ? columns : remainder));

  return (
    <main className="films-page">
      <HeroSlide slides={slides} onOpen={i => setActive(entries[i] ?? null)} heading={<div className="films-masthead"><h1><span>WALTADOCS</span> · FILMS & PROJECTS</h1></div>} />

      <section className="film-collection" aria-labelledby="film-collection-title">
        <div className="section-top">
          <h2 id="film-collection-title">Explore our movies</h2>
          <div className="filter-tabs" aria-label="Film categories">
            {categories.map(c => (
              <Button key={c} variant="ghost" className="filter-tab" aria-pressed={filter === c} onClick={() => setFilter(c)}>
                {c.toUpperCase()}
              </Button>
            ))}
          </div>
        </div>

        <TooltipProvider delayDuration={200}><div className="film-grid">
          {visible.map((e, i) => (
            <article key={e.title} className={i >= lastRowStart ? 'film-item is-last-row' : 'film-item'}>
              <div className="film-preview">
              <Button className={`film-poster poster-${e.tone}`} aria-label={`View ${e.title}`} onClick={() => setActive(e)}>
                <img className="film-poster-img" src={filmArt[e.tone]} alt="" loading="lazy" />
              </Button>
              <div className="film-preview-details">
                <div className="film-preview-meta"><span>{e.category} · {e.year === 'SOON' ? 'Upcoming' : e.year}</span>
                  <Tooltip><TooltipTrigger asChild><Button variant="ghost" className="film-info" aria-label={`Details for ${e.title}`} onClick={() => setActive(e)}><Info /></Button></TooltipTrigger><TooltipContent>Film details</TooltipContent></Tooltip>
                </div>
                <p>{e.description}</p>
                <Button className="film-watch" onClick={() => setActive(e)} aria-label={`Watch ${e.title}`}>
                  <Play aria-hidden="true" /> WATCH
                </Button>
              </div>
              </div>
              <h3>{e.title}</h3>
              <p>{e.meta}</p>
            </article>
          ))}
        </div></TooltipProvider>
      </section>

      <Dialog open={active !== null} onOpenChange={o => { if (!o) setActive(null); }}>
        <DialogContent className="dialog-panel">
          <div className="film-dialog-art" aria-hidden="true"><img src={filmArt[active?.tone ?? 'taxi']} alt="" /></div>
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
