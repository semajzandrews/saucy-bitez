# Saucy Bitez · build signature

- **Business:** Saucy Bitez · 563 Bloomfield Ave, Bloomfield, NJ 07003 · (973) 337-8632 · halal · 4.5 stars across 77+ Google reviews · breakfast 7 AM to 4 PM, kitchen usually to 2 AM and most nights 3 AM · IG and TikTok both @saucybitezz (verified) · currently on Uber Eats, DoorDash and Grubhub, which is exactly what the add-on sells them away from.
- **Built:** original pass earlier in 2026. **Order-first conversion pass: 07-25-2026.**
- **Signature move (the ONE, homepage):** the drench instrument. A real fluid/WebGL sauce sim over an empty stroked wordmark: tap a ramekin, sauce pours, the letters fill and ignite into a glazed state at 72% fill. Preserved untouched in this pass.
- **Signature move (the ONE, /order):** **the checkout is a vessel that fills.** A pour meter rides the sticky header and rises with each step (menu 14%, cart 42%, pickup 68%, pay 88%, kitchen 100%) behind a bright glaze meniscus, and the flow ends with a real kitchen ticket that prints out of the top of the frame with torn perforated edges and a rotated dye stamp. One move, executed end to end, and it does not repeat anything the homepage already does.

## What this pass changed and why

The site had been converted from "call it in" to online ordering, but the conversion was half-finished and the order flow still shared DNA with another build (ramen-gami), which is a structural-sameness problem.

**1. Every phone-first leftover is gone.**
- `CallDock.tsx` (floating `tel:` pill on every screen) is now `OrderDock.tsx`: routes to `/order`, and once anything is in the cart it carries **live item count and running total including tax**, swelling once when an item lands. The phone survives as a 44px secondary circle beside it. It waits for the hero's sauce rail and CTA to clear before floating in, and returns sooner when an order is in progress.
- Hero ignition CTA: `tel:` to "Drenched. Order it." routed to `/order`.
- Find Us, `error.tsx`, `not-found.tsx`: ordering is the filled pill, phone is the ghost beside it. The big tap-to-call number in Find Us stays (that block is contact info) but now sits under the order CTA.
- Remaining `tel:` links are all deliberate secondary courtesies: footer line, Find Us contact number, dock circle, error/404 ghosts.

**2. `/order` speaks the brand.** Pour-meter header, drip-edged joints, dye-spined order cards that thicken on hover and stay lit when the item is in the cart, coat-on-sweep dish names (the homepage lineup gesture, scaled down), gob prices in the menu rows and on the cart total, a drip-edged sticky cart bar, and the kitchen ticket.

**3. The money argument is drawn, not just written.** The payment screen renders two take-rate bars priced against the visitor's actual total: "Ordering here, shop keeps $X" at 97% against "Through the apps, shop keeps $Y or less" at 75%. Copy: 15 to 30% commission to the aggregators against about 3% in card fees direct.

**4. The sauce follows you.** The sauce the visitor pours in the hero is written to `sessionStorage` and restored before paint on every page, so `/order` arrives already dyed their colour. The cart persists the same way, so a refresh at 1 AM does not drop the order.

**5. Market pricing handled honestly.** See the open item below.

## What was deliberately preserved

- The whole homepage: drench WebGL sim, `fluid.ts` engine, sauce rail, drip-fill display text, drip edges between sections, coatable lineup titles, gob prices, the video bands (`pour-loop.mp4`, `grill-loop.mp4`), the icon language where every glyph drips exactly once, the Tanker/Author/Nippo type system, the smoked-steel palette.
- The `/order` flow logic exactly as it was: menu, cart, details/pickup, payment, ticket.
- NJ sales tax at 6.625%, and the SB-XXXX ticket code.
- The bysemaj.com footer credit.
- Self-hosted fonts and images in `public/`. Nothing hotlinks a CDN.

## Add-on demo (flagship, biggest ticket)

Direct ordering, from `factory-blueprints/addons/direct-ordering/web-next`, adapted client-side for static export at `/order`. Real menu with real Uber Eats prices, category browse, quantity steppers, cart with NJ 6.625% tax, 15-minute pickup slots plus ASAP, name and phone, then a clearly labeled demo payment step, then the ticket.

Upsell row: food vertical, **direct ordering $497 setup + $49/mo** (`sales/UPSELL_MATRIX.md`). Door pitch for food is site + add-on bundled, not a two-week check-in.

## Demo to live: the swap point

The payment step is a deliberate labeled mock. There is **no Stripe SDK, no key, no network call anywhere in the app**, which is what keeps it static-export safe. Two places are marked `DEMO SEAM` in `src/components/OrderApp.tsx`:

