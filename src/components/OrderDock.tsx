"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { IconClamshell, IconPhone } from "./Icons";
import { cartStore, countOf, subtotalOf, hasMarketItem } from "@/lib/cart-store";
import { NJ_TAX, money } from "@/lib/order-menu";

/* Thumb-reachable ORDER at all times. Floats in once the hero's own CTA has
 * scrolled away, and once anything is in the cart it stops being a generic
 * button and starts carrying the order: count and running total, live.
 *
 * Phone stays on the dock as a secondary courtesy (a 1 AM customer with a
 * question still gets to call), but it is no longer the primary action.
 * Swells on press, never lifts: same gravity world as the hero. */
export default function OrderDock() {
  const [scrolled, setScrolled] = useState(0);
  const [footerNear, setFooterNear] = useState(false);
  const [bumped, setBumped] = useState(false);

  const lines = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot,
  );
  const count = countOf(lines);
  const total = subtotalOf(lines) * (1 + NJ_TAX);
  const estimate = hasMarketItem(lines);

  /* the pill swells once when an item lands in it, then settles */
  const prevCount = useRef(count);
  useEffect(() => {
    if (count > prevCount.current) {
      setBumped(true);
      const t = setTimeout(() => setBumped(false), 420);
      prevCount.current = count;
      return () => clearTimeout(t);
    }
    prevCount.current = count;
  }, [count]);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY / window.innerHeight);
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

  /* The dock waits until the hero's own CTA and sauce rail have scrolled away,
   * so it never sits on top of them. With an order already in progress it
   * comes back sooner, because you should never lose sight of your own cart. */
  const visible = scrolled > (count > 0 ? 0.5 : 0.85) && !footerNear;

  return (
    <div
      className={`fixed bottom-5 right-4 z-50 flex items-center gap-2 transition-all sm:bottom-7 sm:right-7 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
      style={{
        transitionDuration: "var(--dur-2)",
        transitionTimingFunction: "var(--ease-settle)",
      }}
    >
      {/* secondary: the phone is still here, it is just not the ask anymore */}
      <a
        href="tel:+19733378632"
        aria-label="Call Saucy Bitez at (973) 337-8632"
        className="gob-btn flex h-11 w-11 items-center justify-center border border-[var(--line)] bg-[rgba(14,16,18,0.82)] text-[var(--text)] backdrop-blur-sm transition-colors hover:border-[rgba(238,240,236,0.32)]"
      >
        <IconPhone className="h-5 w-5" gob="var(--dye, #ff5400)" />
      </a>

      {/* primary: the order */}
      <Link
        href="/order"
        aria-label={
          count > 0
            ? `Open your order. ${count} item${count === 1 ? "" : "s"}, ${money(total)}${estimate ? " estimated" : ""}.`
            : "Order online for pickup"
        }
        className="call-pill shadow-[0_10px_30px_rgba(232,35,13,0.35)]"
        style={{
          transform: bumped ? "scale(1.06)" : undefined,
        }}
      >
        <IconClamshell className="h-5 w-5" gob="#fff7f3" />
        {count > 0 ? (
          <span className="flex items-center gap-2">
            <span
              aria-hidden
              className="font-num flex h-6 min-w-6 items-center justify-center rounded-full bg-[#fff7f3] px-1.5 text-[13px] font-bold text-[#8f1607]"
            >
              {count}
            </span>
            <span className="font-num text-[15px] tabular-nums">
              {estimate ? "~" : ""}
              {money(total)}
            </span>
          </span>
        ) : (
          <span>order online</span>
        )}
      </Link>

      <span className="sr-only" aria-live="polite">
        {count > 0
          ? `${count} item${count === 1 ? "" : "s"} in your order, ${money(total)}${estimate ? " estimated" : ""}.`
          : ""}
      </span>
    </div>
  );
}
