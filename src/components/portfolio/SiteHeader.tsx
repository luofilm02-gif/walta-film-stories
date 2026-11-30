import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
const nav = [['HOME','/'],['BIO','/bio'],['RESUME','/resume'],['PROJECTS','/projects'],['EVENTS','/events'],['GALLERY','/blank-2'],['CONTACT','/contact']] as const;
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="bio-header" onKeyDown={e => { if(e.key === 'Escape') setOpen(false); }}>
    <Link to="/" className="bio-brand" aria-label="The Silence We Flee, home"><img className="bio-brand-logo" src="/site-assets/0d8910fc396b84ff.avif" alt="The Silence We Flee" /></Link>
    <nav className="bio-desktop-nav" aria-label="Main navigation">{nav.map(([label,to]) => <Link key={to} to={to} className="bio-nav-link" activeProps={{'aria-current':'page'}}>{label}</Link>)}</nav>
    <Button variant="ghost" size="icon" className="bio-menu-button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="site-mobile-nav" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</Button>
    {open && <nav id="site-mobile-nav" className="bio-mobile-nav" aria-label="Mobile navigation">{nav.map(([label,to]) => <Link key={to} to={to} onClick={() => setOpen(false)}>{label}<ArrowUpRight/></Link>)}</nav>}
  </header>;
}
