"use client";

import { useEffect, useState } from "react";
import { IconClamshell, IconCup, IconPhone } from "./Icons";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/* Hours stay honest: open from 7 AM, late close most nights 2 to 3 AM.
 * Today's row is highlighted by a sauce strike, a day marker, never a clock. */
export default function FindUs() {
  const [today, setToday] = useState<number | null>(null);
  useEffect(() => setToday(new Date().getDay()), []);

  return (
    <section id="findus" aria-label="Find us" className="relative px-5 pb-20 pt-12 sm:px-10 sm:pb-28 sm:pt-16">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 sm:gap-14">
        <div className="flex flex-col gap-7">
          <h2 className="font-display text-[clamp(34px,8vw,64px)] leading-none">
            PULL UP
          </h2>
          <address className="text-[17px] not-italic leading-relaxed text-[var(--muted)]">
            <span className="text-[var(--text)]">563 Bloomfield Ave</span>
            <br />
            Bloomfield, NJ 07003
            <br />
            Six Points, right on the avenue
          </address>

          <ul className="flex flex-col gap-2.5" aria-label="Hours, open from 7 AM until late every day">
            {DAYS.map((d, i) => (
              <li key={d} className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] pb-2 text-[16px]">
                <span className="flex items-center gap-2.5">
                  <IconCup
                    className={`h-4 w-4 ${today === i ? "text-[var(--text)]" : "text-[rgba(238,240,236,0.25)]"}`}
                    gob={today === i ? "var(--dye, #ff5400)" : "rgba(238,240,236,0.18)"}
                  />
                  <span className={today === i ? "today-strike font-medium text-[var(--text)]" : "text-[var(--muted)]"}>
                    {d}
                    {today === i && <span className="sr-only"> (today)</span>}
                  </span>
                </span>
                <span className={`font-num ${today === i ? "text-[var(--text)]" : "text-[var(--muted)]"}`}>
                  7 AM until late
                </span>
              </li>
            ))}
          </ul>
          <p className="lid-label max-w-sm">
            kitchen usually runs to 2 AM, most nights 3. breakfast served 7 AM to
            4 PM. riding through past midnight? put the order in, we are
            probably on.
          </p>

          <a href="/order" className="call-pill mt-1 self-start">
            <IconClamshell className="h-5 w-5" gob="#fff7f3" />
            order online for pickup
          </a>

          <p className="lid-label">or reach the kitchen direct</p>

          <a
            href="tel:+19733378632"
            className="group inline-flex items-center gap-3 py-2"
            aria-label="Call Saucy Bitez at 9 7 3, 3 3 7, 8 6 3 2"
          >
            <IconPhone className="h-8 w-8 shrink-0 text-[var(--text)]" />
            <span
              className="font-num font-bold leading-none tracking-tight"
              style={{
                fontSize: "clamp(34px, 9.4vw, 62px)",
                whiteSpace: "nowrap",
                borderBottom: "5px solid var(--dye, #ff5400)",
              }}
            >
              (973) 337-8632
            </span>
          </a>
        </div>

        <div className="ceramic min-h-[360px] overflow-hidden sm:min-h-full">
          <iframe
            title="Map to Saucy Bitez, 563 Bloomfield Ave, Bloomfield NJ"
            src="https://www.google.com/maps?q=Saucy%20Bitez%20563%20Bloomfield%20Ave%20Bloomfield%20NJ%2007003&output=embed"
            className="h-full min-h-[360px] w-full border-0"
            style={{ filter: "grayscale(0.4) contrast(1.05)" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
