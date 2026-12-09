// Piste da circuito stampato, usate come sfondo decorativo.
// Ogni pista ha un "impulso" luminoso che la percorre.

const piste = [
  "M0 70 H150 L190 110 H420 L470 60 H760",
  "M0 150 H90 L140 200 H330 L370 160 H560 L600 200 H760",
  "M0 260 H210 L250 220 H300",
  "M760 300 H600 L560 340 H380 L340 380 H120 L80 420 H0",
  "M760 420 H640 L600 460 H420",
  "M240 520 V450 L280 410 H330",
  "M520 0 V40 L560 80 V130",
];

const piazzole: Array<[number, number]> = [
  [300, 220],
  [420, 460],
  [330, 410],
  [560, 130],
  [150, 70],
  [600, 200],
];

export function Tracce({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 760 520"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g stroke="var(--primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {piste.map((d) => (
          <path key={d} d={d} opacity="0.16" />
        ))}
        {piste.map((d, i) => (
          <path
            key={`impulso-${d}`}
            d={d}
            opacity="0.9"
            className="pista-impulso"
            style={{ animationDelay: `${-i * 1.3}s`, animationDuration: `${6 + (i % 3) * 1.5}s` }}
          />
        ))}
      </g>
      <g stroke="var(--primary)" strokeWidth="1.5" fill="var(--background)">
        {piazzole.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="5" opacity="0.55" />
        ))}
      </g>
    </svg>
  );
}
