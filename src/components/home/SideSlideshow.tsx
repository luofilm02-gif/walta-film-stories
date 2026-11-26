import { useEffect, useState } from "react";

const SLIDES = [
  "/site-assets/02048c5e978e4029.avif",
  "/site-assets/c89b1b2bbf1e3e1f.avif",
  "/site-assets/63da0350eba4bbbb.avif",
  "/site-assets/8c227b60645ee437.avif",
  "/site-assets/0f9cb64c0e36cd6f.avif",
  "/site-assets/c2d229faa7843350.avif",
];

export function SideSlideshow() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % SLIDES.length), 4500);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="side-slideshow" aria-label="Film stills slideshow">
      {SLIDES.map((src, n) => (
        <img key={src} src={src} alt="" className={n === i ? "is-active" : ""} />
      ))}
      <div className="side-slideshow-dots">
        {SLIDES.map((s, n) => (
          <button key={s} type="button" aria-label={`Show slide ${n + 1}`} className={n === i ? "is-active" : ""} onClick={() => setI(n)} />
        ))}
      </div>
    </div>
  );
}
