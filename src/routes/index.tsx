import { createFileRoute, Link } from "@tanstack/react-router";
import { Shield, Sparkles, MapPin, Siren, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SafeSphere — AI-Powered Tourist Safety" },
      {
        name: "description",
        content:
          "SafeSphere keeps modern travelers protected with AI safety monitoring, geo-fencing, and instant emergency response.",
      },
      { property: "og:title", content: "SafeSphere — AI-Powered Tourist Safety" },
      {
        property: "og:description",
        content: "SafeSphere keeps modern travelers protected with AI safety monitoring, geo-fencing, and instant emergency response.",
      },
    ],
  }),
  component: Onboarding,
});

const slides = [
  {
    icon: Shield,
    title: "Real-time protection",
    desc: "AI-driven monitoring keeps watch over every step of your journey.",
  },
  {
    icon: MapPin,
    title: "Smart geo-fencing",
    desc: "Get instant alerts when you approach high-risk zones.",
  },
  {
    icon: Sparkles,
    title: "AI travel assistant",
    desc: "Local safety advice, smart routing, and answers — anytime.",
  },
  {
    icon: Siren,
    title: "Instant emergency SOS",
    desc: "One tap shares your live location with trusted contacts.",
  },
];

function Onboarding() {
  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-md flex-col px-6 pb-10 pt-12">
      {/* Floating orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -left-20 top-20 h-64 w-64 rounded-full opacity-40 blur-3xl animate-orb"
          style={{ background: "var(--purple-glow)" }}
        />
        <div
          className="absolute -right-16 top-1/2 h-72 w-72 rounded-full opacity-30 blur-3xl animate-orb"
          style={{ background: "var(--neon)", animationDelay: "2s" }}
        />
      </div>

      <div className="relative flex items-center gap-2">
        <div className="relative grid h-10 w-10 place-items-center rounded-2xl bg-gradient-primary glow-primary">
          <Shield className="h-5 w-5 text-primary-foreground" />
        </div>
        <span className="font-display text-xl font-bold tracking-tight">
          Safe<span className="gradient-text">Sphere</span>
        </span>
      </div>

      <section className="relative mt-12 animate-fade-up">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-muted-foreground">
          Welcome traveler
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-[1.05]">
          Protected, guided,
          <br />
          <span className="gradient-text">never alone.</span>
        </h1>
        <p className="mt-4 text-base text-muted-foreground">
          The AI safety companion built for modern travel — covering every
          corner, every moment.
        </p>
      </section>

      <section className="relative mt-10 grid grid-cols-1 gap-3">
        {slides.map((s, i) => {
          const Icon = s.icon;
          return (
            <div
              key={s.title}
              className="glass animate-fade-up flex items-start gap-4 rounded-2xl p-4"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl"
                style={{
                  background: "var(--gradient-primary)",
                  boxShadow: "0 0 24px oklch(0.78 0.18 230 / 0.4)",
                }}
              >
                <Icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-sm font-semibold">{s.title}</h3>
                <p className="mt-0.5 text-xs text-muted-foreground">{s.desc}</p>
              </div>
            </div>
          );
        })}
      </section>

      <div className="relative mt-10 space-y-3">
        <Link
          to="/app"
          className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-primary px-6 py-4 font-semibold text-primary-foreground glow-primary transition-transform active:scale-[0.98]"
        >
          <span>Get Started</span>
          <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          <span
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"
          />
        </Link>
        <button className="glass w-full rounded-2xl px-6 py-3.5 text-sm font-medium text-foreground transition hover:bg-white/5">
          Sign in with Biometrics
        </button>
        <p className="pt-2 text-center text-xs text-muted-foreground">
          By continuing you agree to SafeSphere&rsquo;s safety terms.
        </p>
      </div>
    </main>
  );
}
