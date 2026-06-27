import Hero3D from "./Hero3D";
import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-grid bg-grid pt-32 sm:pt-40"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(124,156,255,0.10),_transparent_55%)]" />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 lg:grid-cols-[1.05fr_1fr]">
        <div className="animate-fadeUp">
          <p className="eyebrow mb-5">
            {profile.location} · Available for opportunities
          </p>
          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-paper sm:text-5xl lg:text-[3.4rem]">
            Building full-stack platforms,
            <br />
            layer by{" "}
            <span className="text-amber">layer</span>
            <span className="text-amber animate-blink">_</span>
          </h1>
          <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ash">
            {profile.about}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="rounded-full bg-amber px-6 py-3 font-mono text-sm font-medium text-ink transition-transform hover:scale-[1.03] focus-ring"
            >
              Get in touch
            </a>
            <a
              href="#projects"
              className="rounded-full border border-line px-6 py-3 font-mono text-sm text-paper transition-colors hover:border-indigo hover:text-indigo focus-ring"
            >
              View projects
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 font-mono text-xs text-ash">
            <span>// frontend: React + Next.js + Tailwind</span>
            <span>// backend: Next.js API + TypeScript</span>
          </div>
        </div>
        <div className="relative">
          <Hero3D />
          <p className="mt-3 text-center font-mono text-[0.7rem] uppercase tracking-widest text-ash">
            move your cursor — the stack responds
          </p>
        </div>
      </div>
    </section>
  );
}
