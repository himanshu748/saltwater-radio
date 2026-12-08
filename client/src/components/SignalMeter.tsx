interface Props {
  value: number;
}

const LEVELS = [
  { max: 15, label: "Dead air" },
  { max: 30, label: "Faint" },
  { max: 50, label: "Steady" },
  { max: 75, label: "Strong" },
  { max: 101, label: "Clear" },
];

export function SignalMeter({ value }: Props) {
  const level = LEVELS.find((l) => value < l.max) ?? LEVELS[LEVELS.length - 1];
  const ticks = Array.from({ length: 24 });

  return (
    <div className="w-44 sm:w-64" aria-label={`Signal strength: ${level.label}`} role="img">
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="font-mono text-[9px] uppercase tracking-[0.34em] text-[#ece5d8]/50">Signal</span>
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#f2a65a]/80">{level.label}</span>
      </div>
      <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/8">
        <div className="signal-bar absolute inset-y-0 left-0 rounded-full" style={{ width: `${value}%` }} />
      </div>
      <div className="mt-1 flex justify-between">
        {ticks.map((_, i) => (
          <span key={i} className={`h-1 w-px ${i % 6 === 0 ? "bg-white/25" : "bg-white/10"}`} />
        ))}
      </div>
    </div>
  );
}
