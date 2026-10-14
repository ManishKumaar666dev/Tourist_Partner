import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Bell, CloudSun, HeartPulse, MapPin, Phone, Shield, Sparkles, TrendingUp, Users } from "lucide-react";
import { useEffect, useRef, useState, type ComponentType } from "react";
import { SafetyMeter } from "@/components/SafetyMeter";
import templeImage from "@/assets/tamil-nadu-temple.jpg";
import homeImage from "@/assets/chettinad-courtyard.jpg";
import artsImage from "@/assets/tamil-arts-still-life.jpg";
import cuisineImage from "@/assets/tamil-cuisine.jpg";

export const Route = createFileRoute("/app/")({
  head: () => ({
    meta: [
      { title: "SafeSphere — Tamil Nadu heritage travel companion" },
      { name: "description", content: "A safer, more thoughtful way to journey through Tamil Nadu with SafeSphere." },
      { property: "og:title", content: "SafeSphere — Tamil Nadu heritage travel companion" },
      { property: "og:description", content: "A safer, more thoughtful way to journey through Tamil Nadu with SafeSphere." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const [Scene, setScene] = useState<ComponentType<{ progressRef: React.MutableRefObject<number> }> | null>(null);
  const journeyRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);

  useEffect(() => {
    let live = true;
    void import("@/components/HeritageScene").then(({ HeritageScene }) => {
      if (live) setScene(() => HeritageScene);
    });
    let dispose: (() => void) | undefined;
    void import("gsap/ScrollTrigger").then(async ({ ScrollTrigger }) => {
      const { gsap } = await import("gsap");
      gsap.registerPlugin(ScrollTrigger);
      const root = journeyRef.current;
      if (!live || !root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((section) => {
          gsap.fromTo(section, { y: 34, autoAlpha: 0.15 }, {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: { trigger: section, start: "top 88%", end: "top 52%", scrub: 0.7 },
          });
        });
        ScrollTrigger.create({
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => { progressRef.current = self.progress; },
        });
      }, root);
      dispose = () => ctx.revert();
    });
    return () => {
      live = false;
      dispose?.();
    };
  }, []);

  return (
    <main ref={journeyRef} className="pb-28">
      <section className="relative min-h-[min(760px,88svh)] overflow-hidden bg-sandstone" aria-label="Welcome to SafeSphere">
        <img src={templeImage} alt="Brihadeeswarar Temple courtyard in Thanjavur at golden hour" width={1536} height={1024} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="heritage-hero-overlay absolute inset-0" />
        <div className="relative mx-auto flex min-h-[min(760px,88svh)] max-w-[1440px] flex-col justify-end px-6 pb-16 pt-36 md:px-14 md:pb-24 lg:justify-center lg:pt-20">
          <div className="max-w-2xl" data-reveal>
            <p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-temple-red"><span className="h-px w-7 bg-temple-red" />A journey through Tamil Nadu</p>
            <h1 className="max-w-2xl text-5xl font-semibold leading-[1.03] text-ink sm:text-6xl lg:text-7xl">Travel deeply.<br /><span className="text-temple-red">Feel looked after.</span></h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-ink-soft">From ancient stone to living streets, find your way with a thoughtful companion beside you.</p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/app/map" className="inline-flex min-h-12 items-center gap-3 bg-temple-red px-5 py-3 text-sm font-semibold text-paper transition hover:bg-terracotta">Explore the map <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/app/assistant" className="inline-flex min-h-12 items-center gap-2 border border-ink/25 bg-paper/70 px-5 py-3 text-sm font-medium text-ink transition hover:bg-paper"><Sparkles className="h-4 w-4 text-bronze" />Ask your companion</Link>
            </div>
          </div>
          <a href="#journey" className="mt-14 inline-flex w-fit items-center gap-2 text-xs font-medium text-ink-soft"><ArrowDown className="h-4 w-4" />Scroll to begin</a>
        </div>
        <div className="absolute bottom-8 right-7 hidden items-center gap-3 border-l border-paper/70 pl-4 text-paper md:flex lg:right-14">
          <span className="font-display text-3xl">01</span><span className="text-xs leading-5">A safer journey,<br />one step at a time</span>
        </div>
      </section>

      <div id="journey" className="mx-auto max-w-[1440px] px-5 md:px-14">
        <section className="grid gap-10 border-b border-line py-16 md:grid-cols-[0.85fr_1.15fr] md:items-center md:py-24" data-reveal>
          <div>
            <Eyebrow>01 · Your journey</Eyebrow>
            <h2 className="mt-4 max-w-xl text-4xl font-semibold leading-tight text-ink md:text-5xl">Confidence for the road ahead.</h2>
            <p className="mt-5 max-w-lg leading-7 text-ink-soft">A quiet layer of awareness, so you can stay present in the places you came to see.</p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <SafetyMeter score={86} />
              <div className="min-w-[190px] border-l border-line pl-4">
                <p className="flex items-center gap-2 text-sm font-semibold text-ink"><MapPin className="h-4 w-4 text-temple-red" />Marina Bay, Singapore</p>
                <p className="mt-2 text-xs text-ink-soft">Updated just now · Connected</p>
                <p className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-deep-green"><span className="h-2 w-2 rounded-full bg-deep-green" />Live protection</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-5 border-y border-line py-6">
            <JourneyStat icon={Shield} label="AI Risk Level" value="Low" note="Steady conditions" />
            <JourneyStat icon={Users} label="Crowd Density" value="Moderate" note="Comfortable flow" />
            <JourneyStat icon={CloudSun} label="Weather" value="29° Clear" note="Good to explore" />
            <JourneyStat icon={TrendingUp} label="Safety Trend" value="+12% this wk" note="Improving locally" />
          </div>
        </section>

        <section className="grid gap-8 py-16 md:grid-cols-[1fr_0.9fr] md:items-center md:py-24" data-reveal>
          <div className="relative min-h-[330px] overflow-hidden md:min-h-[460px]">
            <img src={homeImage} alt="Sunlight crossing a Chettinad heritage home and inner courtyard" width={1536} height={1024} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="heritage-image-wash absolute inset-0" />
            <div className="absolute bottom-5 left-5 text-paper"><p className="text-xs uppercase tracking-[0.16em]">A place to pause</p><p className="mt-1 font-display text-xl">The Chettinad courtyard</p></div>
            <div className="heritage-kolam absolute right-4 top-4 h-16 w-16 rounded-full" />
          </div>
          <div>
            <Eyebrow>02 · Nearby safe places</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-ink md:text-5xl">Know where to turn.</h2>
            <p className="mt-4 leading-7 text-ink-soft">Trusted places nearby, ready when you need them.</p>
            <div className="mt-7 divide-y divide-line border-y border-line">
              {[{ name: "Tourist Police HQ", dist: "240m", tag: "Police" }, { name: "Raffles Hospital", dist: "0.8km", tag: "Medical" }, { name: "Marina Shelter", dist: "1.2km", tag: "Shelter" }].map((z) => (
                <div key={z.name} className="flex items-center justify-between gap-4 py-4">
                  <div><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-bronze">{z.tag}</p><p className="mt-1 font-semibold text-ink">{z.name}</p></div>
                  <div className="flex items-center gap-3"><span className="text-sm text-ink-soft">{z.dist}</span><Link to="/app/map" aria-label={`Navigate to ${z.name}`} className="grid h-9 w-9 place-items-center border border-line text-ink transition hover:border-temple-red hover:text-temple-red"><ArrowRight className="h-4 w-4" /></Link></div>
                </div>
              ))}
            </div>
            <Link to="/app/map" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-temple-red">Open safety map <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </section>

        <section className="grid gap-8 border-y border-line py-16 md:grid-cols-2 md:items-center md:py-24" data-reveal>
          <div className="relative min-h-[310px] overflow-hidden md:order-2 md:min-h-[420px]">
            <img src={artsImage} alt="Bronze Nataraja, veena and palm-leaf manuscript on silk" width={1536} height={1024} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="heritage-image-wash absolute inset-0" />
            <span className="absolute bottom-5 left-5 text-xs font-medium uppercase tracking-[0.16em] text-paper">Craft · memory · movement</span>
          </div>
          <div className="md:order-1">
            <Eyebrow>03 · The living archive</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-ink md:text-5xl">A culture carried forward.</h2>
            <p className="mt-5 max-w-lg leading-7 text-ink-soft">Bronze, silk, and palm-leaf stories are part of the journey. Meet the artistry that gives every place its meaning.</p>
            <div className="mt-6 flex gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-bronze"><span>Thanjavur</span><span>·</span><span>Chettinad</span><span>·</span><span>Madurai</span></div>
          </div>
        </section>

        <section className="grid gap-8 py-16 md:grid-cols-[0.9fr_1.1fr] md:items-center md:py-24" data-reveal>
          <div className="relative min-h-[300px] overflow-hidden md:min-h-[420px]">
            <img src={cuisineImage} alt="Tamil Nadu vegetarian meal served on a banana leaf" width={1536} height={1024} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="heritage-image-wash absolute inset-0" />
            <span className="absolute bottom-5 left-5 text-xs font-medium uppercase tracking-[0.16em] text-paper">From the first idli to the last filter coffee</span>
          </div>
          <div>
            <Eyebrow>04 · At your own pace</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-ink md:text-5xl">Good journeys make room for wonder.</h2>
            <p className="mt-5 leading-7 text-ink-soft">Find local guidance, safer routes, and a little more ease between every discovery.</p>
            <Link to="/app/assistant" className="mt-7 inline-flex min-h-12 items-center gap-3 bg-deep-green px-5 py-3 text-sm font-semibold text-paper transition hover:bg-bronze"><Sparkles className="h-4 w-4" />Ask SafeSphere AI <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </section>

        <section className="relative overflow-hidden bg-deep-green px-6 py-10 text-paper md:px-10" data-reveal>
          <div className="heritage-kolam pointer-events-none absolute right-4 top-2 h-32 w-32 rounded-full" />
          <div className="relative flex flex-wrap items-center justify-between gap-7">
            <div><Eyebrow light>05 · Here if you need us</Eyebrow><h2 className="mt-3 text-3xl font-semibold">Your people, close at hand.</h2></div>
            <Link to="/app/profile" className="inline-flex items-center gap-2 border border-paper/40 px-4 py-3 text-sm font-medium text-paper hover:bg-paper/10">Manage contacts <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="relative mt-8 grid gap-4 border-t border-paper/25 pt-5 sm:grid-cols-3">
            {[{ name: "Local Police", num: "999" }, { name: "Tourist Hotline", num: "1800-7368" }, { name: "Mom — Sarah", num: "+1 (415) 555 0184" }].map((contact) => (
              <a key={contact.name} href={`tel:${contact.num.replace(/[^+\d]/g, "")}`} className="flex items-center justify-between border-b border-paper/20 pb-3 text-paper sm:border-0"><span><span className="block text-sm font-semibold">{contact.name}</span><span className="mt-1 block text-xs text-paper/70">{contact.num}</span></span><Phone className="h-4 w-4" /></a>
            ))}
          </div>
        </section>
        <Link to="/app/alerts" className="mt-6 flex items-center justify-between border-b border-line py-5 text-sm font-medium text-ink"><span className="inline-flex items-center gap-2"><Bell className="h-4 w-4 text-temple-red" />See recent travel alerts</span><ArrowRight className="h-4 w-4" /></Link>
      </div>
    </main>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${light ? "text-turmeric" : "text-bronze"}`}>{children}</p>;
}

function JourneyStat({ icon: Icon, label, value, note }: { icon: ComponentType<{ className?: string }>; label: string; value: string; note: string }) {
  return <div className="border-b border-line pb-4"><div className="flex items-center gap-2 text-ink-soft"><Icon className="h-4 w-4 text-bronze" /><span className="text-xs">{label}</span></div><p className="mt-2 text-lg font-semibold text-ink">{value}</p><p className="mt-1 text-xs text-ink-soft">{note}</p></div>;
}