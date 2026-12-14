"use client";

import { useEffect, useState } from "react";

const GLYPHS = "<>/{}[]=+*#✦01";

/** Muestra la palabra final; al montar la "decodifica" una sola vez. */
export function ScrambleText({ text, className = "" }: { text: string; className?: string }) {
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const total = 22;
    let frame = 0;
    const timer = window.setInterval(() => {
      frame += 1;
      const solved = Math.floor((frame / total) * text.length);
      setShown(
        text
          .split("")
          .map((char, index) => (index < solved ? char : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(""),
      );
      if (frame >= total) {
        window.clearInterval(timer);
        setShown(text);
      }
    }, 45);

    return () => window.clearInterval(timer);
  }, [text]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}
