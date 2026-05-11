import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, CloudRain, Megaphone, ShieldAlert, Users } from "lucide-react";

export const Route = createFileRoute("/app/alerts")({
  head: () => ({ meta: [{ title: "Alerts — SafeSphere" }] }),
  component: Alerts,
});

const alerts = [
  {
    icon: ShieldAlert,
    color: "var(--danger)",
    tag: "High Risk",
    title: "Pickpocket reports near Bugis Street",
    time: "12 min ago",
    body: "Multiple traveler reports in the last hour. Stay alert and keep belongings secured.",
  },
  {
    icon: CloudRain,
    color: "var(--neon)",
    tag: "Weather",
    title: "Heavy rain expected 8 PM",
    time: "1 h ago",
    body: "Thunderstorm warning for the Marina district through midnight.",
  },
  {
    icon: Users,
    color: "var(--warn)",
    tag: "Crowd",
    title: "Festival crowd surge — Clarke Quay",
    time: "2 h ago",
    body: "Crowd density is rising sharply. Consider the alternate route via Boat Quay.",
  },
  {
    icon: Megaphone,
    color: "var(--purple-glow)",
    tag: "Advisory",
    title: "Embassy travel update issued",
    time: "Yesterday",
    body: "New advisory for travelers in the southern districts. Tap to read.",
  },
];

function Alerts() {
  return (
    <main className="px-5 pt-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold">Alerts</h1>
          <p className="text-xs text-muted-foreground">
            Live updates curated for your location
          </p>
        </div>
        <span className="rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider" style={{ background: "oklch(0.66 0.24 18 / 0.18)", color: "var(--danger)" }}>
          4 new
        </span>
      </header>

      {/* Filters */}
      <div className="mt-5 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {["All", "Safety", "Weather", "Community", "Advisory"].map((f, i) => (
          <button
            key={f}
            className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium ${
              i === 0
                ? "bg-gradient-primary text-primary-foreground glow-primary"
                : "glass"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Live banner */}
      <div className="glass mt-4 flex items-start gap-3 rounded-2xl border p-4" style={{ borderColor: "oklch(0.66 0.24 18 / 0.35)" }}>
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-danger glow-danger">
          <AlertTriangle className="h-5 w-5 text-primary-foreground" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold">Avoid Geylang Lor 23 tonight</p>
          <p className="text-xs text-muted-foreground">
            Community-reported incident · 18 travelers confirmed.
          </p>
        </div>
      </div>

      {/* List */}
      <section className="mt-4 space-y-3">
        {alerts.map((a, i) => {
          const Icon = a.icon;
          return (
            <div
              key={a.title}
              className="glass animate-fade-up rounded-2xl p-4"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                  style={{ background: `${a.color.replace(")", " / 0.18)")}`, color: a.color }}
                >
                  {a.tag}
                </span>
                <span className="text-[11px] text-muted-foreground">{a.time}</span>
              </div>
              <div className="mt-2 flex items-start gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl" style={{ background: `${a.color.replace(")", " / 0.15)")}` }}>
                  <Icon className="h-4 w-4" style={{ color: a.color }} />
                </div>
                <div>
                  <p className="text-sm font-semibold">{a.title}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{a.body}</p>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </main>
  );
}
