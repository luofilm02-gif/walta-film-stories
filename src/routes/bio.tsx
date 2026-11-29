import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowUpRight, Menu, X } from "lucide-react";
import portrait from "../assets/hero-portrait-cutout.png.asset.json";
import "../styles/bio.css";

const NAV = [
  ["HOME", "/"], ["BIO", "/bio"], ["RESUME", "/resume"], ["PROJECTS", "/projects"],
  ["EVENTS", "/events"], ["GALLERY", "/blank-2"], ["CONTACT", "/contact"],
] as const;

const selectedWork = [
  {
    number: "01",
    title: "Masaka to Toronto",
    type: "Documentary short · 2024",
    description: "An internationally screened documentary, written, directed and produced by Walta, connecting African and diasporic experiences.",
    honour: "Best Documentary · Uganda Film Festival 2025",
  },
  {
    number: "02",
    title: "Last Taxi to Kawempe",
    type: "Short film · 2026",
    description: "A new short film written, directed and produced by Walta, continuing his work across narrative cinema.",
    honour: "Writer · Director · Producer",
  },
  {
    number: "03",
    title: "Zona & Neda",
    type: "Drama · In development",
    description: "A short fiction fantasy drama currently in late development, exploring a new imaginative direction in Walta’s work.",
    honour: "Currently in late development",
  },
];

