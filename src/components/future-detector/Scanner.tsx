import { useEffect, useRef, useState } from "react";

const TELEMETRY = [
  "Measuring eye-roll frequency...",
  "Checking screen-time damage...",
  "Analyzing academic desperation...",
  "Detecting microexpressions of regret...",
  "Cross-referencing TikTok exposure...",
  "Quantifying delusion coefficient...",
  "Mapping jawline confidence index...",
  "Sampling cortisol residue...",
  "Indexing dopamine debt...",
  "Calibrating future poverty vectors...",
  "Triangulating LinkedIn cope...",
  "Scoring NPC compliance...",
];

export function Scanner({ onDone }: { onDone: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCam, setHasCam] = useState<boolean | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let stream: MediaStream | null = null;
    let cancelled = false;
    (async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setHasCam(true);
      } catch {
        setHasCam(false);
      }
    })();
    return () => {
      cancelled = true;
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  useEffect(() => {
    const start = Date.now();
    const id = setInterval(() => {
      const p = Math.min(100, ((Date.now() - start) / 3000) * 100);
      setProgress(p);
      if (p >= 100) {
        clearInterval(id);
        setTimeout(onDone, 250);
      }
    }, 50);
    return () => clearInterval(id);
  }, [onDone]);

  return (
    <section className="mx-auto max-w-5xl px-5 md:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] tracking-[0.25em] text-zinc-500">
        <span className="text-cyan-400">● LIVE BIOMETRIC ACQUISITION</span>
        <span>SESSION #{Math.floor(Math.random() * 89000 + 10000)}</span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_280px]">
        {/* Scanner viewport */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-zinc-800 glass glow-cyan-sm sm:aspect-square">
          {/* Corner brackets */}
          {[
            "left-3 top-3 border-l-2 border-t-2",
            "right-3 top-3 border-r-2 border-t-2",
            "left-3 bottom-3 border-l-2 border-b-2",
            "right-3 bottom-3 border-r-2 border-b-2",
          ].map((c) => (
            <div key={c} className={`pointer-events-none absolute h-6 w-6 border-cyan-400 ${c}`} />
          ))}

          {hasCam ? (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="h-full w-full object-cover opacity-80 [filter:contrast(1.1)_saturate(0.7)_hue-rotate(160deg)]"
            />
          ) : (
            <SkullFallback active={hasCam === false} />
          )}

          {/* Scan grid overlay */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(6,182,212,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.08) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />

          {/* Laser */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-full">
            <div className="animate-scan absolute inset-x-0 top-0 h-[2px] bg-cyan-400 shadow-[0_0_24px_4px_rgba(6,182,212,0.7)]" />
          </div>

          {/* HUD info */}
          <div className="pointer-events-none absolute left-4 top-4 font-mono text-[10px] leading-tight tracking-[0.15em] text-cyan-300/90">
            <div>F-LOCK: ACTIVE</div>
            <div>NODES: 482 / 482</div>
            <div>Δ: 0.0017</div>
          </div>
          <div className="pointer-events-none absolute bottom-4 right-4 font-mono text-[10px] tracking-[0.15em] text-cyan-300/90">
            {Math.floor(progress)}% / 100
          </div>

          {/* Bottom progress */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-zinc-900">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-cyan-600 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Telemetry side panel */}
        <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/40 p-5 backdrop-blur-md">
          <div className="font-mono text-[10px] tracking-[0.25em] text-cyan-400">TELEMETRY STREAM</div>
          <div className="mt-4 h-[260px] overflow-hidden mask-fade sm:h-[360px]">
            <div className="animate-ticker space-y-2 font-mono text-[11px] leading-relaxed text-zinc-400">
              {[...TELEMETRY, ...TELEMETRY].map((t, i) => (
                <div key={i} className="flex gap-2">
                  <span className="text-cyan-500/70">›</span>
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 font-mono text-[10px] text-zinc-500">
            <Stat label="TEMP" value="36.7°C" />
            <Stat label="PULSE" value="84 bpm" />
            <Stat label="IRIS" value="MATCH" />
            <Stat label="SOUL" value="N/A" />
          </div>
        </div>
      </div>

      <div className="mt-6 text-center font-mono text-[10px] tracking-[0.3em] text-zinc-500">
        DO NOT BLINK. DO NOT BREATHE. DO NOT QUESTION THE RESULT.
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-zinc-800 bg-zinc-950/50 p-2">
      <div className="text-[9px] tracking-[0.25em] text-zinc-600">{label}</div>
      <div className="mt-1 text-zinc-200">{value}</div>
    </div>
  );
}

function SkullFallback({ active }: { active: boolean }) {
  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-zinc-950 to-zinc-900">
      <svg
        viewBox="0 0 200 240"
        className={`h-3/4 w-3/4 ${active ? "animate-spin-slow" : ""}`}
        fill="none"
        stroke="rgb(6,182,212)"
        strokeWidth="1.2"
        style={{ filter: "drop-shadow(0 0 14px rgba(6,182,212,0.6))" }}
      >
        <ellipse cx="100" cy="100" rx="70" ry="80" />
        <ellipse cx="100" cy="100" rx="55" ry="65" opacity="0.6" />
        <circle cx="75" cy="100" r="14" />
        <circle cx="125" cy="100" r="14" />
        <circle cx="75" cy="100" r="4" fill="rgb(6,182,212)" />
        <circle cx="125" cy="100" r="4" fill="rgb(6,182,212)" />
        <path d="M90 130 Q100 140 110 130" />
        <path d="M85 155 L90 175 L100 165 L110 175 L115 155" />
        <line x1="60" y1="100" x2="30" y2="100" opacity="0.4" />
        <line x1="140" y1="100" x2="170" y2="100" opacity="0.4" />
        <line x1="100" y1="20" x2="100" y2="0" opacity="0.4" />
      </svg>
    </div>
  );
}
