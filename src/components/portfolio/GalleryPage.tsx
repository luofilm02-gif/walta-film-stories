import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { PageHeading } from './PageHeading';
import { photos } from './data';
export function GalleryPage() {
 const [category,setCategory]=useState('All');const [index,setIndex]=useState<number|null>(null);
 const filtered=photos.filter(p=>category==='All'||p.category===category);const active=index===null?undefined:filtered[index];
 return <main className="portfolio-main"><PageHeading eyebrow="Through the lens" title="GALLERY" intro="On set, on screen and behind the scenes. A collection of moments from The Silence We Flee."/>
 <section className="portfolio-section"><div className="section-top"><div className="filter-tabs" aria-label="Gallery categories">{['All','Film stills','Behind the scenes','Press'].map(c=><Button key={c} variant="ghost" className="filter-tab" aria-pressed={category===c} onClick={()=>{setCategory(c);setIndex(null);}}>{c.toUpperCase()}</Button>)}</div><span>{filtered.length} PHOTOGRAPHS</span></div>
 <div className="gallery-grid">{filtered.map((p,i)=><Button variant="ghost" className="gallery-tile" key={p.src} onClick={()=>setIndex(i)} aria-label={`View ${p.title}`}><img src={p.src} alt={p.title} loading="lazy"/><span>{p.title}</span><small>{p.category.toUpperCase()}</small></Button>)}</div><p className="gallery-note">Production photographs from The Silence We Flee, directed by Hassan Mageye.</p></section>
 <Dialog open={active!==undefined} onOpenChange={open=>{if(!open)setIndex(null);}}><DialogContent className="dialog-panel gallery-dialog" onKeyDown={e=>{if(e.key==='ArrowRight'&&index!==null)setIndex((index+1)%filtered.length);if(e.key==='ArrowLeft'&&index!==null)setIndex((index-1+filtered.length)%filtered.length);}}><DialogTitle>{active?.title}</DialogTitle><DialogDescription>{active?.category} · The Silence We Flee</DialogDescription>{active&&<img src={active.src} alt={active.title}/>}<div className="gallery-controls"><Button variant="outline" size="icon" aria-label="Previous photograph" onClick={()=>{if(index!==null)setIndex((index-1+filtered.length)%filtered.length);}}><ChevronLeft/></Button><p>{index===null?0:index+1} / {filtered.length}</p><Button variant="outline" size="icon" aria-label="Next photograph" onClick={()=>{if(index!==null)setIndex((index+1)%filtered.length);}}><ChevronRight/></Button></div></DialogContent></Dialog>
 </main>;
}
