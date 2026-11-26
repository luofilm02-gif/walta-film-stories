import { useEffect, useState } from "react";
import { Play, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const SLIDES = [
  { src: "/site-assets/02048c5e978e4029.avif", action: "watch" },
  { src: "/site-assets/c89b1b2bbf1e3e1f.avif", action: "details" },
  { src: "/site-assets/63da0350eba4bbbb.avif", action: "watch" },
  { src: "/site-assets/8c227b60645ee437.avif", action: "details" },
  { src: "/site-assets/0f9cb64c0e36cd6f.avif", action: "watch" },
  { src: "/site-assets/c2d229faa7843350.avif", action: "details" },
];

export function SideSlideshow() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % SLIDES.length), 4500);
    return () => clearInterval(t);
  }, [paused]);
  const activeSlide = SLIDES[i];
  if (!activeSlide) return null;
  const isWatch = activeSlide.action === "watch";
  return (
    <div className="side-slideshow" aria-label="Film stills slideshow"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)} onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}>
      {SLIDES.map((slide, n) => (
        <img key={slide.src} src={slide.src} alt="" className={n === i ? "is-active" : ""} />
      ))}
      <div className="side-slideshow-action">
        <Button asChild className="side-slide-button">
          <a href={isWatch ? "https://www.youtube.com/watch?v=Vtz6gk91SzQ" : "/projects"}
            {...(isWatch ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {isWatch ? <Play aria-hidden="true" /> : <ArrowUpRight aria-hidden="true" />}
            {isWatch ? "WATCH" : "DETAILS"}
          </a>
        </Button>
      </div>
      <div className="side-slideshow-dots">
        {SLIDES.map((s, n) => (
          <Button key={s.src} variant="ghost" type="button" aria-label={`Show slide ${n + 1}`} aria-pressed={n === i} className={n === i ? "is-active" : ""} onClick={() => setI(n)} />
        ))}
      </div>
    </div>
  );
}
