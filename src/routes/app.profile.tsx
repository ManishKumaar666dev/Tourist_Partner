import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ChevronRight,
  Globe,
  HeartPulse,
  Lock,
  Moon,
  QrCode,
  Settings2,
  Sparkles,
  UserCog,
} from "lucide-react";

export const Route = createFileRoute("/app/profile")({
  head: () => ({ meta: [{ title: "Profile — SafeSphere" }] }),
  component: Profile,
});

function Profile() {
  return (
    <main className="px-5 pt-8">
      {/* Identity card */}
      <section className="relative overflow-hidden rounded-3xl p-5 glass-strong">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl"
          style={{ background: "var(--purple-glow)", opacity: 0.4 }}
        />
        <div className="relative flex items-center gap-4">
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-primary text-2xl font-bold text-primary-foreground glow-primary">
            A
          </div>
          <div className="flex-1">
            <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              Verified Tourist
            </p>
            <h1 className="font-display text-xl font-bold">Aria Chen</h1>
            <p className="text-xs text-muted-foreground">USA · Passport ✓</p>
          </div>
          <div className="grid h-14 w-14 place-items-center rounded-xl bg-white/5">
            <QrCode className="h-7 w-7" style={{ color: "var(--cyan-soft)" }} />
          </div>
        </div>
        <div className="relative mt-5 grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
          <Stat label="Trust" value="98" />
          <Stat label="Trips" value="24" />
          <Stat label="Reports" value="7" />
        </div>
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px animate-scan"
          style={{ background: "linear-gradient(90deg, transparent, var(--neon), transparent)" }}
        />
      </section>

      {/* Modes */}
      <section className="mt-5 grid grid-cols-2 gap-3">
        <ModeCard
          title="Travel Alone"
          desc="Heightened monitoring"
          color="var(--neon)"
          active
        />
        <ModeCard
          title="Night Safety"
          desc="Auto-active 9 PM"
          color="var(--purple-glow)"
        />
        <ModeCard
          title="Women Safety"
          desc="Trusted contacts on standby"
          color="var(--danger)"
        />
        <ModeCard
          title="Offline Mode"
          desc="Emergency cache ready"
          color="var(--cyan-soft)"
        />
      </section>

      {/* Settings */}
      <section className="mt-5">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Settings
        </h2>
        <div className="glass mt-3 divide-y divide-white/5 rounded-2xl">
          <Row icon={Sparkles} label="AI sensitivity" value="Balanced" />
          <Row icon={Moon} label="Appearance" value="Dark" />
          <Row icon={Globe} label="Language" value="English" />
          <Row icon={HeartPulse} label="Medical info" value="Set" />
          <Row icon={UserCog} label="Emergency contacts" value="3" />
          <Row icon={Lock} label="Privacy & data" value="" />
          <Row icon={Settings2} label="App preferences" value="" />
        </div>

        <Link
          to="/"
          className="mt-4 block text-center text-xs font-medium text-muted-foreground"
        >
          Sign out
        </Link>
      </section>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center">
      <p className="font-display text-xl font-bold gradient-text">{value}</p>
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
    </div>
  );
}

function ModeCard({
  title,
  desc,
  color,
  active,
}: {
  title: string;
  desc: string;
  color: string;
  active?: boolean;
}) {
  return (
    <button className="glass relative overflow-hidden rounded-2xl p-4 text-left transition hover:bg-white/5">
      <span
        className="absolute -right-4 -top-4 h-16 w-16 rounded-full blur-2xl"
        style={{ background: color, opacity: 0.45 }}
      />
      <div className="relative flex items-center justify-between">
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ background: color, boxShadow: `0 0 10px ${color}` }}
        />
        {active && (
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider">
            On
          </span>
        )}
      </div>
      <p className="relative mt-3 text-sm font-semibold">{title}</p>
      <p className="relative text-[11px] text-muted-foreground">{desc}</p>
    </button>
  );
}

function Row({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <button className="flex w-full items-center gap-3 p-4 text-left transition hover:bg-white/5">
      <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/5">
        <Icon className="h-4 w-4" />
      </div>
      <span className="flex-1 text-sm">{label}</span>
      {value && (
        <span className="text-xs text-muted-foreground">{value}</span>
      )}
      <ChevronRight className="h-4 w-4 text-muted-foreground" />
    </button>
  );
}
