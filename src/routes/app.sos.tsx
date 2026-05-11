import { createFileRoute, Link } from "@tanstack/react-router";
import { Flashlight, Mic, Phone, PhoneCall, Share2, ShieldAlert, X } from "lucide-react";

export const Route = createFileRoute("/app/sos")({
  head: () => ({ meta: [{ title: "Emergency SOS — SafeSphere" }] }),
  component: SOS,
});

function SOS() {
  return (
    <main className="relative min-h-screen overflow-hidden px-5 pt-6">
      {/* Red ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 60% at 50% 30%, oklch(0.66 0.24 18 / 0.25) 0%, transparent 70%)",
        }}
      />

      <header className="relative flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-5 w-5" style={{ color: "var(--danger)" }} />
          <h1 className="font-display text-lg font-bold">Emergency Mode</h1>
        </div>
        <Link
          to="/app"
          className="glass grid h-9 w-9 place-items-center rounded-xl"
        >
          <X className="h-4 w-4" />
        </Link>
      </header>

      <p className="relative mt-4 text-sm text-muted-foreground">
        Hold the SOS button for 3 seconds to alert emergency services and your
        trusted contacts with your live location.
      </p>

      {/* SOS button */}
      <div className="relative mt-12 flex flex-col items-center">
        <div className="relative h-72 w-72">
          <span
            className="absolute inset-0 rounded-full animate-pulse-ring"
            style={{ background: "oklch(0.66 0.24 18 / 0.4)" }}
          />
          <span
            className="absolute inset-6 rounded-full animate-pulse-ring"
            style={{ background: "oklch(0.66 0.24 18 / 0.5)", animationDelay: "0.6s" }}
          />
          <button
            className="absolute inset-12 rounded-full bg-gradient-danger glow-danger transition active:scale-95"
            style={{ boxShadow: "0 0 80px var(--danger), inset 0 0 40px oklch(1 0 0 / 0.15)" }}
          >
            <span className="font-display text-4xl font-black tracking-widest text-primary-foreground">
              SOS
            </span>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-primary-foreground/80">
              Hold to activate
            </p>
          </button>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          Auto-activates in <span className="font-bold text-foreground">3s</span> if movement stops
        </p>
      </div>

      {/* Quick actions */}
      <section className="relative mt-10 grid grid-cols-2 gap-3">
        <Action icon={Share2} label="Share live location" />
        <Action icon={PhoneCall} label="Fake call" />
        <Action icon={Mic} label="Audio recording" />
        <Action icon={Flashlight} label="Strobe flashlight" />
      </section>

      {/* Direct call */}
      <button className="relative mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-primary px-6 py-4 font-semibold text-primary-foreground glow-primary">
        <Phone className="h-4 w-4" />
        Call local emergency · 999
      </button>
    </main>
  );
}

function Action({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  label: string;
}) {
  return (
    <button className="glass flex flex-col items-start gap-2 rounded-2xl p-4 text-left transition hover:bg-white/5">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/5">
        <Icon className="h-4 w-4" style={{ color: "var(--neon)" }} />
      </div>
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
}
