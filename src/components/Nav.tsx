"use client";

import { useEffect, useState } from "react";
import { SDrip } from "./Icons";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled
          ? "border-b border-[var(--line)] bg-[rgba(14,16,18,0.74)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8" aria-label="Main">
        <a href="#top" className="flex min-h-11 items-center gap-2" aria-label="Saucy Bitez, back to top">
          <SDrip className="h-7 w-7 text-[var(--text)]" />
          <span className="text-[17px] font-medium lowercase tracking-wide">saucy bitez</span>
        </a>
        <div className="flex items-center gap-1 sm:gap-5">
          <a href="#lineup" className="hidden min-h-11 items-center px-2 text-[15px] lowercase text-[var(--muted)] transition-colors hover:text-[var(--text)] sm:flex">
            the lineup
          </a>
          <a href="#late" className="hidden min-h-11 items-center px-2 text-[15px] lowercase text-[var(--muted)] transition-colors hover:text-[var(--text)] sm:flex">
            open late
          </a>
          <a href="#findus" className="flex min-h-11 items-center px-2 text-[15px] lowercase text-[var(--muted)] transition-colors hover:text-[var(--text)]">
            find us
          </a>
          <a href="tel:+19733378632" className="call-pill min-h-11 !py-2.5 !text-[15px]">
            call now
          </a>
        </div>
      </nav>
    </header>
  );
}
