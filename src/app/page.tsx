import Nav from "@/components/Nav";
import Hero from "@/components/hero/Hero";
import FourFacts from "@/components/FourFacts";
import Lineup from "@/components/Lineup";
import PourBand from "@/components/PourBand";
import LastLight from "@/components/LastLight";
import FindUs from "@/components/FindUs";
import Footer from "@/components/Footer";
import DripEdge from "@/components/DripEdge";
import OrderDock from "@/components/OrderDock";
import SmoothScroll from "@/components/SmoothScroll";

/* Restaurant schema with hours that cross midnight: opens 7 AM, closes 3 AM. */
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Saucy Bitez",
  slogan: "Home of bold bites and next-level sauces",
  telephone: "+19733378632",
  servesCuisine: ["Jerk Chicken", "Wings", "Burgers", "Halal", "American", "Caribbean"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "563 Bloomfield Ave",
    addressLocality: "Bloomfield",
    addressRegion: "NJ",
    postalCode: "07003",
    addressCountry: "US",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "07:00",
      closes: "02:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.5",
    reviewCount: "77",
  },
  hasMenuSection: {
    "@type": "MenuSection",
    name: "Signature",
    hasMenuItem: [
      { "@type": "MenuItem", name: "Jerk Chicken Platter", offers: { "@type": "Offer", price: "16.20", priceCurrency: "USD" } },
      { "@type": "MenuItem", name: "Saucy Wings 6pc", offers: { "@type": "Offer", price: "12.99", priceCurrency: "USD" } },
      { "@type": "MenuItem", name: "Saucy Wings 12pc", offers: { "@type": "Offer", price: "15.50", priceCurrency: "USD" } },
      { "@type": "MenuItem", name: "Nashville Hot Chicken Sandwich" },
      { "@type": "MenuItem", name: "Double Smashburger", offers: { "@type": "Offer", price: "10.99", priceCurrency: "USD" } },
      { "@type": "MenuItem", name: "Baconator", offers: { "@type": "Offer", price: "9.99", priceCurrency: "USD" } },
      { "@type": "MenuItem", name: "Loaded Jerk Chicken Fries", offers: { "@type": "Offer", price: "15.00", priceCurrency: "USD" } },
    ],
  },
  sameAs: [
    "https://www.instagram.com/saucybitezz",
    "https://www.tiktok.com/@saucybitezz",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <SmoothScroll />
      <Nav />
      <OrderDock />
      <main>
        <Hero />
        <FourFacts />
        <DripEdge color="#15181b" variant={0} flip />
        <div className="bg-[var(--surface)]">
          <Lineup />
        </div>
        <DripEdge color="#15181b" variant={1} />
        <PourBand />
        <DripEdge color="#0a0b0d" variant={2} flip />
        <LastLight />
        <DripEdge color="#0a0b0d" variant={0} />
        <FindUs />
      </main>
      <Footer />
    </>
  );
}
