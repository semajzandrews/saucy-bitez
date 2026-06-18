import LazyLoop from "./LazyLoop";

/* Full-bleed sauce slow-mo with their real tagline. Poster img is stacked
 * BENEATH the video so reduced-motion and slow loads always show graded
 * footage, never a blank band. The scrim remembers the visitor's sauce. */
export default function PourBand() {
  return (
    <section aria-label="Home of bold bites and next-level sauces" className="relative h-[58svh] min-h-[380px] overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img/pour-poster.jpg"
        alt=""
        aria-hidden
        className="grade absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <LazyLoop
        src="/img/pour-loop.mp4"
        poster="/img/pour-poster.jpg"
        className="grade absolute inset-0 h-full w-full object-cover"
      />
      {/* the band remembers which sauce you poured */}
      <div
        aria-hidden
        className="absolute inset-0 mix-blend-overlay"
        style={{ background: "var(--dye, transparent)", opacity: 0.16 }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(14,16,18,0.82) 0%, rgba(14,16,18,0.25) 40%, rgba(14,16,18,0.3) 70%, rgba(14,16,18,0.88) 100%)",
        }}
      />
      <div className="relative z-10 flex h-full items-center justify-center px-6">
        <p className="font-display max-w-4xl text-center leading-[1.02] text-[clamp(30px,7.4vw,72px)]">
          HOME OF BOLD BITES AND{" "}
          <span
            style={{
              background: "linear-gradient(98deg, #ffb24a, #ff5400 55%, #e8230d)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            NEXT-LEVEL SAUCES
          </span>
        </p>
      </div>
    </section>
  );
}
