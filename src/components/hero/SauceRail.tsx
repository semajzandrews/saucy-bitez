"use client";

import { useState } from "react";
import { SAUCES } from "./DrenchSim";

type Props = {
  selected: number;
  onSelect: (i: number) => void;
  onPour: (i: number) => void;
};

/* Three drawn ramekins. Tap tips the cup and drops a pour over the wordmark:
 * the zero-skill money shot. 48px touch targets. */
export default function SauceRail({ selected, onSelect, onPour }: Props) {
  const [tipping, setTipping] = useState<number | null>(null);

  return (
    <div className="flex items-end gap-1" role="group" aria-label="House sauces. Tap a cup to pour it.">
      {SAUCES.map((s, i) => (
        <button
          key={s.name}
          type="button"
          aria-label={`Pour ${s.name}`}
          aria-pressed={selected === i}
          onClick={() => {
            onSelect(i);
            onPour(i);
            setTipping(i);
            setTimeout(() => setTipping(null), 600);
          }}
          className="group flex h-14 w-12 items-end justify-center pb-1"
        >
          <svg
            viewBox="0 0 34 30"
            className="w-9 transition-transform"
            style={{
              transform: tipping === i ? "rotate(-14deg) translateY(-3px)" : undefined,
              transitionDuration: "var(--dur-2)",
              transitionTimingFunction: "var(--ease-settle)",
            }}
            aria-hidden
          >
            {/* ramekin */}
            <path
              d="M4 8h26l-2.6 14.2A3 3 0 0 1 24.5 24h-15a3 3 0 0 1-2.9-1.8L4 8Z"
              fill="rgba(21,24,27,0.85)"
              stroke={selected === i ? "#eef0ec" : "rgba(238,240,236,0.38)"}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* sauce fill with meniscus */}
            <path
              d={selected === i ? "M6.2 10.4h21.6l-2 11a2 2 0 0 1-2 1.6h-13.6a2 2 0 0 1-2-1.6l-2-11Z" : "M7.6 14.4h18.8l-1.3 7a2 2 0 0 1-2 1.6h-12.2a2 2 0 0 1-2-1.6l-1.3-7Z"}
              fill={s.css}
            />
            <ellipse
              cx="17"
              cy={selected === i ? 10.6 : 14.6}
              rx={selected === i ? 10.6 : 9.2}
              ry="1.5"
              fill={s.css}
              style={{ filter: "brightness(1.25)" }}
            />
            {/* specular */}
            <circle cx="13.4" cy={selected === i ? 13.4 : 16.6} r="1.1" fill="#eef0ec" opacity="0.8" />
          </svg>
        </button>
      ))}
    </div>
  );
}
