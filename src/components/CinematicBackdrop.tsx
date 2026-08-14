const POSTER_SEEDS = [
  "iron-man", "parasite", "your-name", "baahubali", "sherlock", "aot",
  "inception", "rrr", "squid-game", "spirited-away", "peaky-blinders", "one-piece",
  "breaking-bad", "knives-out", "oldboy", "toy-story", "dangal", "kgf",
];

const poster = (seed: string) => `https://picsum.photos/seed/${seed}/300/450`;

/**
 * A cinematic backdrop: a slowly drifting wall of posters behind a dark
 * scrim, a soft rotating spotlight, and a marquee light strip along the
 * top edge. Used behind the Login / Register experience.
 */
export const CinematicBackdrop = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden bg-void">
    {/* Poster wall */}
    <div className="absolute inset-0 grid grid-cols-6 gap-2 opacity-30 [animation:rise_1.2s_ease-out]">
      {Array.from({ length: 3 }).flatMap((_, row) =>
        POSTER_SEEDS.map((seed, i) => (
          <div
            key={`${row}-${seed}`}
            className="aspect-[2/3] overflow-hidden rounded-md"
            style={{
              transform: `translateY(${row % 2 === 0 ? "-6%" : "6%"})`,
            }}
          >
            <img src={poster(`${seed}-${row}`)} alt="" className="h-full w-full object-cover" />
          </div>
        ))
      )}
    </div>

    {/* Dark cinematic scrim */}
    <div
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(120% 90% at 20% 15%, rgba(11,10,12,0.35) 0%, rgba(11,10,12,0.88) 55%, rgba(11,10,12,0.98) 100%)",
      }}
    />

    {/* Slow rotating spotlight glow */}
    <div
      className="absolute -top-1/2 left-1/2 h-[140%] w-[140%] -translate-x-1/2 animate-[spin_28s_linear_infinite] opacity-40"
      style={{
        background:
          "conic-gradient(from 0deg, transparent 0deg, rgba(232,169,59,0.18) 40deg, transparent 90deg, transparent 360deg)",
      }}
    />

    {/* Marquee light strip */}
    <div className="absolute inset-x-0 top-0 flex justify-center gap-3 py-3">
      {Array.from({ length: 24 }).map((_, i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-gold animate-marquee"
          style={{ animationDelay: `${(i % 6) * 0.15}s` }}
        />
      ))}
    </div>

    {/* Film grain */}
    <svg className="absolute inset-0 h-full w-full opacity-[0.05] mix-blend-overlay">
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain)" />
    </svg>
  </div>
);
