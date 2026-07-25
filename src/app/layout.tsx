import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const tanker = localFont({
  src: "../../public/fonts/tanker-400.woff2",
  variable: "--font-tanker",
  display: "swap",
  adjustFontFallback: "Arial",
});

const author = localFont({
  src: [
    { path: "../../public/fonts/author-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/author-500.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/author-700.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/author-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-author",
  display: "swap",
});

const nippo = localFont({
  src: [
    { path: "../../public/fonts/nippo-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/nippo-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-nippo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://saucy-bitez.vercel.app"),
  title: "Saucy Bitez · Bold Bites and Next-Level Sauces · Bloomfield NJ",
  description:
    "Halal certified, open until 2 or 3 AM most nights. Jerk chicken, saucy wings, smashburgers and house sauces at 563 Bloomfield Ave, Bloomfield NJ. Call (973) 337-8632.",
  openGraph: {
    title: "Saucy Bitez · Home of Bold Bites and Next-Level Sauces",
    description:
      "Halal. Open til 3 AM. Jerk chicken, saucy wings, smashburgers. 563 Bloomfield Ave, Bloomfield NJ.",
    locale: "en_US",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0e1012",
  width: "device-width",
  initialScale: 1,
};

/* Runs before paint: arms the settle-down reveals, and restores the sauce the
 * visitor poured in the hero so the order flow is dyed their colour with no
 * flash of the default. */
const armScript = `try{if(document.visibilityState!=="hidden"){document.documentElement.classList.add("reveal-armed")}setTimeout(function(){document.documentElement.classList.add("reveal-done")},2500);var d=sessionStorage.getItem("sb-dye");if(d&&/^#[0-9a-f]{6}$/i.test(d)){document.documentElement.style.setProperty("--dye",d)}}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${tanker.variable} ${author.variable} ${nippo.variable}`}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: armScript }} />
        {children}
      </body>
    </html>
  );
}
