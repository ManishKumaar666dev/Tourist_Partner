import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Bell,
  CloudSun,
  MapPin,
  Phone,
  Shield,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { SafetyMeter } from "@/components/SafetyMeter";

export const Route = createFileRoute("/app/")({
  head: () => ({
    meta: [
      { title: "Dashboard — SafeSphere" },
      { name: "description", content: "Your live safety dashboard." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  return (
    <main className="px-5 pt-8">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Good evening
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold">Aria Chen</h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="glass relative grid h-10 w-10 place-items-center rounded-2xl">
            <Bell className="h-4 w-4" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-danger glow-danger" />
          </button>
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-primary text-sm font-bold text-primary-foreground glow-primary">
            A
          </div>
        </div>
      </header>

      {/* Location pill */}
      <div className="glass mt-5 flex items-center justify-between rounded-2xl px-4 py-3">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-neon" style={{ color: "var(--neon)" }} />
          <div>
            <p className="text-sm font-medium">Marina Bay, Singapore</p>
            <p className="text-[11px] text-muted-foreground">
              Updated just now · Connected
            </p>
          </div>
        </div>
        <span className="rounded-full bg-safe/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-safe" style={{ background: "oklch(0.78 0.19 160 / 0.18)", color: "var(--safe)" }}>
          Live
        </span>
      </div>

      {/* Safety meter */}
      <div className="mt-5 animate-fade-up">
        <SafetyMeter score={86} />
      </div>

      {/* Quick stats */}
      <section className="mt-5 grid grid-cols-2 gap-3">
        <StatCard
          icon={Shield}
          label="AI Risk Level"
          value="Low"
          accent="var(--safe)"
        />
        <StatCard
          icon={Users}
          label="Crowd Density"
          value="Moderate"
          accent="var(--warn)"
        />
        <StatCard
          icon={CloudSun}
          label="Weather"
          value="29° Clear"
          accent="var(--neon)"
        />
        <StatCard
          icon={TrendingUp}
          label="Safety Trend"
          value="+12% this wk"
          accent="var(--purple-glow)"
        />
      </section>

      {/* Nearby safe zones */}
      <section className="mt-6">
        <SectionHeader title="Nearby safe zones" actionTo="/app/map" />
        <div className="mt-3 flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {[
            { name: "Tourist Police HQ", dist: "240m", tag: "Police" },
            { name: "Raffles Hospital", dist: "0.8km", tag: "Medical" },
            { name: "Marina Shelter", dist: "1.2km", tag: "Shelter" },
          ].map((z) => (
            <div
              key={z.name}
              className="glass min-w-[180px] rounded-2xl p-4"
            >
              <span className="text-[10px] font-semibold uppercase tracking-wider text-neon" style={{ color: "var(--neon)" }}>
                {z.tag}
              </span>
              <p className="mt-2 text-sm font-semibold">{z.name}</p>
              <p className="text-xs text-muted-foreground">{z.dist} away</p>
              <button className="mt-3 flex items-center gap-1 text-[11px] font-medium text-foreground/80">
                Navigate <span aria-hidden>→</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Emergency contacts */}
      <section className="mt-6">
        <SectionHeader title="Emergency contacts" />
        <div className="glass mt-3 divide-y divide-white/5 rounded-2xl">
          {[
            { name: "Local Police", num: "999" },
            { name: "Tourist Hotline", num: "1800-7368" },
            { name: "Mom — Sarah", num: "+1 (415) 555 0184" },
          ].map((c) => (
            <div key={c.name} className="flex items-center justify-between p-4">
              <div>
                <p className="text-sm font-medium">{c.name}</p>
                <p className="text-xs text-muted-foreground">{c.num}</p>
              </div>
              <button className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary glow-primary">
                <Phone className="h-4 w-4 text-primary-foreground" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* AI Tip */}
      <Link
        to="/app/assistant"
        className="glass mt-6 flex items-center gap-3 rounded-2xl p-4 transition hover:bg-white/5"
      >
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-primary glow-purple">
          <Sparkles className="h-5 w-5 text-primary-foreground" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold">Ask SafeSphere AI</p>
          <p className="text-xs text-muted-foreground">
            “Is the riverside walk safe after 10 PM?”
          </p>
        </div>
        <span className="text-muted-foreground">›</span>
      </Link>
    </main>
  );
}

function SectionHeader({
  title,
  actionTo,
}: {
  title: string;
  actionTo?: "/app/map" | "/app/alerts" | "/app/assistant";
}) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="font-display text-lg font-semibold">{title}</h2>
      {actionTo && (
        <Link
          to={actionTo}
          className="text-xs font-medium text-neon"
          style={{ color: "var(--neon)" }}
        >
          See all
        </Link>
      )}
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <div className="glass relative overflow-hidden rounded-2xl p-4">
      <div
        className="absolute -right-6 -top-6 h-20 w-20 rounded-full blur-2xl opacity-40"
        style={{ background: accent }}
      />
      <Icon className="h-4 w-4" style={{ color: accent }} />
      <p className="mt-2 text-[11px] uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 text-base font-semibold">{value}</p>
    </div>
  );
}
