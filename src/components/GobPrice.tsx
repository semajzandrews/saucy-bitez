"use client";

import { useId } from "react";

/* Price as a design object: Nippo digits sitting in a gooey metaball gob of
 * the item's dye. SVG filter goo, zero WebGL, wobbles like a held meniscus. */
export default function GobPrice({
  price,
  dye = "#ff5400",
  sub,
}: {
  price: string;
  dye?: string;
  sub?: string;
}) {
  const id = useId().replace(/[:]/g, "g");
  /* porcelain ink on dark dyes, char ink on bright ones (AA on every blob) */
  const ink = dye === "#7a1f06" ? "#eef0ec" : "#160603";
  return (
    <span className="inline-flex flex-col items-center gap-1.5">
    <span className="relative inline-flex flex-col items-center px-5 py-3">
      <svg
        className="absolute inset-0 h-full w-full"
        aria-hidden
        style={{ overflow: "visible" }}
      >
        <defs>
          <filter id={id} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="b" />
            <feColorMatrix
              in="b"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -13"
            />
          </filter>
        </defs>
        <g filter={`url(#${id})`} fill={dye}>
          <rect
            x="4%"
            y="12%"
            width="92%"
            height="76%"
            rx="26"
            style={{
              transformOrigin: "50% 50%",
              animation: "gobWobble 5.2s ease-in-out infinite",
            }}
          />
          <circle cx="18%" cy="92%" r="7" />
          <circle cx="82%" cy="90%" r="5">
            <animate
              attributeName="cy"
              values="88%;102%;88%"
              dur="7s"
              repeatCount="indefinite"
            />
          </circle>
        </g>
        <circle cx="22%" cy="26%" r="3.5" fill="#eef0ec" opacity="0.85" />
      </svg>
      <span className="font-num relative text-3xl font-bold sm:text-4xl" style={{ color: ink }}>
        {price}
      </span>
    </span>
    {sub && (
      <span className="font-num text-[15px] text-[var(--muted)]">{sub}</span>
    )}
    </span>
  );
}
