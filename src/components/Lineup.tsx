import Image from "next/image";
import MenuPanel, { type Dish } from "./MenuPanel";
import { IconLadle } from "./Icons";

/* the sweet side, breakfast to milkshake: two wet-ceramic plates */
function SweetSide() {
  return (
    <div className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-4 sm:gap-6">
      <figure className="ceramic">
        <div className="relative aspect-[4/5]">
          <Image
            src="/img/honey-waffles.jpg"
            alt="Syrup pouring over fried chicken and a waffle"
            fill
            sizes="(max-width: 640px) 50vw, 360px"
            className="grade object-cover"
          />
        </div>
        <figcaption className="lid-label px-4 py-3">
          the breakfast side, 7 AM to 4 PM
        </figcaption>
      </figure>
      <figure className="ceramic">
        <div className="relative aspect-[4/5]">
          <Image
            src="/img/shake-diner.jpg"
            alt="Chocolate milkshake with whipped cream"
            fill
            sizes="(max-width: 640px) 50vw, 360px"
            className="grade object-cover"
          />
        </div>
        <figcaption className="lid-label px-4 py-3">
          Saucy shakes, crepes and waffles
        </figcaption>
      </figure>
    </div>
  );
}

/* Real items, real Uber Eats prices only. The Nashville ships without a
 * number because none is verified: the line is designed, not broken. */
const DISHES: Dish[] = [
  {
    name: "JERK CHICKEN PLATTER",
    price: "$16.20",
    line: "Charred on the drum, rice and peas, plantains. Rated 100 percent on Uber Eats.",
    img: "/img/jerk-platter.jpg",
    alt: "Jerk chicken platter with rice and peas and fried plantains",
    dye: "#7a1f06",
  },
  {
    name: "SAUCY WINGS",
    price: "$12.99",
    priceSub: "6 pc · 12 for $15.50",
    line: "Tossed wet, finished sticky. Pick your cup, we pour heavy.",
    img: "/img/wings-dipcups.jpg",
    alt: "Sticky glazed wings on a board with three sauce cups",
    dye: "#e8230d",
    deepGrade: true,
  },
  {
    name: "NASHVILLE HOT CHICKEN",
    priceNote: "huge, crispy, juicy. ask for today's price when you call.",
    line: "The sandwich the reviews keep using the word huge about.",
    img: "/img/nashville-macro.jpg",
    alt: "Crispy fried chicken sandwich with slaw and pickles up close",
    dye: "#ff5400",
    tall: true,
    breakout: true,
  },
  {
    name: "DOUBLE SMASHBURGER",
    price: "$10.99",
    line: "Two patties pressed loud, cheese run all the way to the edge.",
    img: "/img/smash-double.jpg",
    alt: "Double smashburger with draped cheese on wrap paper",
    dye: "#e8230d",
  },
  {
    name: "BACONATOR",
    price: "$9.99",
    line: "The heavy hitter off the griddle. Halal, like everything else here.",
    img: "/img/flame-patty.jpg",
    alt: "Burger patty searing over open flame",
    dye: "#ff5400",
  },
  {
    name: "LOADED JERK CHICKEN FRIES",
    price: "$15.00",
    line: "A platter pretending to be a side. Bring a friend or do not.",
    img: "/img/fries-basket.jpg",
    alt: "Fry basket loaded with jerk chicken and cheese sauce",
    dye: "#7a1f06",
    tall: true,
  },
];

export default function Lineup() {
  return (
    <section id="lineup" aria-label="The lineup" className="relative px-4 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-center gap-3 px-2 sm:mb-14">
          <IconLadle className="h-7 w-7 text-[var(--text)]" />
          <h2 className="font-display text-[clamp(34px,8vw,64px)] leading-none">
            THE LINEUP
          </h2>
        </div>
        <div className="flex flex-col gap-8 sm:gap-12">
          {DISHES.map((d, i) => (
            <MenuPanel key={d.name} dish={d} flip={i % 2 === 1} />
          ))}
        </div>
        <p className="lid-label mx-auto mt-12 max-w-2xl text-center text-[16px] leading-relaxed sm:mt-16">
          and the board keeps going: gyros, philly cheesesteaks, heroes, lamb and
          steak and seafood platters. crepes, waffles and Saucy shakes on the
          sweet side. breakfast plates from 7 AM to 4 PM. if you want it sauced,
          say so.
        </p>
        <SweetSide />
      </div>
    </section>
  );
}
