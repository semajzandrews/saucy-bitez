import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "Saucy Bitez. Halal, open til 3 AM, home of bold bites and next-level sauces. Bloomfield NJ.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* The share poster: the signature moment frozen. Drenched wordmark on smoked
 * char, one glaze drip falling off the Y, the window-glow band up top. */
export default async function OG() {
  const dir = join(process.cwd(), "public", "fonts");
  const [tanker, author, nippo, heroJpg] = await Promise.all([
    readFile(join(dir, "tanker-400.ttf")),
    readFile(join(dir, "author-400.ttf")),
    readFile(join(dir, "nippo-700.ttf")),
    readFile(join(process.cwd(), "public", "img", "hero-cascade.jpg")),
  ]);
  const heroSrc = `data:image/jpeg;base64,${heroJpg.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#0e1012",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        {/* the cascade bleeding in from the right */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={heroSrc}
          alt=""
          width={520}
          height={630}
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            width: 520,
            height: 630,
            objectFit: "cover",
            filter: "saturate(1.05) brightness(0.85)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            width: 560,
            height: 630,
            background:
              "linear-gradient(90deg, #0e1012 0%, rgba(14,16,18,0.55) 30%, rgba(14,16,18,0.08) 75%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 64,
            background:
              "linear-gradient(180deg, rgba(255,140,40,0.18), rgba(255,84,0,0))",
          }}
        />
        <div
          style={{
            fontFamily: "Tanker",
            fontSize: 188,
            lineHeight: 0.92,
            display: "flex",
            flexDirection: "column",
            backgroundImage:
              "linear-gradient(110deg, #7a1f06, #e8230d 38%, #ff5400 66%, #ffb24a 82%, #ff5400)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          <span>SAUCY</span>
          <span>BITEZ</span>
        </div>
        {/* the drip off the Y of SAUCY */}
        <div
          style={{
            position: "absolute",
            left: 430,
            top: 236,
            width: 15,
            height: 96,
            borderRadius: "0 0 10px 10px",
            background: "linear-gradient(180deg, #e8230d, #ff5400)",
          }}
        />
        <div
          style={{
            marginTop: 42,
            fontFamily: "Author",
            fontSize: 34,
            color: "#eef0ec",
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <span>halal</span>
          <div style={{ width: 12, height: 12, borderRadius: 8, background: "#ff5400" }} />
          <span>open til 3 AM</span>
          <div style={{ width: 12, height: 12, borderRadius: 8, background: "#ff5400" }} />
          <span>bloomfield nj</span>
        </div>
        <div
          style={{
            marginTop: 22,
            fontFamily: "Nippo",
            fontSize: 44,
            color: "#e8230d",
            display: "flex",
          }}
        >
          (973) 337-8632
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Tanker", data: tanker, weight: 400, style: "normal" },
        { name: "Author", data: author, weight: 400, style: "normal" },
        { name: "Nippo", data: nippo, weight: 700, style: "normal" },
      ],
    }
  );
}
