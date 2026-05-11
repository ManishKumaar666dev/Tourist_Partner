interface Props {
  score: number; // 0-100
  label?: string;
}

export function SafetyMeter({ score, label = "Travel Safety Meter" }: Props) {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color =
    score >= 75 ? "var(--safe)" : score >= 45 ? "var(--warn)" : "var(--danger)";
  const status = score >= 75 ? "Safe" : score >= 45 ? "Moderate" : "High Risk";

  return (
    <div className="glass relative flex flex-col items-center justify-center rounded-3xl p-6">
      <div className="absolute inset-0 rounded-3xl grid-bg opacity-30" />
      <div className="relative">
        <svg width="180" height="180" className="-rotate-90">
          <defs>
            <linearGradient id="meterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--neon)" />
              <stop offset="100%" stopColor={color} />
            </linearGradient>
          </defs>
          <circle
            cx="90"
            cy="90"
            r={radius}
            stroke="oklch(1 0 0 / 0.08)"
            strokeWidth="10"
            fill="none"
          />
          <circle
            cx="90"
            cy="90"
            r={radius}
            stroke="url(#meterGrad)"
            strokeWidth="10"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{
              filter: `drop-shadow(0 0 8px ${color})`,
              transition: "stroke-dashoffset 1s ease-out",
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-5xl font-bold gradient-text">
            {score}
          </span>
          <span className="text-xs uppercase tracking-widest text-muted-foreground">
            {status}
          </span>
        </div>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
