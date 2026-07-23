"use client";

/**
 * Direct-ordering demo, adapted from
 * factory-blueprints/addons/direct-ordering/web-next (menu -> cart -> details/pickup -> payment).
 * Static-export demo: the payment step is a clearly-labeled mock. No Stripe,
 * no network calls, nothing charged. When Saucy Bitez claims the site, this
 * step swaps for the blueprint's real PaymentIntent + webhook flow on their
 * own Stripe account.
 */

import { useMemo, useState } from "react";
import Link from "next/link";
import { CATEGORIES, MENU, NJ_TAX, money, type MenuItem } from "@/lib/order-menu";

type CartLine = { item: MenuItem; quantity: number };
type Step = "menu" | "cart" | "details" | "payment" | "done";
type PickupSlot = { id: string; label: string };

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

export default function OrderApp() {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [step, setStep] = useState<Step>("menu");
  const [activeCat, setActiveCat] = useState<string>(CATEGORIES[0]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [slot, setSlot] = useState("asap");
  const slots = useMemo(generatePickupSlots, []);

  const itemCount = lines.reduce((n, l) => n + l.quantity, 0);
  const subtotal = lines.reduce((n, l) => n + l.item.price * l.quantity, 0);
  const tax = subtotal * NJ_TAX;
  const total = subtotal + tax;

  const quantityOf = (id: string) => lines.find((l) => l.item.id === id)?.quantity ?? 0;

  const setQuantity = (item: MenuItem, q: number) => {
    setLines((prev) => {
      const rest = prev.filter((l) => l.item.id !== item.id);
      return q <= 0
        ? rest
        : [...rest, { item, quantity: q }].sort(
            (a, b) =>
              MENU.findIndex((m) => m.id === a.item.id) -
              MENU.findIndex((m) => m.id === b.item.id)
          );
    });
  };

  const slotLabel = slots.find((s) => s.id === slot)?.label ?? "";
  const orderCode = useMemo(() => `SB-${Math.floor(1000 + Math.random() * 9000)}`, []);

  const Stepper = ({ item }: { item: MenuItem }) => {
    const q = quantityOf(item.id);
    if (q === 0)
      return (
        <button
          onClick={() => setQuantity(item, 1)}
          className="rounded-full border border-[var(--bonnet)]/60 px-4 py-2 font-display text-sm tracking-wide text-[var(--bonnet)] transition-colors duration-[var(--dur-1)] hover:bg-[var(--bonnet)] hover:text-[var(--bg)]"
        >
          ADD
        </button>
      );
    return (
      <div
        role="group"
        aria-label={`Quantity of ${item.name}`}
        className="flex items-center gap-3 rounded-full border border-[var(--bonnet)]/60 px-2 py-1"
      >
        <button
          onClick={() => setQuantity(item, q - 1)}
          aria-label={`Remove one ${item.name}`}
          className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--bonnet)] hover:bg-[var(--bonnet)]/15"
        >
          &minus;
        </button>
        <span aria-live="polite" className="min-w-4 text-center font-display text-[var(--text)]">
          {q}
        </span>
        <button
          onClick={() => setQuantity(item, q + 1)}
          aria-label={`Add one ${item.name}`}
          className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--bonnet)] hover:bg-[var(--bonnet)]/15"
        >
          +
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-svh bg-[var(--bg)] pb-32 text-[var(--text)]">
      {/* order header */}
      <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg)]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4">
          <Link href="/" className="font-display text-xl tracking-wide">
            SAUCY&nbsp;BITEZ
          </Link>
          <span className="rounded-full border border-[var(--bonnet)]/50 px-3 py-1 font-display text-xs tracking-widest text-[var(--bonnet)]">
            ORDER PICKUP
          </span>
        </div>
        {step === "menu" && (
          <div className="mx-auto flex max-w-3xl gap-2 overflow-x-auto px-4 pb-3">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCat(c)}
                className={`whitespace-nowrap rounded-full px-4 py-1.5 font-display text-sm transition-colors duration-[var(--dur-1)] ${
                  activeCat === c
                    ? "bg-[var(--mash)] text-[var(--text)]"
                    : "border border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        )}
      </header>

      <main className="mx-auto max-w-3xl px-4 pt-6">
        {/* demo banner */}
        <div className="mb-6 rounded-lg border border-[var(--bonnet)]/40 bg-[var(--bonnet)]/10 px-4 py-3 text-sm text-[var(--glaze)]">
          <strong className="font-display tracking-wide">DEMO MODE.</strong>{" "}
          This is a working preview of direct online ordering. Ordering goes
          live, with real payment and orders sent straight to the kitchen, when
          this site is claimed.
        </div>

        {step === "menu" && (
          <section aria-label="Menu">
            <h1 className="font-display text-3xl">{activeCat}</h1>
            <ul className="mt-5 space-y-3">
              {MENU.filter((m) => m.category === activeCat).map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-4 rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-4"
                >
                  <div className="min-w-0">
                    <p className="font-display text-lg" style={{ color: "var(--text)" }}>
                      {item.name}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                      {item.description}
                    </p>
                    <p className="mt-1.5 font-num" style={{ color: item.dye }}>
                      {money(item.price)}
                    </p>
                  </div>
                  <Stepper item={item} />
                </li>
              ))}
            </ul>
          </section>
        )}

        {step === "cart" && (
          <section aria-label="Your order">
            <h1 className="font-display text-3xl">Your order</h1>
            {lines.length === 0 ? (
              <p className="mt-6 text-[var(--muted)]">
                Your cart is empty.{" "}
                <button onClick={() => setStep("menu")} className="text-[var(--bonnet)] underline">
                  Back to the menu
                </button>
              </p>
            ) : (
              <>
                <ul className="mt-5 space-y-3">
                  {lines.map((l) => (
                    <li
                      key={l.item.id}
                      className="flex items-center justify-between gap-4 rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-4"
                    >
                      <div>
                        <p className="font-display">{l.item.name}</p>
                        <p className="text-sm text-[var(--muted)]">{money(l.item.price)} each</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <Stepper item={l.item} />
                        <span className="w-16 text-right font-num">
                          {money(l.item.price * l.quantity)}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
                <dl className="mt-6 space-y-2 rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-5">
                  <div className="flex justify-between text-[var(--muted)]">
                    <dt>Subtotal</dt>
                    <dd className="font-num">{money(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between text-[var(--muted)]">
                    <dt>NJ sales tax (6.625%)</dt>
                    <dd className="font-num">{money(tax)}</dd>
                  </div>
                  <div className="flex justify-between border-t border-[var(--line)] pt-2 font-display text-lg">
                    <dt>Total</dt>
                    <dd className="font-num">{money(total)}</dd>
                  </div>
                </dl>
              </>
            )}
          </section>
        )}

        {step === "details" && (
          <section aria-label="Pickup details">
            <h1 className="font-display text-3xl">Pickup details</h1>
            <form
              className="mt-6 space-y-5"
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
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3 outline-none transition-colors focus:border-[var(--bonnet)]"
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
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3 outline-none transition-colors focus:border-[var(--bonnet)]"
                  placeholder="(973) 555-0123"
                />
              </div>
              <fieldset>
                <legend className="mb-2 font-display text-sm text-[var(--muted)]">Pickup time</legend>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {slots.map((s) => (
                    <label
                      key={s.id}
                      className={`cursor-pointer rounded-lg border px-3 py-2.5 text-center font-display text-sm transition-colors ${
                        slot === s.id
                          ? "border-[var(--mash)] bg-[var(--mash)]/15"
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
                className="w-full rounded-full bg-[var(--mash)] py-4 font-display text-base tracking-wide transition-colors duration-[var(--dur-1)] hover:bg-[var(--bonnet)]"
              >
                Continue to payment · {money(total)}
              </button>
            </form>
          </section>
        )}

        {step === "payment" && (
          <section aria-label="Payment">
            <h1 className="font-display text-3xl">Payment</h1>
            <div className="mt-6 rounded-[14px] border-2 border-dashed border-[var(--bonnet)]/60 bg-[var(--bonnet)]/5 p-6">
              <p className="font-display text-lg text-[var(--bonnet)]">
                Demo checkout. No card required, nothing is charged.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                On the live site this step becomes a real secure card form
                (Stripe) on Saucy Bitez&apos;s own account. Direct ordering
                costs about 3% per order instead of the 15 to 30% that UberEats,
                DoorDash and Grubhub take. Ordering goes live when this site is
                claimed.
              </p>
              <div className="pointer-events-none mt-5 select-none space-y-3 opacity-45" aria-hidden="true">
                <div className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-[var(--muted)]">
                  Card number &nbsp; 4242 4242 4242 4242
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-[var(--muted)]">
                    MM / YY
                  </div>
                  <div className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-[var(--muted)]">
                    CVC
                  </div>
                </div>
              </div>
            </div>
            <dl className="mt-5 space-y-1.5 rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-5 text-sm">
              <div className="flex justify-between text-[var(--muted)]">
                <dt>Pickup for</dt>
                <dd className="text-[var(--text)]">{name}</dd>
              </div>
              <div className="flex justify-between text-[var(--muted)]">
                <dt>Pickup time</dt>
                <dd className="text-[var(--text)]">{slotLabel}</dd>
              </div>
              <div className="flex justify-between text-[var(--muted)]">
                <dt>Total</dt>
                <dd className="font-num text-[var(--text)]">{money(total)}</dd>
              </div>
            </dl>
            <button
              onClick={() => setStep("done")}
              className="mt-6 w-full rounded-full bg-[var(--mash)] py-4 font-display text-base tracking-wide transition-colors duration-[var(--dur-1)] hover:bg-[var(--bonnet)]"
            >
              Place demo order
            </button>
          </section>
        )}

        {step === "done" && (
          <section aria-label="Order confirmed" className="pt-4 text-center">
            <div className="mx-auto max-w-md rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-8">
              <h1 className="font-display text-3xl">
                Order in, {name.split(" ")[0] || "friend"}.
              </h1>
              <p className="mt-2 font-num text-4xl tracking-widest text-[var(--bonnet)]">
                {orderCode}
              </p>
              <p className="mt-4 text-[var(--muted)]">
                Demo order placed for pickup at {slotLabel}. On the live site
                this fires straight to the kitchen and you would get a text when
                it&apos;s ready.
              </p>
              <p className="mt-4 rounded-lg border border-[var(--bonnet)]/40 bg-[var(--bonnet)]/10 px-4 py-3 text-sm text-[var(--glaze)]">
                This was a demo. Ordering goes live when Saucy Bitez claims this
                site.
              </p>
              <Link
                href="/"
                className="mt-6 inline-block rounded-full border border-[var(--line)] px-6 py-3 font-display transition-colors hover:border-[var(--muted)]"
              >
                Back to the site
              </Link>
            </div>
          </section>
        )}
      </main>

      {/* sticky cart bar */}
      {(step === "menu" || step === "cart") && itemCount > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur">
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-4">
            <div>
              <p className="font-display text-sm text-[var(--muted)]">
                {itemCount} item{itemCount === 1 ? "" : "s"}
              </p>
              <p className="font-num text-lg">{money(total)}</p>
            </div>
            {step === "menu" ? (
              <button
                onClick={() => setStep("cart")}
                className="rounded-full bg-[var(--mash)] px-8 py-3.5 font-display tracking-wide transition-colors duration-[var(--dur-1)] hover:bg-[var(--bonnet)]"
              >
                View order
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={() => setStep("menu")}
                  className="rounded-full border border-[var(--line)] px-5 py-3.5 font-display transition-colors hover:border-[var(--muted)]"
                >
                  Add more
                </button>
                <button
                  onClick={() => setStep("details")}
                  className="rounded-full bg-[var(--mash)] px-6 py-3.5 font-display tracking-wide transition-colors duration-[var(--dur-1)] hover:bg-[var(--bonnet)]"
                >
                  Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
