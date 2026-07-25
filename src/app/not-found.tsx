import Link from "next/link";
import { IconCup } from "@/components/Icons";

/* you dipped out: the zero is a dip cup, one bead falls in and settles. */
export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center gap-8 px-6 text-center">
      <div className="font-display relative flex items-center leading-none" style={{ fontSize: "clamp(110px, 30vw, 260px)" }}>
        <span className="fill-base" style={{ WebkitTextStroke: "2.5px rgba(238,240,236,0.9)" }}>
          4
        </span>
        <span className="relative mx-2 inline-flex w-[0.85em] items-center justify-center" aria-hidden>
          <IconCup className="w-full text-[var(--text)]" gob="#ff5400" />
          <span
            className="absolute left-1/2 top-[-0.18em] h-[0.14em] w-[0.06em] -translate-x-1/2 rounded-b-full bg-[#ff5400]"
            style={{ animation: "dripFall 2.6s var(--ease-drip) infinite" }}
          />
        </span>
        <span className="fill-base" style={{ WebkitTextStroke: "2.5px rgba(238,240,236,0.9)" }}>
          4
        </span>
      </div>
      <div>
        <h1 className="font-display text-4xl sm:text-5xl">you dipped out.</h1>
        <p className="lid-label mt-3">this page is not on the menu.</p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link href="/" className="btn-ghost">
          back to the sauce
        </Link>
        <Link href="/order" className="call-pill">
          order online
        </Link>
        <a href="tel:+19733378632" className="btn-ghost">
          or call (973) 337-8632
        </a>
      </div>
    </main>
  );
}
