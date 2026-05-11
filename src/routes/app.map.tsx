import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, Layers, Locate, Navigation, Search, Siren } from "lucide-react";

export const Route = createFileRoute("/app/map")({
  head: () => ({
    meta: [
      { title: "Live Safety Map — SafeSphere" },
      { name: "description", content: "Real-time safety map and geo-fencing." },
    ],
  }),
  component: MapScreen,
});

function MapScreen() {
  return (
    <main className="relative h-screen w-full">
      {/* Stylized map */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 30% 30%, oklch(0.22 0.05 260) 0%, oklch(0.12 0.04 265) 60%, oklch(0.09 0.04 265) 100%)",
          }}
        />
        <svg className="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="oklch(0.78 0.18 230 / 0.12)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="400" height="800" fill="url(#grid)" />
          {/* Roads */}
          <path d="M0,180 Q150,160 220,260 T400,360" stroke="oklch(0.78 0.18 230 / 0.5)" strokeWidth="3" fill="none" />
          <path d="M40,0 L120,300 L260,500 L320,800" stroke="oklch(0.62 0.21 295 / 0.4)" strokeWidth="2" fill="none" />
          <path d="M400,100 Q260,200 220,400 T120,800" stroke="oklch(0.78 0.18 230 / 0.3)" strokeWidth="2" fill="none" />
          {/* Recommended route */}
          <path
            d="M200,500 Q160,400 220,320 T280,160"
            stroke="var(--neon)"
            strokeWidth="3"
            strokeDasharray="6 6"
            fill="none"
            style={{ filter: "drop-shadow(0 0 6px var(--neon))" }}
          />
        </svg>

        {/* Risk zone (pulsing) */}
        <div className="absolute left-[18%] top-[28%]">
          <div className="relative h-24 w-24">
            <span className="absolute inset-0 rounded-full bg-danger/30 animate-pulse-ring" style={{ background: "oklch(0.66 0.24 18 / 0.3)" }} />
            <span className="absolute inset-0 rounded-full bg-danger/40" style={{ background: "oklch(0.66 0.24 18 / 0.4)" }} />
            <span className="absolute inset-3 rounded-full glow-danger" style={{ background: "var(--danger)" }} />
          </div>
        </div>

        {/* Safe zone */}
        <div className="absolute right-[15%] top-[55%]">
          <div className="h-32 w-32 rounded-full" style={{ background: "radial-gradient(circle, oklch(0.78 0.19 160 / 0.35) 0%, transparent 70%)" }} />
        </div>

        {/* Markers */}
        <Marker x="50%" y="62%" color="var(--neon)" label="You" pulse />
        <Marker x="36%" y="40%" color="var(--danger)" label="Risk" />
        <Marker x="72%" y="48%" color="var(--safe)" label="Hospital" />
        <Marker x="60%" y="72%" color="var(--purple-glow)" label="Police" />
        <Marker x="78%" y="30%" color="var(--cyan-soft)" label="Hotspot" />
      </div>

      {/* Top search bar */}
      <div className="absolute left-4 right-4 top-6 z-10">
        <div className="glass-strong flex items-center gap-3 rounded-2xl px-4 py-3">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Search places, safe zones…"
            className="flex-1 bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none"
          />
          <button className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-primary">
            <Layers className="h-4 w-4 text-primary-foreground" />
          </button>
        </div>
      </div>

      {/* Risk warning popup */}
      <div className="absolute left-4 right-4 top-24 z-10 animate-fade-up">
        <div className="glass-strong flex items-start gap-3 rounded-2xl border border-danger/40 p-4" style={{ borderColor: "oklch(0.66 0.24 18 / 0.4)" }}>
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-danger glow-danger">
            <AlertTriangle className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold">High-risk zone 320m ahead</p>
            <p className="text-xs text-muted-foreground">
              AI suggests rerouting via Marina Promenade — safer & 4 min faster.
            </p>
            <button className="mt-2 rounded-xl bg-gradient-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
              Reroute now
            </button>
          </div>
        </div>
      </div>

      {/* Floating actions */}
      <div className="absolute bottom-44 right-4 z-10 flex flex-col gap-3">
        <button className="glass-strong grid h-12 w-12 place-items-center rounded-2xl">
          <Navigation className="h-5 w-5 text-foreground" />
        </button>
        <button className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-primary glow-primary">
          <Locate className="h-5 w-5 text-primary-foreground" />
        </button>
      </div>

      {/* SOS */}
      <Link
        to="/app/sos"
        className="absolute bottom-44 left-4 z-10 flex items-center gap-2 rounded-2xl bg-gradient-danger px-4 py-3 text-sm font-bold text-primary-foreground glow-danger"
      >
        <Siren className="h-4 w-4 animate-pulse" />
        SOS
      </Link>
    </main>
  );
}

function Marker({
  x,
  y,
  color,
  label,
  pulse,
}: {
  x: string;
  y: string;
  color: string;
  label: string;
  pulse?: boolean;
}) {
  return (
    <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: x, top: y }}>
      <div className="relative">
        {pulse && (
          <span
            className="absolute inset-0 rounded-full animate-pulse-ring"
            style={{ background: color, opacity: 0.4 }}
          />
        )}
        <div
          className="relative h-4 w-4 rounded-full ring-2 ring-background"
          style={{ background: color, boxShadow: `0 0 14px ${color}` }}
        />
      </div>
      <span className="mt-1 block whitespace-nowrap text-[10px] font-medium text-foreground/80">
        {label}
      </span>
    </div>
  );
}
