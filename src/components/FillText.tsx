"use client";

import { useEffect, useRef, useState } from "react";

/* Display text that pours full of sauce as it enters the viewport.
 * The stroked base is ALWAYS visible (never gated on JS); the dye layer is
 * a purely additive enhancement, so nothing can ever ship blank. */
export default function FillText({
  text,
  gradient,
  className = "",
  delay = 0,
  style,
}: {
  text: string;
  gradient: string;
  className?: string;
  delay?: number;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(
      ([en]) => {
        if (en.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.45 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span ref={ref} className={`relative inline-block ${className}`} style={style}>
      <span className="fill-base">{text}</span>
      <span
        aria-hidden
        className={`fill-dye ${on ? "in" : ""}`}
        style={{ backgroundImage: gradient, ["--fd" as string]: `${delay}ms` }}
      >
        {text}
      </span>
    </span>
  );
}
