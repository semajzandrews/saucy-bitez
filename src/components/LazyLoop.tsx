"use client";

import { useEffect, useRef, useState } from "react";

/* Video loop that costs nothing until seen: preload none, plays only while
 * in view, never even renders under reduced motion (poster sits beneath). */
export default function LazyLoop({
  src,
  poster,
  className = "",
}: {
  src: string;
  poster: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [motionOk, setMotionOk] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      setMotionOk(true);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || !motionOk) return;
    const io = new IntersectionObserver(
      ([en]) => {
        if (en.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.15 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [motionOk]);

  if (!motionOk) return null;

  return (
    <video
      ref={ref}
      className={className}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-hidden
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
