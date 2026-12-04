import { createFileRoute } from '@tanstack/react-router';
import { Printer, ArrowUpRight, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { films,pageMeta,profileUrl } from '@/components/portfolio/data';
import portrait from '../assets/hero-portrait-cutout.png.asset.json';
export const Route=createFileRoute('/resume')({head:()=>pageMeta('Résumé','Film credits, education, international labs and recognition of Ugandan-Canadian filmmaker Walta Gabriel Busulwa.'),component:Resume});
const skills=[['Directing',95],['Writing',90],['Producing',88],['Documentary',94],['Post-production',80]] as const;
const scales=[['Documentary','Fiction',35],['Local','Global',70],['Historical','Afrofuturist',62]] as const;
const tags=['Director','Writer','Producer','Storyteller','Editor','Mentor'];
const labs=['Cinephilia Film & TV Workroom · USA','Interaction Doc Lab · Serbia','Ogo-Tawa Black Arts Lab · Canada','DocLab Montréal · 2025','Linz / Cannes Talent Lab · 2025–2026'];
function Resume(){return <main className="rv">
<div className="rv-top"><div><p className="portfolio-eyebrow">Experience & filmography</p><h1>RÉSUMÉ</h1></div><Button className="portfolio-button" onClick={()=>window.print()}><Printer/> PRINT RÉSUMÉ</Button></div>
<div className="rv-board">
<aside className="rv-card rv-profile">
<div className="rv-avatar"><img src={portrait.url} alt="Walta Gabriel Busulwa"/></div>
<h2>Walta Gabriel Busulwa</h2><p className="rv-role">Writer · Director · Producer</p>
<Quote className="rv-quote-icon"/><p className="rv-quote">Telling African and diasporic stories that connect two continents.</p>
<div className="rv-facts"><p><b>Company:</b> Waltadocs Media</p><p><b>Based:</b> Toronto, Canada</p><p><b>Roots:</b> Uganda</p><p><b>Focus:</b> Documentary & fiction</p>
<div className="rv-tags">{tags.map(t=><span key={t}>{t}</span>)}</div></div>
</aside>
<div className="rv-card rv-main-card">
<div className="rv-content-grid">
<div className="rv-col">
<section className="rv-section"><h3>Bio</h3><p>Award-winning Ugandan-Canadian filmmaker exploring African and diasporic narratives, Afrofuturism, Pan-Africanism and Black Canadian cinema. His work moves between documentary and fiction, from Masaka to Toronto.</p></section>
<section className="rv-section"><h3>Creative range</h3>{scales.map(([a,b,v])=><div className="rv-scale" key={a}><div><span>{a}</span><span>{b}</span></div><i><em style={{left:`${v}%`}}/></i></div>)}</section>
<section className="rv-section"><h3>Education</h3><ul className="rv-list"><li><b>Toronto Metropolitan University</b> — Film Studies</li><li><b>Trebas Institute</b> — Television Production & Post-Production</li><li><b>CDI College</b> — Animation & Graphic Design</li></ul></section>
</div>
<div className="rv-col">
<section className="rv-section"><h3>Craft</h3>{skills.map(([n,v])=><div className="rv-bar" key={n}><span>{n}</span><i><em style={{width:`${v}%`}}/></i></div>)}</section>
<section className="rv-section"><h3>International labs</h3><ul className="rv-list">{labs.map(l=><li key={l}>{l}</li>)}</ul></section>
<section className="rv-section"><h3>Recognition</h3><ul className="rv-list"><li><b>Best Documentary · 2025</b> — Uganda Film Festival</li><li><b>Award of Distinction · 2024</b> — Canada Shorts Film Festival</li><li><b>Grants</b> — Toronto Arts Council, Peter Wintonick, Arts Abroad</li></ul></section>
</div>
</div>
<section className="rv-credits"><h3>Selected film credits</h3><div className="rv-credit-grid">{films.map(f=><article key={f.title}><time>{f.year}</time><h4>{f.title}</h4><p>{f.type} · {f.credit}</p></article>)}</div><a className="bio-text-link" href={profileUrl} target="_blank" rel="noreferrer">OFFICIAL FILMOGRAPHY <ArrowUpRight/></a></section>
</div>
</div>
</main>;}
