import { SDrip, IconHalal } from "./Icons";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[#0a0b0d] px-5 py-12 sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-3">
          <span className="flex items-center gap-2.5">
            <SDrip className="h-9 w-9 text-[var(--text)]" />
            <span className="font-display text-2xl">SAUCY BITEZ</span>
          </span>
          <p className="flex items-center gap-2 text-[15px] text-[var(--muted)]">
            <IconHalal className="h-4.5 w-4.5 text-[var(--text)]" />
            halal certified · 563 Bloomfield Ave, Bloomfield NJ 07003
          </p>
          <p className="text-[15px] text-[var(--muted)]">
            4.5 stars across 77 plus Google reviews, and counting.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-[15px] text-[var(--muted)] sm:items-end">
          <a href="tel:+19733378632" className="font-num inline-flex min-h-11 items-center text-lg text-[var(--text)] underline decoration-[var(--dye,#ff5400)] decoration-2 underline-offset-4">
            (973) 337-8632
          </a>
          <p>
            <a
              href="https://www.instagram.com/saucybitezz"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
            >
              instagram @saucybitezz
            </a>
            {" · "}
            <a
              href="https://www.tiktok.com/@saucybitezz"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
            >
              tiktok @saucybitezz
            </a>
          </p>
          <p className="pb-2">also on Uber Eats, DoorDash and Grubhub</p>
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-6xl border-t border-[var(--line)] pt-5 text-[13px] text-[var(--muted)]">
        <a
          href="https://bysemaj.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center underline-offset-4 hover:text-[var(--text)] hover:underline"
        >
          built by bysemaj.com
        </a>
      </div>
    </footer>
  );
}
