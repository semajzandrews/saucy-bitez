import FillText from "./FillText";
import AvenueLights from "./AvenueLights";
import LazyLoop from "./LazyLoop";

/* Open-late, told without a single clock mechanism: the deepest char on the
 * page, a fluorescent window band, the grill loop, 3 AM as monumental type,
 * and the avenue elevation with one window still on. */
export default function LastLight() {
  return (
    <section
      id="late"
      aria-label="Open late"
      className="relative overflow-hidden bg-[#0a0b0d] py-20 sm:py-28"
    >
      <div className="window-glow pointer-events-none absolute inset-x-0 top-0 h-28" aria-hidden />
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-12 px-5 sm:gap-16 sm:px-10">
        <div className="text-center">
          <p className="lid-label mb-4">when the whole avenue goes dark</p>
          <div className="font-num font-bold leading-none" style={{ fontSize: "clamp(110px, 32vw, 320px)" }}>
            <FillText
              text="3 AM"
              gradient="linear-gradient(172deg, #ffb24a, #ff5400 45%, #7a1f06 95%)"
            />
          </div>
          <p className="mx-auto mt-6 max-w-md text-[17px] leading-relaxed text-[var(--muted)]">
            Breakfast pours at 7 AM. The grill stays hot until 2 AM, most nights 3 AM.
            When everything else on the avenue is dark, we are still frying.
          </p>
        </div>

        <div className="ceramic w-full max-w-3xl">
          <div className="relative aspect-[16/9]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/grill-poster.jpg"
              alt=""
              aria-hidden
              className="grade absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <LazyLoop
              src="/img/grill-loop.mp4"
              poster="/img/grill-poster.jpg"
              className="grade absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <p className="lid-label px-4 py-3">the night pass, patties over live fire</p>
        </div>

        <AvenueLights />
      </div>
    </section>
  );
}
