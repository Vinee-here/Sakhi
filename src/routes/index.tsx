import { createFileRoute } from "@tanstack/react-router";
import { Feather, Heart, Mail, MapPin, Send, Sparkles } from "lucide-react";
import portrait from "@/assets/vini-portrait.jpg";
import pattern from "@/assets/celestial-bg.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "विनी सावंत · Vrindavan Soul" },
      { name: "description", content: "Personal landing page of विनी सावंत — devotee, storyteller, soul of Vrindavan." },
      { property: "og:title", content: "विनी सावंत · Vrindavan Soul" },
      { property: "og:description", content: "Personal landing page of विनी सावंत — devotee, storyteller, soul of Vrindavan." },
    ],
  }),
  component: Index,
});

function PeacockFeather({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 100 200" className={className} style={style} aria-hidden>
      <defs>
        <radialGradient id="eye" cx="50%" cy="35%">
          <stop offset="0%" stopColor="oklch(0.3 0.1 260)" />
          <stop offset="40%" stopColor="oklch(0.5 0.18 200)" />
          <stop offset="70%" stopColor="oklch(0.65 0.2 145)" />
          <stop offset="100%" stopColor="oklch(0.78 0.14 85)" />
        </radialGradient>
      </defs>
      <path d="M50 200 Q48 120 50 60" stroke="oklch(0.55 0.18 145)" strokeWidth="2" fill="none" />
      <ellipse cx="50" cy="55" rx="28" ry="40" fill="url(#eye)" opacity="0.9" />
      <ellipse cx="50" cy="50" rx="14" ry="22" fill="oklch(0.3 0.15 260)" />
      <ellipse cx="50" cy="48" rx="7" ry="11" fill="oklch(0.78 0.14 85)" />
      <g stroke="oklch(0.55 0.18 145)" strokeWidth="1" opacity="0.6">
        {Array.from({ length: 24 }).map((_, i) => {
          const a = (i / 24) * Math.PI - Math.PI / 2;
          const x = 50 + Math.cos(a) * 40;
          const y = 55 + Math.sin(a) * 55;
          return <line key={i} x1="50" y1="55" x2={x} y2={y} />;
        })}
      </g>
    </svg>
  );
}

