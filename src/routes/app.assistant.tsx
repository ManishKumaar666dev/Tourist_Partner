import { createFileRoute } from "@tanstack/react-router";
import { Mic, Send, Sparkles } from "lucide-react";

export const Route = createFileRoute("/app/assistant")({
  head: () => ({
    meta: [{ title: "AI Assistant — SafeSphere" }],
  }),
  component: Assistant,
});

const messages = [
  { role: "ai", text: "Hi Aria — I'm watching over your trip. What's on your mind?" },
  { role: "user", text: "Is the riverside walk safe after 10 PM?" },
  {
    role: "ai",
    text: "The riverside is generally safe until ~11 PM with steady foot traffic and CCTV coverage. After that, I'd recommend the Marina Promenade — better lighting and a police post nearby.",
  },
];

const prompts = [
  "Find safest nearby hotel",
  "Nearest emergency service",
  "Plan a safe night route",
  "Local scams to avoid",
];

function Assistant() {
  return (
    <main className="px-5 pt-8">
      <header className="flex items-center gap-3">
        <div className="relative">
          <div
            className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-primary animate-float glow-purple"
          >
            <Sparkles className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-safe ring-2 ring-background" style={{ background: "var(--safe)" }} />
        </div>
        <div>
          <h1 className="font-display text-xl font-bold">SafeSphere AI</h1>
          <p className="text-xs text-muted-foreground">
            Always learning · Always watching
          </p>
        </div>
      </header>

      {/* Chat */}
      <section className="mt-6 space-y-3">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[85%] animate-fade-up rounded-2xl px-4 py-3 text-sm ${
              m.role === "user"
                ? "ml-auto bg-gradient-primary text-primary-foreground glow-primary"
                : "glass"
            }`}
          >
            {m.text}
          </div>
        ))}
        <div className="glass inline-flex items-center gap-1 rounded-2xl px-4 py-3">
          <Dot delay="0ms" />
          <Dot delay="150ms" />
          <Dot delay="300ms" />
        </div>
      </section>

      {/* Suggestions */}
      <section className="mt-6">
        <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
          Try asking
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {prompts.map((p) => (
            <button
              key={p}
              className="glass rounded-full px-3 py-1.5 text-xs font-medium hover:bg-white/5"
            >
              {p}
            </button>
          ))}
        </div>
      </section>

      {/* Composer */}
      <div className="fixed bottom-24 left-1/2 z-40 w-[min(94%,420px)] -translate-x-1/2 px-1">
        <div className="glass-strong flex items-center gap-2 rounded-2xl p-2">
          <input
            placeholder="Ask anything about your trip…"
            className="flex-1 bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none"
          />
          <button className="grid h-10 w-10 place-items-center rounded-xl bg-white/5">
            <Mic className="h-4 w-4" />
          </button>
          <button className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary glow-primary">
            <Send className="h-4 w-4 text-primary-foreground" />
          </button>
        </div>
      </div>
    </main>
  );
}

function Dot({ delay }: { delay: string }) {
  return (
    <span
      className="h-2 w-2 animate-bounce rounded-full"
      style={{ background: "var(--neon)", animationDelay: delay }}
    />
  );
}
