import { Link, useLocation } from "@tanstack/react-router";
import { Home, Map, Sparkles, Bell, User } from "lucide-react";

const tabs = [
  { to: "/app", label: "Home", icon: Home, exact: true },
  { to: "/app/map", label: "Map", icon: Map, exact: false },
  { to: "/app/assistant", label: "AI", icon: Sparkles, exact: false },
  { to: "/app/alerts", label: "Alerts", icon: Bell, exact: false },
  { to: "/app/profile", label: "Profile", icon: User, exact: false },
] as const;

export function BottomNav() {
  const { pathname } = useLocation();
  return (
    <nav className="fixed bottom-4 left-1/2 z-50 w-[min(94%,420px)] -translate-x-1/2">
      <div className="glass-strong relative flex items-center justify-between rounded-3xl px-2 py-2 shadow-[0_10px_40px_oklch(0_0_0/0.5)]">
        {tabs.map((t) => {
          const active = t.exact ? pathname === t.to : pathname.startsWith(t.to);
          const Icon = t.icon;
          return (
            <Link
              key={t.to}
              to={t.to}
              className="relative flex flex-1 flex-col items-center gap-0.5 rounded-2xl px-2 py-2 transition-all"
            >
              {active && (
                <span className="absolute inset-0 rounded-2xl bg-gradient-primary opacity-20 glow-primary" />
              )}
              <Icon
                className={`relative h-5 w-5 transition-colors ${
                  active ? "text-neon" : "text-muted-foreground"
                }`}
                style={active ? { color: "var(--neon)" } : undefined}
              />
              <span
                className={`relative text-[10px] font-medium transition-colors ${
                  active ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {t.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
