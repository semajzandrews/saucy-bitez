/* Section joints: the next panel's surface runs down into the previous one
 * through an uneven drip silhouette. Three gestures, rotated per joint so no
 * two adjacent boundaries repeat. Pure SVG, zero runtime cost. */

const PATHS = [
  "M0 0h360v6c-8 0-10 9-16 9s-7-7-14-7-8 14-16 14-9-11-18-11-10 6-19 6-10-16-20-16-11 8-22 8-12 12-24 12-13-9-26-9-14 5-28 5-15-13-30-13-16 7-32 7-17-5-35-5-19 10-38 10-12-6-22-6v-4Z",
  "M0 0h360v8c-12 0-14 6-26 6s-13-10-26-10-14 16-28 16-15-8-30-8-16 4-32 4-17-12-34-12-18 9-36 9-19-5-38-5-20 13-40 13-21-15-42-15-14 4-28 4v-2Z",
  "M0 0h360v4c-10 0-12 12-22 12s-11-8-22-8-12 6-24 6-13-12-26-12-14 18-28 18-15-14-30-14-16 6-32 6-17-4-34-4-18 8-36 8-19-12-38-12-20 6-40 6-9-2-18-2v0Z",
];

export default function DripEdge({
  color,
  variant = 0,
  flip = false,
}: {
  color: string;
  variant?: 0 | 1 | 2;
  flip?: boolean;
}) {
  return (
    <div aria-hidden className="relative -mb-px h-7 w-full overflow-hidden leading-none sm:h-9">
      <svg
        viewBox="0 0 360 24"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        style={flip ? { transform: "rotate(180deg)" } : undefined}
      >
        <path d={PATHS[variant]} fill={color} />
      </svg>
    </div>
  );
}
