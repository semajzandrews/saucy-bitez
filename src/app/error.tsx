"use client";

/* even the spill converts: branded error surface, never the default. */
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center gap-8 px-6 text-center">
      <h1 className="font-display text-5xl leading-tight sm:text-7xl">
        we spilled <span className="text-[var(--bonnet)]">something.</span>
      </h1>
      <p className="lid-label max-w-sm">
        not the sauce, just the page. give it another pass or call the kitchen
        directly, we pick up.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button type="button" onClick={reset} className="btn-ghost">
          wipe it down, try again
        </button>
        <a href="tel:+19733378632" className="call-pill">
          call (973) 337-8632
        </a>
      </div>
    </main>
  );
}
