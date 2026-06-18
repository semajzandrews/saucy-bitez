/* The Six Points corridor at 2 AM, drawn in the bench line language:
 * a row of dark storefront elevations, one window flooded with light,
 * one steam wisp rising. No clock anywhere: the story is spatial. */
export default function AvenueLights() {
  return (
    <figure className="mx-auto w-full max-w-3xl">
      <svg
        viewBox="0 0 360 120"
        className="w-full"
        role="img"
        aria-label="A drawn row of dark storefronts on Bloomfield Avenue with one window still glowing: Saucy Bitez"
      >
        <g stroke="rgba(238,240,236,0.34)" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* sidewalk */}
          <path d="M6 104h348" />
          {/* dark storefronts */}
          <path d="M14 104V52h44v52M22 62h28v24H22ZM36 86v18" />
          <path d="M66 104V44h52v60M74 54h36v30H74ZM90 84v20" />
          <path d="M236 104V48h48v56M244 58h32v26h-32ZM258 84v20" />
          <path d="M292 104V56h50v48M300 64h34v22h-34ZM314 86v18" />
          {/* awnings, dark */}
          <path d="M12 52h48l-4 8H16ZM64 44h56l-4 8H68ZM234 48h52l-4 8h-44ZM290 56h54l-4 8h-46Z" />
        </g>
        {/* the lit one: 563 */}
        <g>
          <rect x="128" y="38" width="98" height="66" fill="none" stroke="rgba(238,240,236,0.7)" strokeWidth="1.4" />
          <rect x="136" y="50" width="62" height="34" fill="url(#winglow)" stroke="#ffb24a" strokeWidth="1.2" />
          {/* counter line + bottles in the window */}
          <g stroke="#7a1f06" strokeWidth="1.4" strokeLinecap="round">
            <path d="M140 76h54" />
            <path d="M148 76v-9m8 9v-12m8 12v-8" stroke="#e8230d" />
          </g>
          {/* door with a drip of light under it */}
          <rect x="204" y="58" width="16" height="46" fill="none" stroke="rgba(238,240,236,0.7)" strokeWidth="1.2" />
          <path d="M212 104c0-3 2-5 4-8 2 3 4 5 4 8a4 4 0 0 1-8 0Z" fill="#ff5400" opacity="0.9" />
          {/* steam wisp */}
          <path
            d="M168 44c-3-4-1-7 1-9s3-5 1-8"
            fill="none"
            stroke="rgba(238,240,236,0.55)"
            strokeWidth="1.3"
            strokeLinecap="round"
            style={{ animation: "steamRise 4.6s ease-out infinite", transformOrigin: "168px 44px" }}
          />
          {/* glow pool on the sidewalk */}
          <ellipse cx="177" cy="106" rx="52" ry="5" fill="url(#poolglow)" />
        </g>
        <defs>
          <linearGradient id="winglow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffb24a" stopOpacity="0.85" />
            <stop offset="1" stopColor="#ff5400" stopOpacity="0.55" />
          </linearGradient>
          <radialGradient id="poolglow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ff5400" stopOpacity="0.35" />
            <stop offset="1" stopColor="#ff5400" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
      <figcaption className="lid-label mt-2 text-center">
        563 Bloomfield Ave. the last light on.
      </figcaption>
    </figure>
  );
}
