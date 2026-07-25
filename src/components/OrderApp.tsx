"use client";

/**
 * Direct ordering, in the shop's own language.
 *
 * Flow (unchanged): menu -> cart -> details/pickup -> payment -> ticket.
 * Money math (unchanged): NJ sales tax 6.625%, ticket code SB-XXXX.
 *
 * ============================ DEMO / LIVE SEAM ============================
 * The payment step is a deliberate, clearly-labeled MOCK. There is no Stripe
 * SDK, no key, no network call anywhere in this file, which is what keeps the
 * site static-export safe.
 *
 * To take this live for Saucy Bitez, exactly one thing changes: the
 * `placeOrder()` function below. Swap its body for the blueprint flow at
 * factory-blueprints/addons/direct-ordering/web-next (create PaymentIntent on
 * their own Stripe account, mount the card element, confirm, then POST the
 * ticket to the kitchen printer/tablet webhook). Everything else on this page,
 * the menu, cart, tax math, pickup slots and the ticket, is already the real
 * thing. Search this file for DEMO SEAM to find the two spots.
 * =========================================================================
 */

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { CATEGORIES, MENU, NJ_TAX, money, type MenuItem } from "@/lib/order-menu";
import {
  cartStore,
  countOf,
  subtotalOf,
  hasMarketItem,
} from "@/lib/cart-store";
import { IconClamshell, IconCup } from "./Icons";
import GobPrice from "./GobPrice";
import DripEdge from "./DripEdge";

type Step = "menu" | "cart" | "details" | "payment" | "done";
type PickupSlot = { id: string; label: string };

/* how full the glass is at each step: the checkout is a vessel */
const LEVEL: Record<Step, number> = {
  menu: 14,
  cart: 42,
  details: 68,
  payment: 88,
  done: 100,
};
const STEP_LABEL: Record<Step, string> = {
  menu: "the menu",
  cart: "your order",
  details: "pickup",
  payment: "pay",
  done: "in the kitchen",
};

function generatePickupSlots(): PickupSlot[] {
  const slots: PickupSlot[] = [{ id: "asap", label: "ASAP (15 to 20 min)" }];
  const base = new Date(Date.now() + 30 * 60000);
  base.setMinutes(Math.ceil(base.getMinutes() / 15) * 15, 0, 0);
  for (let i = 0; i < 6; i++) {
    const t = new Date(base.getTime() + i * 15 * 60000);
    slots.push({
      id: `t${i}`,
      label: t.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
    });
  }
  return slots;
}

/* Dish names squeegee full of their own dye when a finger or pointer sweeps
 * across them, the same gesture that coats the lineup titles on the homepage.
 * Purely additive: the name is always readable without it. */
function CoatName({ name, dye }: { name: string; dye: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const dry = useRef<ReturnType<typeof setTimeout> | null>(null);

  const coat = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const cx = Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100));
    const prev = parseFloat(el.style.getPropertyValue("--cx") || "0");
    el.style.setProperty("--cx", String(Math.max(prev, cx)));
    el.style.setProperty("--wet", "1");
    if (dry.current) clearTimeout(dry.current);
    dry.current = setTimeout(() => {
      el.style.setProperty("--wet", "0");
      setTimeout(() => el.style.setProperty("--cx", "0"), 1700);
    }, 1100);
  };

  useEffect(() => () => {
    if (dry.current) clearTimeout(dry.current);
  }, []);

  return (
    <p
      ref={ref}
      onPointerMove={coat}
      className="coat-title font-display text-[19px] leading-tight sm:text-[21px]"
      style={{ ["--dye" as string]: dye }}
    >
      <span className="text-[var(--text)]">{name}</span>
      <span aria-hidden className="coat-dye">
        {name}
      </span>
    </p>
  );
}

