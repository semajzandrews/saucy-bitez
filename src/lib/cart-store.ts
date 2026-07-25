/* Shared cart state for the direct-ordering demo.
 *
 * Lives outside React so the floating OrderDock (rendered on the home page)
 * and OrderApp (rendered on /order) read the same cart without a provider
 * wrapping both routes. Persisted to sessionStorage so walking from the
 * homepage into /order, or a refresh at 1 AM, does not drop the order.
 *
 * Static-export safe: no network, no cookies, nothing leaves the device. */

import { MENU, type MenuItem } from "./order-menu";

export type CartLine = { item: MenuItem; quantity: number };

const KEY = "sb-cart-v1";

let lines: CartLine[] = [];
let hydrated = false;
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((f) => f());

const persist = () => {
  try {
    sessionStorage.setItem(
      KEY,
      JSON.stringify(lines.map((l) => ({ id: l.item.id, q: l.quantity }))),
    );
  } catch {
    /* private mode, storage full: the cart just stays in memory */
  }
};

const hydrate = () => {
  if (hydrated) return;
  hydrated = true;
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as { id: string; q: number }[];
    const next: CartLine[] = [];
    for (const row of parsed) {
      const item = MENU.find((m) => m.id === row.id);
      const q = Math.floor(Number(row.q));
      if (item && q > 0 && q < 100) next.push({ item, quantity: q });
    }
    if (next.length) {
      lines = sortLines(next);
      emit();
    }
  } catch {
    /* corrupt payload: start clean rather than crash the order page */
  }
};

const sortLines = (next: CartLine[]) =>
  [...next].sort(
    (a, b) =>
      MENU.findIndex((m) => m.id === a.item.id) -
      MENU.findIndex((m) => m.id === b.item.id),
  );

export const cartStore = {
  subscribe(fn: () => void) {
    hydrate();
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  },
  getSnapshot: () => lines,
  getServerSnapshot: (): CartLine[] => EMPTY,
  setQuantity(item: MenuItem, quantity: number) {
    const rest = lines.filter((l) => l.item.id !== item.id);
    lines = quantity <= 0 ? rest : sortLines([...rest, { item, quantity }]);
    persist();
    emit();
  },
  clear() {
    lines = EMPTY;
    persist();
    emit();
  },
};

const EMPTY: CartLine[] = [];

/* ---- derived money. One source of truth for every total on the site. ---- */

export const countOf = (ls: CartLine[]) =>
  ls.reduce((n, l) => n + l.quantity, 0);

export const subtotalOf = (ls: CartLine[]) =>
  ls.reduce((n, l) => n + l.item.price * l.quantity, 0);

/* True when the order contains an item whose price is set at the counter,
 * so every total on screen has to be labeled an estimate. */
export const hasMarketItem = (ls: CartLine[]) =>
  ls.some((l) => l.item.marketPrice);
