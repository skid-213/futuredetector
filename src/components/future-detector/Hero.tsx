import { ArrowRight, Cpu, Fingerprint, Radar, Sparkles } from "lucide-react";

export function Hero({ onStart }: { onStart: () => void }) {
  return (
    <section className="mx-auto max-w-7xl px-5 md:px-8">
      <div className="mb-6 flex items-center gap-3 font-mono text-[10px] tracking-[0.3em] text-zinc-500 animate-fade-up">
        <span className="h-px w-10 bg-zinc-700" />
        DETERMINISTIC FUTURE ANALYSIS / BUILD 2026.05
      </div>

      <h1
        className="font-display text-5xl font-semibold leading-[0.95] text-white sm:text-6xl md:text-7xl lg:text-[88px] animate-fade-up"
        style={{ animationDelay: "60ms" }}
      >
        Your future is a <span className="text-cyan-400 text-glow-cyan">data point.</span>
        <br className="hidden md:block" /> Let us plot it.
      </h1>

      <p
        className="mt-7 max-w-2xl text-base text-zinc-400 sm:text-lg animate-fade-up"
        style={{ animationDelay: "140ms" }}
      >
        Using premium facial scanning and deterministic algorithmic logic to calculate where
        you'll be in 10 years.{" "}
        <span className="text-zinc-200">99% accuracy. 0% mercy.</span>
      </p>

      <div
        className="mt-10 flex flex-wrap items-center gap-4 animate-fade-up"
        style={{ animationDelay: "220ms" }}
      >
        <button
          onClick={onStart}
          className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-cyan-400/40 bg-gradient-to-b from-cyan-400 to-cyan-600 px-7 py-4 font-mono text-xs font-semibold tracking-[0.25em] text-zinc-950 transition-all hover:scale-[1.03] glow-cyan"
        >
          <span className="relative">INITIATE SCAN</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          <span className="absolute inset-0 -translate-x-full bg-white/30 transition-transform duration-700 group-hover:translate-x-full" />
        </button>
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-zinc-500">
          <Fingerprint className="h-3.5 w-3.5" /> NO DATA STORED. ALL OUTCOMES FINAL.
        </div>
      </div>

      {/* Bento */}
      <div
        className="mt-20 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 animate-fade-up"
        style={{ animationDelay: "300ms" }}
      >
        <BentoCard className="lg:col-span-2 lg:row-span-2 min-h-[260px]">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-cyan-400">
            <Radar className="h-3.5 w-3.5" /> NEURAL TELEMETRY
          </div>
          <div className="mt-6 font-display text-3xl font-medium leading-tight md:text-4xl">
            12,481,902 futures<br />
            <span className="text-zinc-500">already plotted this quarter.</span>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-2 font-mono text-[10px] text-zinc-500">
            {["DUBAI", "STREET", "AUTOMATED"].map((l, i) => (
              <div key={l} className="rounded-md border border-zinc-800 bg-zinc-900/40 p-3">
                <div className="text-cyan-400 text-[9px] tracking-[0.25em]">CLUSTER 0{i + 1}</div>
                <div className="mt-1 text-zinc-300">{l}</div>
                <div className="mt-2 h-1 overflow-hidden rounded bg-zinc-800">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 to-cyan-600"
                    style={{ width: `${[64, 22, 14][i]}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </BentoCard>
        <BentoCard>
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-zinc-400">
            <Cpu className="h-3.5 w-3.5 text-cyan-400" /> ENGINE
          </div>
          <div className="mt-3 font-display text-2xl font-medium">DET-9 Core</div>
          <div className="mt-1 text-xs text-zinc-500">
            Deterministic outcome computation. Zero randomness.
          </div>
        </BentoCard>
        <BentoCard>
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-zinc-400">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" /> ACCURACY
          </div>
          <div className="mt-3 font-display text-2xl font-medium">99.0<span className="text-cyan-400">%</span></div>
          <div className="mt-1 text-xs text-zinc-500">
            Independently audited by ourselves.
          </div>
        </BentoCard>
        <BentoCard className="lg:col-span-2">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-zinc-400">
            METHOD
          </div>
          <div className="mt-3 font-display text-2xl font-medium leading-snug">
            Facial topology + 3 strategic questions = your inevitable destiny.
          </div>
        </BentoCard>
      </div>
    </section>
  );
}

function BentoCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 backdrop-blur-md transition-all hover:border-cyan-500/40 ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent" />
      <div className="absolute -right-16 -top-16 h-32 w-32 rounded-full bg-cyan-500/10 blur-2xl opacity-0 transition-opacity group-hover:opacity-100" />
      <div className="relative">{children}</div>
    </div>
  );
}
