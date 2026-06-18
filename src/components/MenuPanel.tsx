"use client";

import Image from "next/image";
import { useRef } from "react";
import GobPrice from "./GobPrice";
import { IconCup } from "./Icons";

export type Dish = {
  name: string;
  price?: string;
  priceSub?: string;
  priceNote?: string;
  line: string;
  img: string;
  alt: string;
  dye: string;
  tall?: boolean;
  deepGrade?: boolean;
  breakout?: boolean;
};

/* One plate of the lineup. The title is coatable: drag a finger or sweep the
 * pointer across it and it squeegees full of that dish's dye, then dries. */
export default function MenuPanel({ dish, flip }: { dish: Dish; flip: boolean }) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const dryTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const coat = (e: React.PointerEvent) => {
    const el = titleRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const cx = Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100));
    const prev = parseFloat(el.style.getPropertyValue("--cx") || "0");
    el.style.setProperty("--cx", String(Math.max(prev, cx)));
    el.style.setProperty("--wet", "1");
    if (dryTimer.current) clearTimeout(dryTimer.current);
    dryTimer.current = setTimeout(() => {
      el.style.setProperty("--wet", "0");
      setTimeout(() => el.style.setProperty("--cx", "0"), 1700);
    }, 1100);
  };

  return (
    <article
      className={`relative ${
        dish.breakout
          ? "-mx-4 rounded-none border-y border-[var(--line)] bg-[#0b0c0e] sm:mx-0 sm:rounded-[18px] sm:border ceramic-breakout"
          : "ceramic"
      } ${flip ? "sm:translate-x-6" : "sm:-translate-x-6"}`}
    >
      <div className={`flex flex-col ${flip ? "sm:flex-row-reverse" : "sm:flex-row"}`}>
        <div className={`relative w-full sm:w-[52%] ${dish.breakout ? "aspect-[3/4]" : dish.tall ? "aspect-[4/5]" : "aspect-[4/3]"} sm:aspect-auto sm:min-h-[420px]`}>
          <Image
            src={dish.img}
            alt={dish.alt}
            fill
            sizes="(max-width: 640px) 100vw, 52vw"
            className="grade object-cover"
            style={dish.deepGrade ? { filter: "saturate(1.05) contrast(1.1) brightness(0.72)" } : undefined}
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(${flip ? "270deg" : "90deg"}, rgba(14,16,18,0) 55%, rgba(14,16,18,0.45) 100%)`,
            }}
          />
        </div>
        <div className="relative flex flex-1 flex-col justify-center gap-4 p-6 sm:p-10">
          <h3
            ref={titleRef}
            onPointerMove={coat}
            className="coat-title font-display leading-[0.95]"
            style={{
              fontSize: "clamp(38px, 9.2vw, 76px)",
              ["--dye" as string]: dish.dye,
            }}
          >
            <span className="text-[var(--text)]">{dish.name}</span>
            <span aria-hidden className="coat-dye">
              {dish.name}
            </span>
          </h3>
          <p className="flex max-w-md items-start gap-2.5 text-[16px] text-[var(--muted)]">
            <IconCup className="mt-1 h-4.5 w-4.5 shrink-0 text-[var(--text)]" gob={dish.dye} />
            <span>{dish.line}</span>
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-4">
            {dish.price ? (
              <GobPrice price={dish.price} sub={dish.priceSub} dye={dish.dye} />
            ) : (
              <p className="lid-label max-w-[260px]">{dish.priceNote}</p>
            )}
            <a
              href="tel:+19733378632"
              className="btn-ghost text-[15px]"
              aria-label={`Call to order the ${dish.name}`}
            >
              call it in
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