function Index() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.success("राधे राधे! आपका संदेश मिल गया 🪷", {
      description: "I'll reply to you soon.",
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="min-h-screen overflow-x-hidden text-foreground relative">
      {/* Celestial watercolor background — fixed, drifts with page */}
      <div
        className="pointer-events-none fixed inset-0 -z-20 bg-cover bg-center opacity-70"
        style={{ backgroundImage: `url(${pattern})` }}
        aria-hidden
      />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-b from-background/40 via-background/20 to-background/70" aria-hidden />

      {/* Floating moon, lotus, nazar accents */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-20 -left-16 h-72 w-72 rounded-full bg-secondary/30 blur-3xl animate-float" />
        <div className="absolute top-1/2 -right-24 h-[26rem] w-[26rem] rounded-full bg-accent/20 blur-3xl animate-float" style={{ animationDelay: "2s" } as React.CSSProperties} />
        <div className="absolute -bottom-10 left-1/4 h-80 w-80 rounded-full bg-primary/15 blur-3xl animate-float" style={{ animationDelay: "1s" } as React.CSSProperties} />
        {/* deep blue moon */}
        <div className="absolute right-10 top-8 h-16 w-16 rounded-full bg-primary shadow-[0_0_60px_rgba(80,90,200,0.5)] opacity-70 animate-float" />
        {/* nazar dot */}
        <div className="absolute left-12 top-1/3 hidden h-6 w-6 rounded-full border-4 border-primary bg-background md:block animate-pulse">
          <div className="m-auto mt-[3px] h-2 w-2 rounded-full bg-primary" />
        </div>
      </div>

      {/* Nav */}
      <nav className="sticky top-0 z-40 backdrop-blur-md bg-background/60 border-b border-border/50">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 text-xl py-1">
            <Sparkles className="h-5 w-5 text-accent animate-pulse-glow rounded-full" />
            <span className="font-hero italic bg-divine bg-clip-text text-transparent font-bold leading-[1.4]">सखी</span>
          </div>
          <div className="hidden gap-8 text-sm md:flex">
            <a href="#hero" className="hover:text-accent transition-colors">Home</a>
            <a href="#about" className="hover:text-accent transition-colors">About</a>
            <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="hero" className="relative mx-auto max-w-6xl px-6 pt-16 pb-24 md:pt-24">
        <PeacockFeather className="pointer-events-none absolute -top-4 right-4 hidden h-64 w-32 opacity-30 animate-float md:block" />
        <PeacockFeather className="pointer-events-none absolute top-40 -left-6 hidden h-48 w-24 opacity-20 animate-float md:block" style={{ animationDelay: "1.5s" } as React.CSSProperties} />

        <div className="grid items-start gap-12 md:grid-cols-2">
          <div className="animate-fade-up md:pt-8">
            <h1 className="font-hero text-4xl font-bold leading-[1.4] pb-2 md:text-6xl">
              <span className="inline-block bg-divine bg-clip-text text-transparent pb-2">विनी सावंत</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              A devoted soul lost in the <span className="text-secondary font-semibold">melody of Krishna's flute</span> — painted in midnight blue, golden bhakti, and the eternal whisper of <em>हरे कृष्ण</em> 🪈
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-divine text-primary-foreground shadow-divine hover:scale-105 transition-transform">
                <a href="#contact"><Mail className="mr-2 h-4 w-4" /> Connect with me</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground">

                <a href="#about"><Feather className="mr-2 h-4 w-4" /> My Story</a>
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-secondary" /> Vrindavan at heart · India</span>
              <span className="h-4 w-px bg-border" />
              <span className="font-display italic">राधे राधे 🪈</span>
            </div>

          </div>

          <div className="relative animate-fade-up" style={{ animationDelay: "0.2s" } as React.CSSProperties}>
            <div className="absolute inset-0 -m-6 rounded-[2.5rem] bg-divine opacity-70 blur-2xl animate-pulse-glow" />
            <div className="relative overflow-hidden rounded-[2rem] border-4 border-gold shadow-divine">
              <img
                src={portrait}
                alt="Krishna portrait with peacock feather crown and golden flute"
                width={896}
                height={1152}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/80 to-transparent p-6">
                <div className="flex items-center gap-3 text-sm">
                  <span className="inline-block h-2 w-2 rounded-full bg-secondary animate-pulse" />
                  <span className="font-display text-foreground">"बंसी बजी, मन रमा"</span>
                </div>
              </div>
            </div>
            {/* floating chips */}
            <div className="absolute -right-4 top-8 rounded-2xl bg-card px-4 py-2 shadow-divine animate-float">
              🪈 <span className="ml-1 text-sm font-semibold">Bhakti</span>
            </div>
            <div className="absolute -left-4 bottom-12 rounded-2xl bg-card px-4 py-2 shadow-divine animate-float" style={{ animationDelay: "1s" } as React.CSSProperties}>
              🦚 <span className="ml-1 text-sm font-semibold">Peacock soul</span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-12 text-center animate-fade-up">
            <p className="font-display text-sm uppercase tracking-[0.3em] text-accent">About</p>
            <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
              A devotee with a <span className="bg-sunrise bg-clip-text text-transparent">moonlit heart</span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: Feather, title: "Moonlit Writer", body: "I write tender verses under the crescent — soft thoughts dipped in watercolor and Mahadev's silence.", grad: "bg-peacock" },
              { icon: Heart, title: "Bhakti at heart", body: "Mornings begin with ॐ नमः शिवाय, evenings with bells from the shivalaya. Devotion is my rhythm.", grad: "bg-sunrise" },
              { icon: Sparkles, title: "Lotus Soul", body: "Painting, designing, and crafting calm digital corners in shades of sky blue and lotus pink.", grad: "bg-divine" },
            ].map((c, i) => (
              <div
                key={c.title}
                className="group relative animate-fade-up rounded-3xl border border-border bg-card/80 p-6 backdrop-blur transition-all hover:-translate-y-2 hover:shadow-divine"
                style={{ animationDelay: `${i * 0.15}s` } as React.CSSProperties}
              >
                <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl ${c.grad} text-primary-foreground shadow-glow`}>
                  <c.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
                <div className="pointer-events-none absolute -top-3 -right-3 h-16 w-16 rotate-12 rounded-full bg-gold/30 opacity-0 blur-xl transition-opacity group-hover:opacity-100" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative py-24">
        <div className="mx-auto max-w-3xl px-6">
          <div className="mb-10 text-center animate-fade-up">
            <p className="font-display text-sm uppercase tracking-[0.3em] text-accent">Contact</p>
            <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
              Send a <span className="bg-divine bg-clip-text text-transparent">love note</span>
            </h2>
            <p className="mt-3 text-muted-foreground">Drop a message — I read every word with chai in hand ☕</p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="relative overflow-hidden rounded-3xl border border-border bg-card/90 p-8 shadow-divine backdrop-blur animate-fade-up"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-divine" />
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium">Your name</label>
                <Input required placeholder="Meera, Sudama..." className="bg-background" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Email</label>
                <Input required type="email" placeholder="you@vrindavan.in" className="bg-background" />
              </div>
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block text-sm font-medium">Message</label>
              <Textarea required rows={5} placeholder="Tell me what's on your mind..." className="bg-background" />
            </div>
            <Button type="submit" size="lg" className="mt-6 w-full bg-divine text-primary-foreground shadow-divine hover:scale-[1.02] transition-transform">
              <Send className="mr-2 h-4 w-4" /> Send with love
            </Button>
          </form>
        </div>
      </section>

      <footer className="border-t border-border/60 py-8 text-center text-sm text-muted-foreground">
        <p className="font-display">🪷 Made with bhakti by विनी सावंत · {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
