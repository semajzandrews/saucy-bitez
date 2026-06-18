/* The saucier's bench, drawn in one language: single 1.5px round-cap strokes,
 * and every glyph carries exactly one filled glossy gob (teardrop of dye with
 * a porcelain specular dot). The rule: every icon drips once. */

type P = { className?: string; gob?: string };

const S = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Gob({ cx, cy, r = 2.2, gob }: { cx: number; cy: number; r?: number; gob?: string }) {
  return (
    <>
      <path
        d={`M ${cx} ${cy - r * 1.45} C ${cx + r} ${cy - r * 0.4} ${cx + r} ${cy + r * 0.35} ${cx} ${cy + r * 0.9} C ${cx - r} ${cy + r * 0.35} ${cx - r} ${cy - r * 0.4} ${cx} ${cy - r * 1.45} Z`}
        fill={gob || "var(--dye, #ff5400)"}
        stroke="none"
      />
      <circle cx={cx - r * 0.32} cy={cy - r * 0.35} r={0.55} fill="#eef0ec" stroke="none" />
    </>
  );
}

export function IconBottle({ className, gob }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
      <path d="M10 3.5h4M11 3.5v2.2M13 3.5v2.2M9.5 8.2 10 20.5h4l.5-12.3c0-1.4-1.1-2.5-2.5-2.5s-2.5 1.1-2.5 2.5Z" />
      <Gob cx={12} cy={13.4} gob={gob} />
    </svg>
  );
}

export function IconCup({ className, gob }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
      <path d="M5 9.5h14l-1.6 9a2 2 0 0 1-2 1.6H8.6a2 2 0 0 1-2-1.6L5 9.5Z" />
      <path d="M6.4 12.4c2 .9 9.2.9 11.2 0" />
      <Gob cx={12} cy={16.2} gob={gob} />
    </svg>
  );
}

export function IconLadle({ className, gob }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
      <path d="M18.5 4.5 9.8 8.2c-3 1.3-4.9 3.4-4.6 5.9.3 2.4 2.4 3.9 5 3.9 2.9 0 5.3-1.9 5.3-4.8V8.8" />
      <Gob cx={7.6} cy={20.2} gob={gob} />
    </svg>
  );
}

export function IconWing({ className, gob }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
      <path d="M4.5 13.2c2.6-5.4 7.4-8.3 11.6-7.4 3 .6 4.3 3 3 5.3-1 1.8-3.2 2.4-5.4 2.2-1.6-.2-3.2 0-4.6.9l-2.6 1.7c-1.3.8-2.6-1.3-2-2.7Z" />
      <path d="M9.4 11.3c1.2-1.7 3-2.9 4.9-3.3" />
      <Gob cx={16.6} cy={17.4} gob={gob} />
    </svg>
  );
}

export function IconSpatula({ className, gob }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
      <path d="M20 4.5l-6.2 6.2M12.2 9.1l-5.7 1a2.6 2.6 0 0 0-2 2l-.8 3.6c-.3 1.2.8 2.3 2 2l3.6-.8a2.6 2.6 0 0 0 2-2l1-5.7Z" />
      <Gob cx={8.2} cy={20.6} gob={gob} />
    </svg>
  );
}

export function IconFlame({ className, gob }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
      <path d="M12 20.5c-3.6 0-6-2.3-6-5.4 0-2.5 1.6-4.3 3-6 1-1.2 2-2.6 2.3-4.6 2 1.4 6.7 5.6 6.7 10.6 0 3.1-2.4 5.4-6 5.4Z" />
      <path d="M9.8 16.9c0-1.9 1.3-3 2.2-4.3.8 1 2.2 2.5 2.2 4.3" />
      <Gob cx={12} cy={16.8} gob={gob} />
    </svg>
  );
}

export function IconHalal({ className, gob }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
      <path d="M16.8 19.3a8 8 0 1 1 0-14.6 9 9 0 0 0 0 14.6Z" />
      <Gob cx={16.4} cy={12} r={2.4} gob={gob} />
    </svg>
  );
}

export function IconClamshell({ className, gob }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
      <path d="M4.5 12.5h15v3a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3v-3ZM6 12.5l1.2-4.4A3 3 0 0 1 10.1 6h3.8a3 3 0 0 1 2.9 2.1l1.2 4.4" />
      <Gob cx={12} cy={15.6} gob={gob} />
    </svg>
  );
}

export function IconPhone({ className, gob }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
      <path d="M7.2 4.5c1 0 1.9.6 2.2 1.6l.6 1.8c.3.9 0 1.9-.8 2.4l-1 .8c.9 2 2.5 3.6 4.5 4.5l.8-1c.5-.8 1.5-1.1 2.4-.8l1.8.6c1 .3 1.6 1.2 1.6 2.2 0 1.6-1.3 2.9-2.9 2.9C9.9 19.5 4.5 14.1 4.5 7.4c0-1.6 1.3-2.9 2.7-2.9Z" />
      <Gob cx={17.8} cy={7.2} gob={gob} />
    </svg>
  );
}

/* The brand mark: a Tanker-weight S whose lower terminal elongates into a
 * hanging drop. Drawn filled, not stroked. */
export function SDrip({ className, gob }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="M17.2 6.8c-.6-2-2.6-3.2-5.1-3.2-3 0-5.2 1.7-5.2 4.2 0 2.2 1.6 3.3 4.2 3.9l1.9.5c1.4.3 2 .8 2 1.7 0 1.1-1.1 1.8-2.7 1.8-1.7 0-2.8-.7-3.1-1.9l-3 .9c.6 2.4 2.9 3.8 6 3.8 3.3 0 5.8-1.7 5.8-4.5 0-2.2-1.5-3.5-4.3-4.1l-1.9-.5c-1.3-.3-1.9-.8-1.9-1.6 0-1 1-1.7 2.3-1.7 1.3 0 2.2.6 2.5 1.6l2.5-.9Z"
        fill="currentColor"
      />
      <path
        d="M12.6 19.9c0-.9.6-1.5 1.1-2.3.5.8 1.1 1.4 1.1 2.3a1.1 1.1 0 0 1-2.2 0Z"
        fill={gob || "var(--dye, #ff5400)"}
      />
    </svg>
  );
}