1. **`placeOrder()`**: currently generates the ticket code on the device after a short pause. Live, this creates a PaymentIntent on Saucy Bitez's **own** Stripe account, confirms the card, and POSTs the ticket to the kitchen printer/tablet webhook; the code comes back from that call so the kitchen and the customer share one number.
2. **The dashed card block on the payment screen**: replace with the Stripe card element. No key belongs in this repo.

Everything else on the page (menu, cart, tax math, pickup slots, ticket render) is already the real thing. The three "DEMO MODE" notices, the dashed payment panel and the ticket's DEMO stamp all have to come out in the same change, and nothing else does.

## Verification (07-25-2026)

- `npm run build` clean on Next.js 16.2.9 / React 19.2.4 / Tailwind v4. ESLint clean on every file this pass touched.
- Full `/order` flow driven end to end in a real browser against the **production** build: add items, cart, pickup details, payment, ticket.
- Tax math confirmed on real totals: `$16.20 + $12.99 = $29.19` subtotal, `$1.93` tax, **`$31.12`** total. Second run: `$42.18` subtotal, `$2.79` tax, **`$44.97`** total. Take-rate bars on the `$44.97` order read `$43.63` direct against `$33.73` or less through the apps.
- Cart persistence confirmed across a hard reload.
- 375x812 and desktop both checked. No horizontal overflow (dock right edge 359px inside a 375px viewport).
- Console clean, zero errors or warnings, on both `/` and `/order`.
- Hero WebGL drench sim confirmed rendering on this machine in a real headed browser, not the preview sandbox alone.

## Open item for the owner

**Nashville Hot Chicken Sandwich has no verified price.** The `$13.50` in `src/lib/order-menu.ts` is a placeholder, not a fact from the business. The real board says to ask for today's price. Ordering needs a number, so the item stays orderable but is flagged `marketPrice: true`, which makes the UI honest everywhere: a "market price, confirmed at pickup" chip on the card, a `~` prefix and a "market" sub-label on the price gob, and a `~` plus an "estimate" label propagated through the cart totals, the sticky bar, the dock, the payment screen and the ticket, with a line explaining the customer is never charged more than they approve. **Get the real number from the owner and drop the flag.** Nothing else on the site invents a fact.

## Arsenal Manifest

- Primary medium: photography plus video, with a WebGL fluid instrument as the hero moment. Food has to read as food, and the pour is the brand.
- Video considered: **yes**, used: **yes** (pre-existing, preserved): `pour-loop.mp4` in the full-bleed tagline band and `grill-loop.mp4`, both lazy, IntersectionObserver-paused, poster stacked beneath, not rendered at all under `prefers-reduced-motion`.   [BUILD_RULES §7]
- Media used: unchanged this pass. All self-hosted under `public/img` (`hero-cascade.jpg`, `jerk-platter.jpg`, `wings-dipcups.jpg`, `nashville-macro.jpg`, `smash-double.jpg`, `flame-patty.jpg`, `fries-basket.jpg`, `honey-waffles.jpg`, `shake-diner.jpg`, `kitchen-flame.jpg`, `pour-loop.mp4` + `pour-poster.jpg`, `grill-loop.mp4` + `grill-poster.jpg`). **No new imagery was added in this pass**, so no new sourcing claims are made here. The site currently carries no people-imagery, which means the Bloomfield community-mix rule has nothing to bind to yet; when real photos of the shop and its customers replace stock before public launch, that is where it applies.
- Motion / WebGL technique: bespoke `DrenchEngine` fluid sim in `src/lib/fluid.ts` (preserved). New this pass: the pour meter (CSS width transition on brand easing with a glaze meniscus bead), the ticket print reveal (`clip-path: inset()` top-down with conic-gradient masked tear edges on the wrapper), and the take-rate bars (`scaleX` draw-out). All original, no library default.
- Custom icons: the saucier's bench in `src/components/Icons.tsx`, hand-drawn, one rule (single 1.5px round-cap stroke, exactly one glossy gob per glyph), plus the `SDrip` wordmark mark. Original, no licence needed, no credit owed.
- Fontshare pairing: Tanker (display) + Author (body) + Nippo (numerals). Unchanged.
- GPU-verified: **yes**, hero drench sim confirmed rendering in a real headed browser on this machine, with the `simDead` static fallback chain intact.

## Hard lessons from this pass

- **`clip-path` clips an element's own pseudo-elements.** A print-reveal animation ending at `inset(0)` silently sheared off the ticket's torn top and bottom edges. Negative insets (`inset(-12px ...)`) are not a reliable escape hatch. Move decorative pseudo-edges to a wrapper that is never clipped.
- **Turbopack dev served a stale compile through several edits.** Structural JSX changes appeared to have no effect until the dev server was killed and a production `next build` + `next start` was verified instead. Verify final craft against the production build, not the dev server.
- **Random values in `useMemo` break hydration.** The old ticket code was generated with `Math.random()` during render in an SSR'd client component. It is now generated in the `placeOrder` handler so server and client markup always agree.
