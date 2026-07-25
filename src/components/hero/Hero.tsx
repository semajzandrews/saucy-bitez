"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { DrenchHandle } from "./DrenchSim";
import SauceRail from "./SauceRail";
import { IconClamshell } from "../Icons";

const DrenchSim = dynamic(() => import("./DrenchSim"), { ssr: false });

/* drippy top edge for the photo band: smooth viscous crests, the plate photo
 * hangs like a poured sheet (SVG alpha mask, scaled to the box) */
const DRIP_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 375 600" preserveAspectRatio="none"><path fill="#fff" d="M0 22C12 10 26 10 38 20c8 7 20 10 28 2 8-8 18-16 30-10s16 22 28 22 16-18 28-22 24 10 34 14 22-8 30-16c8-7 22-4 30 4s18 20 30 16 16-20 28-22 24 12 34 18 24-2 37-12V600H0Z"/></svg>'
)}")`;

const GOB = (
  <svg viewBox="0 0 8 10" className="inline-block h-2.5 w-2 shrink-0" aria-hidden>
    <path
      d="M4 .8C5.6 3.2 6.8 4.6 6.8 6.3a2.8 2.8 0 1 1-5.6 0C1.2 4.6 2.4 3.2 4 .8Z"
      fill="var(--dye, #ff5400)"
    />
    <circle cx="3" cy="5.6" r="0.7" fill="#eef0ec" opacity="0.85" />
  </svg>
);

export default function Hero() {
  const simRef = useRef<DrenchHandle>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [sauce, setSauce] = useState(2);
  const [mountSim, setMountSim] = useState(false);
  const [simDead, setSimDead] = useState(false);
  const [poured, setPoured] = useState(false);
  const [ignited, setIgnited] = useState(false);
  const [milestone, setMilestone] = useState(0);

  /* mount the sim strictly after first paint so LCP is the photo + text */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSimDead(true);
      return;
    }
    const idle =
      "requestIdleCallback" in window
        ? (cb: () => void) => requestIdleCallback(cb, { timeout: 1200 })
        : (cb: () => void) => setTimeout(cb, 700);
    idle(() => setMountSim(true));
  }, []);

  /* entrance: one scripted demo pour, not counted as human */
  useEffect(() => {
    if (!mountSim || simDead) return;
    const t = setTimeout(() => simRef.current?.cupPour(2, false), 1300);
    return () => clearTimeout(t);
  }, [mountSim, simDead]);

  /* keyboard sauce switching bubbled up from the sim host */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const onKey = (e: Event) => setSauce((e as CustomEvent).detail as number);
    el.addEventListener("saucekey", onKey);
    return () => el.removeEventListener("saucekey", onKey);
  }, []);

  const onFill = (ratio: number) => {
    const pct = Math.round(ratio * 100);
    if (pct >= 72 && !ignited) setIgnited(true);
    setMilestone((m) => (pct >= 75 && m < 75 ? 75 : pct >= 50 && m < 50 ? 50 : pct >= 25 && m < 25 ? 25 : m));
  };

  /* the sauce the visitor poured follows them into the order flow */
  const onFirstPour = (css: string) => {
    setPoured(true);
    document.documentElement.style.setProperty("--dye", css);
    try {
      sessionStorage.setItem("sb-dye", css);
    } catch {
      /* private mode: the dye just does not carry across pages */
    }
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
      aria-label="Saucy Bitez. Pour the sauce."
    >
      {/* photo band: hangs from a drip edge, bottom 62% */}
      <div
        className="absolute inset-x-0 bottom-0 z-0 h-[64%] sm:h-[58%]"
        style={{
          WebkitMaskImage: DRIP_MASK,
          maskImage: DRIP_MASK,
          WebkitMaskSize: "100% 100%",
          maskSize: "100% 100%",
        }}
      >
        <Image
          src="/img/hero-cascade.jpg"
          alt="Golden house sauce cascading over charred jerk chicken"
          fill
          priority
          sizes="100vw"
          className="grade object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(14,16,18,0.55) 0%, rgba(14,16,18,0.12) 30%, rgba(14,16,18,0) 55%, rgba(14,16,18,0.62) 100%)",
          }}
        />
        <div
          className="absolute inset-0 hidden sm:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(14,16,18,0.78) 0%, rgba(14,16,18,0.25) 38%, rgba(14,16,18,0) 60%)",
          }}
        />
      </div>

      {/* wordmark: empty stroked vessels the visitor fills with sauce */}
      <div className="relative z-10 flex flex-1 flex-col justify-start px-5 pt-24 sm:px-10 sm:pt-28">
        <h1
          id="drench-wordmark"
          className={`font-display wordmark-size leading-[0.92] tracking-normal ${ignited || simDead ? "wordmark-glazed" : "wordmark-empty"}`}
        >
          <span data-line className="block">
            SAUCY
          </span>
          <span data-line className="block">
            BITEZ
          </span>
        </h1>
        <p className="reveal mt-4 flex max-w-md items-center gap-2.5 text-[15px] lowercase text-[var(--muted)]" style={{ ["--d" as string]: "180ms" }}>
          <span>halal</span>
          {GOB}
          <span>open til 3 am most nights</span>
          {GOB}
          <span>bloomfield nj</span>
        </p>
      </div>

      {/* the instrument */}
      {mountSim && !simDead && (
        <DrenchSim
          ref={simRef}
          sauceIdx={sauce}
          onFill={onFill}
          onFirstPour={onFirstPour}
          onDead={() => setSimDead(true)}
        />
      )}

      {/* HUD */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-end justify-between gap-3 px-4 pb-5 sm:px-8 sm:pb-7">
        <div className="pointer-events-auto">
          {!simDead && (
            <SauceRail
              selected={sauce}
              onSelect={setSauce}
              onPour={(i) => simRef.current?.cupPour(i, true)}
            />
          )}
        </div>
        <div className="pointer-events-auto pb-1">
          {ignited ? (
            <Link href="/order" className="call-pill" aria-live="polite">
              <IconClamshell className="h-5 w-5" gob="#fff7f3" />
              Drenched. Order it.
            </Link>
          ) : (
            <span
              className={`lid-label inline-block rounded-full border border-[var(--line)] bg-[rgba(14,16,18,0.66)] px-4 py-2.5 backdrop-blur-sm transition-opacity duration-700 ${poured ? "opacity-0" : "opacity-100"}`}
              aria-hidden={poured}
            >
              {simDead ? "the sauce settles in. order it in." : "tap a cup. drag to pour."}
            </span>
          )}
        </div>
      </div>

      {/* hanging scroll-cue drip */}
      <div className="pointer-events-none absolute bottom-1.5 left-1/2 z-30 -translate-x-1/2" aria-hidden>
        <span
          className="block h-3.5 w-[5px] origin-top rounded-b-full"
          style={{
            background: "var(--dye, #ff5400)",
            animation: "dripFall 4s var(--ease-drip) infinite",
          }}
        />
      </div>

      {/* aria-live fill milestones for AT users */}
      <div className="sr-only" aria-live="polite">
        {ignited
          ? "The letters are drenched. The call button is ready."
          : milestone > 0
            ? `Sauce fill ${milestone} percent.`
            : ""}
      </div>
    </section>
  );
}
