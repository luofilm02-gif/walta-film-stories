import { useEffect, useRef, useState } from "react";

export function TypingText({ text, speed = 22 }: { text: string; speed?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setStarted(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!started || count >= text.length) return;
    const t = setTimeout(() => setCount((c) => c + 1), speed);
    return () => clearTimeout(t);
  }, [started, count, text, speed]);
  return (
    <span ref={ref} className="typing-text" aria-label={text}>
      <span aria-hidden="true">{text.slice(0, count)}</span>
      <span aria-hidden="true" className={count < text.length ? "typing-caret" : "typing-caret is-done"} />
      <span aria-hidden="true" className="typing-ghost">{text.slice(count)}</span>
    </span>
  );
}
