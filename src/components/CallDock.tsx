"use client";

import { useEffect, useState } from "react";
import { IconPhone } from "./Icons";

/* Thumb-reachable CALL at all times: floats in once the hero's own CTA has
 * scrolled away. Swells on press, never lifts (gravity world). */
export default function CallDock() {
  const [show, setShow] = useState(false);
  const [footerNear, setFooterNear] = useState(false);

  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.85);
    on();
    window.addEventListener("scroll", on, { passive: true });
    const footer = document.querySelector("footer");
    let io: IntersectionObserver | undefined;
    if (footer) {
      io = new IntersectionObserver(([en]) => setFooterNear(en.isIntersecting));
      io.observe(footer);
    }
    return () => {
      window.removeEventListener("scroll", on);
      io?.disconnect();
    };
  }, []);

  return (
    <a
      href="tel:+19733378632"
      aria-label="Call Saucy Bitez now"
      className={`call-pill fixed bottom-5 right-4 z-50 shadow-[0_10px_30px_rgba(232,35,13,0.35)] transition-all sm:bottom-7 sm:right-7 ${
        show && !footerNear ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
      style={{ transitionDuration: "var(--dur-2)", transitionTimingFunction: "var(--ease-settle)" }}
    >
      <IconPhone className="h-5 w-5" gob="#fff7f3" />
      call now
    </a>
  );
}
