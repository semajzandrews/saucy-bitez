/* Direct-ordering menu data for the /order demo. Prices mirror the live
 * lineup + JSON-LD menu on the homepage. NJ sales tax applied at checkout. */

export type MenuItem = {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  dye: string; // brand sauce color for the item accent
  /* Priced at the counter, not on the board. The number below is the running
   * estimate so the item can be ordered; the kitchen confirms at pickup and
   * every total carrying it is labeled an estimate. */
  marketPrice?: boolean;
};

export const NJ_TAX = 0.06625;
export const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });

export const CATEGORIES = ["Signature", "Off the Griddle", "Sides"] as const;

export const MENU: MenuItem[] = [
  {
    id: "jerk-platter",
    name: "Jerk Chicken Platter",
    price: 16.2,
    description:
      "Charred on the drum, rice and peas, plantains. Rated 100 percent on Uber Eats.",
    category: "Signature",
    dye: "#ff5400",
  },
  {
    id: "wings-6",
    name: "Saucy Wings · 6pc",
    price: 12.99,
    description: "Tossed wet, finished sticky. Pick your cup, we pour heavy.",
    category: "Signature",
    dye: "#e8230d",
  },
  {
    id: "wings-12",
    name: "Saucy Wings · 12pc",
    price: 15.5,
    description: "Double the drums, same heavy pour.",
    category: "Signature",
    dye: "#e8230d",
  },
  {
    id: "nashville",
    name: "Nashville Hot Chicken Sandwich",
    price: 13.5,
    description:
      "The sandwich the reviews keep using the word huge about. Crispy, juicy.",
    category: "Signature",
    dye: "#7a1f06",
    marketPrice: true,
  },
  {
    id: "smashburger",
    name: "Double Smashburger",
    price: 10.99,
    description: "Two patties pressed loud, cheese run all the way to the edge.",
    category: "Off the Griddle",
    dye: "#ffb24a",
  },
  {
    id: "baconator",
    name: "Baconator",
    price: 9.99,
    description: "The heavy hitter off the griddle. Halal, like everything else here.",
    category: "Off the Griddle",
    dye: "#e8230d",
  },
  {
    id: "jerk-fries",
    name: "Loaded Jerk Chicken Fries",
    price: 15.0,
    description: "A platter pretending to be a side. Bring a friend or do not.",
    category: "Sides",
    dye: "#ff5400",
  },
];
