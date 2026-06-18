import FillText from "./FillText";
import { IconHalal, IconFlame, IconClamshell, IconBottle } from "./Icons";

/* Four big words, each poured full of its own dye. No icon trio, no cards:
 * one tall panel, the words ARE the section. */
const FACTS = [
  {
    word: "HALAL",
    gradient: "linear-gradient(168deg, #ff5400, #e8230d 70%)",
    line: "Certified, every cut. The whole board, no exceptions.",
    Icon: IconHalal,
  },
  {
    word: "LATE",
    gradient: "linear-gradient(168deg, #ffb24a, #ff5400 65%)",
    line: "Breakfast from 7 AM. The grill runs to 2 AM, most nights 3 AM.",
    Icon: IconFlame,
  },
  {
    word: "HEAVY",
    gradient: "linear-gradient(168deg, #e8230d, #7a1f06 75%)",
    line: "One review called the portions humorous. They are that big.",
    Icon: IconClamshell,
  },
  {
    word: "SAUCED",
    gradient: "linear-gradient(168deg, #ff5400, #7a1f06 80%)",
    line: "House sauces on everything that leaves the window.",
    Icon: IconBottle,
  },
] as const;

export default function FourFacts() {
  return (
    <section aria-label="What Saucy Bitez is" className="relative px-5 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto flex max-w-5xl flex-col gap-14 sm:gap-20">
        {FACTS.map(({ word, gradient, line, Icon }, i) => (
          <div key={word} className={i % 2 ? "sm:self-end sm:text-right" : ""}>
            <FillText
              text={word}
              gradient={gradient}
              delay={120}
              className="font-display leading-none"
              style={{ fontSize: "clamp(64px, 17vw, 170px)" }}
            />
            <p className={`mt-3 flex max-w-sm items-start gap-2.5 text-[17px] text-[var(--muted)] ${i % 2 ? "sm:ml-auto sm:flex-row-reverse sm:text-right" : ""}`}>
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--text)]" />
              <span>{line}</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