export const Route = createFileRoute("/bio")({
  head: () => ({
    meta: [
      { title: "Walta Gabriel Busulwa — Ugandan-Canadian Filmmaker" },
      { name: "description", content: "The biography and selected work of Walta Gabriel Busulwa, an award-winning Ugandan-Canadian filmmaker working across documentary and fiction." },
      { property: "og:title", content: "Walta Gabriel Busulwa — Filmmaker" },
      { property: "og:description", content: "Stories rooted in Africa, reaching across the world. Meet Ugandan-Canadian filmmaker Walta Gabriel Busulwa." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: BioPage,
});

function BioPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bio-page">
      <header className="bio-header">
        <Link to="/" className="bio-brand" aria-label="Walta Gabriel Busulwa, home">
          <span className="bio-brand-mark">WGB</span>
          <span className="bio-brand-name">WALTA GABRIEL<br />BUSULWA</span>
        </Link>
        <nav className="bio-desktop-nav" aria-label="Main navigation">
          {NAV.map(([label, href]) => (
            <Link key={href} to={href} className="bio-nav-link" activeProps={{ "aria-current": "page" }}>
              {label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="bio-menu-button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="bio-mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        {menuOpen && (
          <nav id="bio-mobile-navigation" className="bio-mobile-nav" aria-label="Mobile navigation">
            {NAV.map(([label, href], index) => (
              <Link key={href} to={href} onClick={() => setMenuOpen(false)}>
                <span>0{index + 1}</span>{label}<ArrowUpRight aria-hidden="true" />
              </Link>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section className="bio-hero" aria-labelledby="bio-title">
          <div className="bio-hero-copy">
            <p className="bio-eyebrow"><span /> Ugandan–Canadian filmmaker</p>
            <h1 id="bio-title">WALTA<br />GABRIEL<br /><em>BUSULWA</em></h1>
            <p className="bio-hero-intro">Stories rooted in Africa.<br />Told for the world.</p>
            <p className="bio-hero-description">Independent filmmaker, director and producer moving between documentary and fiction, with a distinct voice shaped by two continents.</p>
            <div className="bio-hero-actions">
              <a className="bio-button bio-button-primary" href="#selected-work">EXPLORE MY WORK <ArrowDownRight aria-hidden="true" /></a>
              <Link className="bio-text-link" to="/contact">LET’S CONNECT <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="bio-portrait-wrap">
            <span className="bio-portrait-word" aria-hidden="true">STORIES</span>
            <div className="bio-portrait-frame">
              <span className="bio-portrait-index" aria-hidden="true">01 / PROFILE</span>
              <img src={portrait.url} alt="Walta Gabriel Busulwa" className="bio-portrait" fetchPriority="high" />
            </div>
            <p className="bio-portrait-caption">TORONTO <span>↗</span> KAMPALA</p>
          </div>
          <a className="bio-scroll-cue" href="#about-walta" aria-label="Scroll to Walta's story"><span>SCROLL TO DISCOVER</span><ArrowDownRight aria-hidden="true" /></a>
        </section>

        <section className="bio-facts" aria-label="Profile highlights">
          <div><span>01</span><p>ROOTS</p><strong>Uganda</strong></div>
          <div><span>02</span><p>BASED IN</p><strong>Canada</strong></div>
          <div><span>03</span><p>DISCIPLINES</p><strong>Documentary & Fiction</strong></div>
          <div><span>04</span><p>COMPANY</p><strong>Waltadocs Media</strong></div>
        </section>

        <section id="about-walta" className="bio-story">
          <div className="bio-section-heading">
            <p className="bio-eyebrow"><span /> The filmmaker</p>
            <h2>A VOICE<br />BETWEEN<br /><em>CONTINENTS.</em></h2>
          </div>
          <div className="bio-story-copy">
            <p className="bio-story-lead">Walta Gabriel Busulwa is a multiple award-winning Ugandan-Canadian filmmaker whose work bridges African and diasporic narratives.</p>
            <p>His films move through themes of Afrofuturism, Pan-Africanism, global development and Black Canadian cinema. Whether working in documentary or fiction, he brings intimate human experiences into conversations that cross borders.</p>
            <p>His shorts—including Akello, BiBi MTOTO and The Refuge—and his documentary Matooke: Masaka to Toronto have screened internationally. Walta studied Film at Toronto Metropolitan University and has participated in global labs and residencies including Cinephilia Film & TV Workroom, Interaction Doc Lab and Ogo-Tawa Black Arts Lab.</p>
            <blockquote>
              <span aria-hidden="true">“</span>
              <p>Every ordinary story deserves a chance.</p>
              <cite>— WALTA GABRIEL BUSULWA</cite>
            </blockquote>
          </div>
        </section>

        <section id="selected-work" className="bio-work" aria-labelledby="work-title">
          <div className="bio-work-header">
            <div>
              <p className="bio-eyebrow"><span /> Selected work</p>
              <h2 id="work-title">FILMS WITH<br /><em>SOMETHING TO SAY.</em></h2>
            </div>
            <a href="https://filmfreeway.com/WaltaGabrielBusulwa" target="_blank" rel="noreferrer" className="bio-text-link">FULL FILMOGRAPHY <ArrowUpRight aria-hidden="true" /></a>
          </div>
          <div className="bio-work-list">
            {selectedWork.map((work) => (
              <article className="bio-work-item" key={work.title}>
                <span className="bio-work-number">{work.number}</span>
                <div className="bio-work-title"><p>{work.type}</p><h3>{work.title}</h3></div>
                <p className="bio-work-description">{work.description}</p>
                <p className="bio-work-honour">{work.honour}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bio-recognition" aria-labelledby="recognition-title">
          <div className="bio-recognition-heading">
            <p className="bio-eyebrow"><span /> Recognition</p>
            <h2 id="recognition-title">A PRACTICE<br /><em>RECOGNISED.</em></h2>
          </div>
          <div className="bio-recognition-list">
            <div><span>AWARD</span><h3>Best Documentary</h3><p>Uganda Film Festival · 2025</p></div>
            <div><span>AWARD</span><h3>Award of Distinction</h3><p>Canada Shorts Film Festival · 2024</p></div>
            <div><span>AWARD</span><h3>Best Director</h3><p>Coast Film Festival · 2019</p></div>
            <div><span>OFFICIAL SELECTION</span><h3>Masaka to Toronto</h3><p>Silicon Valley African Film Festival · 2025</p></div>
          </div>
        </section>

        <section className="bio-closing">
          <p className="bio-eyebrow"><span /> The next story</p>
          <h2>LET’S MAKE<br /><em>SOMETHING MATTER.</em></h2>
          <Link to="/contact" className="bio-button bio-button-primary">START A CONVERSATION <ArrowUpRight aria-hidden="true" /></Link>
        </section>
      </main>

      <footer className="bio-footer">
        <p>© 2026 WALTA GABRIEL BUSULWA</p>
        <p>UGANDA <span>·</span> CANADA <span>·</span> THE WORLD</p>
        <a href="#bio-title">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}