export default function OrderApp() {
  const lines = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot,
  );

  const [step, setStep] = useState<Step>("menu");
  const [activeCat, setActiveCat] = useState<string>(CATEGORIES[0]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [slot, setSlot] = useState("asap");
  const [orderCode, setOrderCode] = useState("SB-0000");
  const [placing, setPlacing] = useState(false);
  const slots = useMemo(() => generatePickupSlots(), []);

  const itemCount = countOf(lines);
  const subtotal = subtotalOf(lines);
  const tax = subtotal * NJ_TAX;
  const total = subtotal + tax;
  const estimate = hasMarketItem(lines);
  /* one prefix for every number touched by a counter-priced item */
  const approx = (v: number) => `${estimate ? "~" : ""}${money(v)}`;

  const quantityOf = (id: string) =>
    lines.find((l) => l.item.id === id)?.quantity ?? 0;
  const setQuantity = (item: MenuItem, q: number) =>
    cartStore.setQuantity(item, q);

  const slotLabel = slots.find((s) => s.id === slot)?.label ?? "";

  /* the page scrolls back to the top on every step change, so a phone user
   * never lands mid-panel */
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  /* DEMO SEAM (1 of 2): the ticket number is generated on the device because
   * nothing is talking to a server. Live, this comes back from the order
   * webhook so the kitchen and the customer share one code. Generated in an
   * effect, not during render, so server and client markup always agree. */
  const placeOrder = () => {
    setPlacing(true);
    setTimeout(() => {
      setOrderCode(`SB-${Math.floor(1000 + Math.random() * 9000)}`);
      setPlacing(false);
      setStep("done");
    }, 650);
  };

  const Stepper = ({ item }: { item: MenuItem }) => {
    const q = quantityOf(item.id);
    if (q === 0)
      return (
        <button
          onClick={() => setQuantity(item, 1)}
          className="gob-btn border border-[var(--bonnet)]/60 px-4 py-2 font-display text-sm tracking-wide text-[var(--bonnet)] transition-colors duration-[var(--dur-1)] hover:bg-[var(--bonnet)] hover:text-[var(--bg)]"
          style={{ ["--dye" as string]: item.dye }}
        >
          ADD
        </button>
      );
    return (
      <div
        role="group"
        aria-label={`Quantity of ${item.name}`}
        className="gob-btn flex items-center gap-2 border px-1.5 py-1"
        style={{ borderColor: item.dye }}
      >
        <button
          onClick={() => setQuantity(item, q - 1)}
          aria-label={`Remove one ${item.name}`}
          className="flex h-9 w-9 items-center justify-center rounded-full text-lg transition-colors hover:bg-[rgba(238,240,236,0.09)]"
          style={{ color: item.dye }}
        >
          &minus;
        </button>
        <span
          aria-live="polite"
          className="font-num min-w-5 text-center text-[17px] font-bold text-[var(--text)]"
        >
          {q}
        </span>
        <button
          onClick={() => setQuantity(item, q + 1)}
          aria-label={`Add one ${item.name}`}
          className="flex h-9 w-9 items-center justify-center rounded-full text-lg transition-colors hover:bg-[rgba(238,240,236,0.09)]"
          style={{ color: item.dye }}
        >
          +
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-svh bg-[var(--bg)] pb-40 text-[var(--text)]">
      {/* ---------------- header: wordmark, then the glass filling ---------------- */}
      <header className="sticky top-0 z-40 bg-[rgba(21,24,27,0.94)] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4">
          <Link href="/" className="font-display text-xl tracking-wide">
            SAUCY&nbsp;BITEZ
          </Link>
          <span
            className="gob-btn border px-3 py-1.5 font-display text-[11px] tracking-widest"
            style={{ borderColor: "var(--dye, #ff5400)", color: "var(--dye, #ff5400)" }}
          >
            PICKUP · 563 BLOOMFIELD AVE
          </span>
        </div>

        {/* the pour meter: sauce rising as the order comes together */}
        <div className="mx-auto max-w-3xl px-4 pb-3">
          <div
            className="pour-meter"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={LEVEL[step]}
            aria-label={`Checkout progress: ${STEP_LABEL[step]}`}
          >
            <span className="pour-level" style={{ ["--lvl" as string]: `${LEVEL[step]}%` }} />
          </div>
          <p className="lid-label mt-1.5 text-[13px]">{STEP_LABEL[step]}</p>
        </div>

        {step === "menu" && (
          <div className="mx-auto flex max-w-3xl gap-2 overflow-x-auto px-4 pb-3">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCat(c)}
                className={`gob-btn whitespace-nowrap px-4 py-2 font-display text-sm transition-colors duration-[var(--dur-1)] ${
                  activeCat === c
                    ? "bg-[var(--mash)] text-[#fff7f3]"
                    : "border border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        )}
        <DripEdge color="#15181b" variant={1} />
      </header>

      <main className="mx-auto max-w-3xl px-4 pt-5">
        {/* demo banner, honest and permanent */}
        <div
          className="mb-6 flex items-start gap-3 rounded-[12px] border border-[var(--bonnet)]/40 bg-[var(--bonnet)]/10 px-4 py-3 text-sm text-[var(--glaze)]"
          role="note"
        >
          <IconCup className="mt-0.5 h-5 w-5 shrink-0 text-[var(--glaze)]" gob="var(--dye, #ff5400)" />
          <span>
            <strong className="font-display tracking-wide">DEMO MODE.</strong>{" "}
            This is a working preview of direct online ordering. Nothing is
            charged and no order reaches the kitchen yet. It goes live, with
            real payment, when Saucy Bitez claims this site.
          </span>
        </div>

        {/* ---------------------------- MENU ---------------------------- */}
        {step === "menu" && (
          <section aria-label="Menu">
            <h1 className="font-display text-[clamp(30px,8vw,44px)] leading-none">
              {activeCat.toUpperCase()}
            </h1>
            <p className="lid-label mt-2">halal, every plate, all night.</p>
            <ul className="mt-6 space-y-3">
              {MENU.filter((m) => m.category === activeCat).map((item) => {
                const q = quantityOf(item.id);
                return (
                  <li
                    key={item.id}
                    className={`order-card ${q > 0 ? "in-cart" : ""}`}
                    style={{ ["--spine" as string]: item.dye }}
                  >
                    <div className="flex items-center justify-between gap-3 p-4 pl-5">
                      <div className="min-w-0 flex-1">
                        <CoatName name={item.name} dye={item.dye} />
                        <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--muted)]">
                          {item.description}
                        </p>
                        {item.marketPrice && (
                          <p
                            className="mt-2 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px]"
                            style={{ borderColor: item.dye, color: item.dye }}
                          >
                            market price, confirmed at pickup
                          </p>
                        )}
                      </div>
                      <div className="flex shrink-0 flex-col items-center gap-2">
                        <GobPrice
                          size="sm"
                          price={`${item.marketPrice ? "~" : ""}${money(item.price)}`}
                          dye={item.dye}
                          sub={item.marketPrice ? "market" : undefined}
                        />
                        <Stepper item={item} />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <p className="lid-label mt-8 leading-relaxed">
              the board runs longer than this: gyros, cheesesteaks, heroes, lamb
              and steak and seafood platters, crepes, waffles and Saucy shakes.
              the full board lands here when the site goes live.
            </p>
          </section>
        )}

        {/* ---------------------------- CART ---------------------------- */}
        {step === "cart" && (
          <section aria-label="Your order">
            <h1 className="font-display text-[clamp(30px,8vw,44px)] leading-none">
              YOUR ORDER
            </h1>
            {lines.length === 0 ? (
              <p className="mt-6 text-[var(--muted)]">
                Nothing in the cup yet.{" "}
                <button
                  onClick={() => setStep("menu")}
                  className="text-[var(--bonnet)] underline underline-offset-4"
                >
                  Back to the menu
                </button>
              </p>
            ) : (
              <>
                <ul className="mt-6 space-y-3">
                  {lines.map((l) => (
                    <li
                      key={l.item.id}
                      className="order-card in-cart"
                      style={{ ["--spine" as string]: l.item.dye }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 p-4 pl-5">
                        <div className="min-w-0">
                          <p className="font-display text-[18px]">{l.item.name}</p>
                          <p className="font-num text-[13px] text-[var(--muted)]">
                            {l.item.marketPrice ? "~" : ""}
                            {money(l.item.price)} each
                            {l.item.marketPrice ? " (market)" : ""}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Stepper item={l.item} />
                          <span className="font-num w-[76px] text-right text-[17px] tabular-nums">
                            {l.item.marketPrice ? "~" : ""}
                            {money(l.item.price * l.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <dl className="ceramic mt-6 space-y-2.5 p-5">
                  <div className="flex justify-between text-[var(--muted)]">
                    <dt>Subtotal</dt>
                    <dd className="font-num tabular-nums">{approx(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between text-[var(--muted)]">
                    <dt>NJ sales tax (6.625%)</dt>
                    <dd className="font-num tabular-nums">{approx(tax)}</dd>
                  </div>
                  <div className="flex items-end justify-between border-t border-[var(--line)] pt-3">
                    <dt className="font-display text-lg">
                      Total
                      {estimate && (
                        <span className="lid-label ml-2 text-[13px]">estimate</span>
                      )}
                    </dt>
                    <dd>
                      <GobPrice price={approx(total)} dye="#ff5400" />
                    </dd>
                  </div>
                </dl>

                {estimate && (
                  <p className="lid-label mt-3 leading-relaxed">
                    one item on this order is priced at the counter, so the total
                    above is an estimate. the kitchen confirms it when you pick
                    up, and you are never charged more than you approve.
                  </p>
                )}
              </>
            )}
          </section>
        )}

        {/* --------------------------- DETAILS --------------------------- */}
        {step === "details" && (
          <section aria-label="Pickup details">
            <h1 className="font-display text-[clamp(30px,8vw,44px)] leading-none">
              PICKUP
            </h1>
            <p className="lid-label mt-2">
              563 Bloomfield Ave. we hold it hot until you get here.
            </p>
            <form
              className="mt-6 space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                setStep("payment");
              }}
            >
              <div>
                <label htmlFor="name" className="mb-1.5 block font-display text-sm text-[var(--muted)]">
                  Name for the order
                </label>
                <input
                  id="name"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-4 py-3.5 outline-none transition-colors focus:border-[var(--bonnet)]"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="phone" className="mb-1.5 block font-display text-sm text-[var(--muted)]">
                  Phone number
                </label>
                <input
                  id="phone"
                  required
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-4 py-3.5 outline-none transition-colors focus:border-[var(--bonnet)]"
                  placeholder="(973) 555-0123"
                />
                <p className="lid-label mt-1.5 text-[13px]">
                  only used to text you when the order is up.
                </p>
              </div>
              <fieldset>
                <legend className="mb-2 font-display text-sm text-[var(--muted)]">
                  Pickup time
                </legend>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {slots.map((s) => (
                    <label
                      key={s.id}
                      className={`gob-btn cursor-pointer border px-3 py-3 text-center font-display text-sm transition-colors ${
                        slot === s.id
                          ? "border-[var(--bonnet)] bg-[var(--bonnet)]/15 text-[var(--text)]"
                          : "border-[var(--line)] text-[var(--muted)] hover:border-[var(--muted)]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="slot"
                        value={s.id}
                        checked={slot === s.id}
                        onChange={() => setSlot(s.id)}
                        className="sr-only"
                      />
                      {s.label}
                    </label>
                  ))}
                </div>
              </fieldset>
              <button
                type="submit"
                className="call-pill w-full justify-center !py-4 !text-base"
              >
                Continue to payment · {approx(total)}
              </button>
            </form>
          </section>
        )}

        {/* --------------------------- PAYMENT --------------------------- */}
        {step === "payment" && (
          <section aria-label="Payment">
            <h1 className="font-display text-[clamp(30px,8vw,44px)] leading-none">
              PAY
            </h1>

            {/* the money argument, drawn. this is the pitch to the owner. */}
            <div className="ceramic mt-6 p-5 sm:p-6">
              <p className="font-display text-[19px] leading-tight">
                Why order here instead of the apps
              </p>
              <p className="mt-2 text-[14px] leading-relaxed text-[var(--muted)]">
                Every order that comes through UberEats, DoorDash or Grubhub
                hands them 15 to 30% of the ticket. An order placed right here
                costs the shop about 3%, card processing and nothing else. On a{" "}
                {money(total)} order, that is the difference below.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <div className="mb-1.5 flex items-baseline justify-between">
                    <span className="font-display text-sm">Ordering here</span>
                    <span className="font-num text-sm text-[var(--muted)] tabular-nums">
                      shop keeps {money(total * 0.97)}
                    </span>
                  </div>
                  <div
                    className="rate-bar"
                    style={{
                      width: "97%",
                      background: "linear-gradient(90deg, #7a1f06, var(--dye, #ff5400))",
                      animationDelay: "120ms",
                    }}
                  />
                  <p className="lid-label mt-1 text-[13px]">about 3% in card fees</p>
                </div>
                <div>
                  <div className="mb-1.5 flex items-baseline justify-between">
                    <span className="font-display text-sm">Through the apps</span>
                    <span className="font-num text-sm text-[var(--muted)] tabular-nums">
                      shop keeps {money(total * 0.75)} or less
                    </span>
                  </div>
                  <div
                    className="rate-bar"
                    style={{
                      width: "75%",
                      background: "rgba(238,240,236,0.16)",
                      animationDelay: "320ms",
                    }}
                  />
                  <p className="lid-label mt-1 text-[13px]">
                    15 to 30% commission, before the customer&apos;s fees
                  </p>
                </div>
              </div>
            </div>

            {/* DEMO SEAM (2 of 2): everything below is a labeled mock. Replace
                this block with the Stripe card element wired to Saucy Bitez's
                own account. No key belongs in this repo. */}
            <div className="mt-5 rounded-[14px] border-2 border-dashed border-[var(--bonnet)]/60 bg-[var(--bonnet)]/5 p-5 sm:p-6">
              <p className="font-display text-[19px] text-[var(--bonnet)]">
                Demo checkout. No card required, nothing is charged.
              </p>
              <p className="mt-2 text-[14px] leading-relaxed text-[var(--muted)]">
                On the live site this is a real secure card form on Saucy
                Bitez&apos;s own Stripe account, and the paid ticket prints in
                the kitchen the second it clears.
              </p>
              <div
                className="pointer-events-none mt-5 select-none space-y-3 opacity-45"
                aria-hidden="true"
              >
                <div className="font-num rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-[var(--muted)]">
                  4242 4242 4242 4242
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="font-num rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-[var(--muted)]">
                    MM / YY
                  </div>
                  <div className="font-num rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-[var(--muted)]">
                    CVC
                  </div>
                </div>
              </div>
            </div>

            <dl className="ceramic mt-5 space-y-2 p-5 text-sm">
              <div className="flex justify-between text-[var(--muted)]">
                <dt>Pickup for</dt>
                <dd className="text-[var(--text)]">{name}</dd>
              </div>
              <div className="flex justify-between text-[var(--muted)]">
                <dt>Pickup time</dt>
                <dd className="text-[var(--text)]">{slotLabel}</dd>
              </div>
              <div className="flex justify-between text-[var(--muted)]">
                <dt>Total{estimate ? " (estimate)" : ""}</dt>
                <dd className="font-num text-[var(--text)] tabular-nums">
                  {approx(total)}
                </dd>
              </div>
            </dl>

            <button
              onClick={placeOrder}
              disabled={placing}
              className="call-pill mt-6 w-full justify-center !py-4 !text-base disabled:opacity-70"
            >
              <IconClamshell className="h-5 w-5" gob="#fff7f3" />
              {placing ? "sending to the kitchen" : "Place demo order"}
            </button>
            <button
              onClick={() => setStep("details")}
              className="mt-3 block w-full py-2 text-center text-sm text-[var(--muted)] underline underline-offset-4 hover:text-[var(--text)]"
            >
              back to pickup details
            </button>
          </section>
        )}

        {/* ---------------------------- TICKET ---------------------------- */}
        {step === "done" && (
          <section aria-label="Order confirmed" className="pt-6">
            <div className="mx-auto max-w-sm">
              <div className="ticket-wrap">
              <div className="ticket px-6 py-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-xl leading-none">SAUCY BITEZ</p>
                    <p className="lid-label mt-1 text-[13px]">
                      563 Bloomfield Ave · pickup
                    </p>
                  </div>
                  <span className="ticket-stamp px-2.5 py-1 font-display text-[11px] tracking-widest">
                    DEMO
                  </span>
                </div>

                <p
                  className="font-num mt-6 text-center text-[44px] font-bold leading-none tracking-widest"
                  style={{ color: "var(--dye, #ff5400)" }}
                >
                  {orderCode}
                </p>
                <p className="lid-label mt-2 text-center text-[13px]">
                  ticket number
                </p>

                <div className="my-6 border-t border-dashed border-[var(--line)]" />

                <ul className="space-y-2 text-sm">
                  {lines.map((l) => (
                    <li key={l.item.id} className="flex justify-between gap-3">
                      <span className="font-num shrink-0" style={{ color: l.item.dye }}>
                        {l.quantity}&times;
                      </span>
                      <span className="flex-1 leading-snug">{l.item.name}</span>
                      <span className="font-num tabular-nums text-[var(--muted)]">
                        {l.item.marketPrice ? "~" : ""}
                        {money(l.item.price * l.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="my-5 border-t border-dashed border-[var(--line)]" />

                <dl className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[var(--muted)]">
                    <dt>Subtotal</dt>
                    <dd className="font-num tabular-nums">{approx(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between text-[var(--muted)]">
                    <dt>NJ tax 6.625%</dt>
                    <dd className="font-num tabular-nums">{approx(tax)}</dd>
                  </div>
                  <div className="flex justify-between pt-1 font-display text-base">
                    <dt>Total{estimate ? " (est)" : ""}</dt>
                    <dd className="font-num tabular-nums">{approx(total)}</dd>
                  </div>
                </dl>

                <div className="my-5 border-t border-dashed border-[var(--line)]" />

                <dl className="space-y-1.5 text-sm text-[var(--muted)]">
                  <div className="flex justify-between gap-3">
                    <dt>Name</dt>
                    <dd className="text-[var(--text)]">{name || "friend"}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt>Phone</dt>
                    <dd className="font-num text-[var(--text)]">{phone}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt>Ready</dt>
                    <dd className="text-[var(--text)]">{slotLabel}</dd>
                  </div>
                </dl>
              </div>
              </div>

              <p className="lid-label mt-8 text-center leading-relaxed">
                on the live site this exact ticket prints in the kitchen and you
                get a text when it is up. this one did not, because nothing was
                charged.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={() => {
                    cartStore.clear();
                    setStep("menu");
                  }}
                  className="btn-ghost"
                >
                  start another order
                </button>
                <Link href="/" className="btn-ghost">
                  back to the site
                </Link>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* -------------------- sticky cart bar (menu + cart) -------------------- */}
      {(step === "menu" || step === "cart") && itemCount > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40">
          <DripEdge color="#0a0b0d" variant={2} flip />
          <div className="bg-[#0a0b0d]">
            <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 pb-5 pt-1">
              <div>
                <p className="lid-label text-[13px]">
                  {itemCount} item{itemCount === 1 ? "" : "s"}
                  {estimate ? " · estimate" : ""}
                </p>
                <p className="font-num text-xl tabular-nums leading-tight">
                  {approx(total)}
                </p>
              </div>
              {step === "menu" ? (
                <button onClick={() => setStep("cart")} className="call-pill">
                  View order
                </button>
              ) : (
                <div className="flex gap-2">
                  <button onClick={() => setStep("menu")} className="btn-ghost">
                    Add more
                  </button>
                  <button onClick={() => setStep("details")} className="call-pill">
                    Checkout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
