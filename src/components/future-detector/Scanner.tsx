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

type Phase = "idle" | "requesting" | "scanning" | "denied" | "notfound" | "busy" | "error";

const SCAN_DURATION_MS = 4500;

export function Scanner({ onDone }: { onDone: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [progress, setProgress] = useState(0);
  const [videoReady, setVideoReady] = useState(false);

  // Cleanup stream on unmount
  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    };
  }, []);

  async function requestCamera() {
    setPhase("requesting");
    setErrorMsg("");
    setVideoReady(false);
    setProgress(0);

    if (!navigator.mediaDevices?.getUserMedia) {
      setPhase("error");
      setErrorMsg("This browser does not expose a camera interface.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setPhase("scanning");
    } catch (err) {
      const e = err as DOMException;
      if (e.name === "NotAllowedError" || e.name === "SecurityError") {
        setPhase("denied");
        setErrorMsg("Camera permission denied. Allow camera access in your browser settings to continue.");
      } else if (e.name === "NotFoundError" || e.name === "OverconstrainedError") {
        setPhase("notfound");
        setErrorMsg("No camera detected on this device.");
      } else if (e.name === "NotReadableError") {
        setPhase("busy");
        setErrorMsg("Camera is already in use by another application.");
      } else {
        setPhase("error");
        setErrorMsg(e.message || "Unexpected camera error.");
      }
    }
  }

  // Run scan progress only after video is actually playing
  useEffect(() => {
    if (phase !== "scanning" || !videoReady) return;
    const start = Date.now();
    const id = setInterval(() => {
      const p = Math.min(100, ((Date.now() - start) / SCAN_DURATION_MS) * 100);
      setProgress(p);
      if (p >= 100) {
        clearInterval(id);
        setTimeout(() => {
          streamRef.current?.getTracks().forEach((t) => t.stop());
          streamRef.current = null;
          onDone();
        }, 400);
      }
    }, 50);
    return () => clearInterval(id);
  }, [phase, videoReady, onDone]);

  const showFallback = phase === "denied" || phase === "notfound" || phase === "busy" || phase === "error";
  const showVideo = phase === "scanning";

  return (
    <section className="mx-auto max-w-5xl px-5 md:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] tracking-[0.25em] text-zinc-500">
        <span className={showVideo ? "text-cyan-400" : "text-zinc-500"}>
          {showVideo ? "● LIVE BIOMETRIC ACQUISITION" : "○ AWAITING BIOMETRIC LOCK"}
        </span>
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

          {/* Video element — always mounted so srcObject sticks; visibility toggled */}
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            onLoadedMetadata={() => setVideoReady(true)}
            onPlaying={() => setVideoReady(true)}
            className={`h-full w-full object-cover transition-opacity duration-300 [filter:contrast(1.1)_saturate(0.7)_hue-rotate(160deg)] ${
              showVideo ? "opacity-80" : "opacity-0"
            }`}
          />

          {/* Idle / requesting / fallback overlays */}
          {phase === "idle" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-gradient-to-b from-zinc-950/80 to-zinc-900/80 p-6 text-center">
              <SkullFallback active={false} />
              <div className="font-mono text-[10px] tracking-[0.3em] text-zinc-400">
                CAMERA AUTHORIZATION REQUIRED
              </div>
              <button
                onClick={requestCamera}
                className="rounded-full border border-cyan-400/60 bg-cyan-400/10 px-6 py-2.5 font-mono text-[11px] tracking-[0.25em] text-cyan-300 transition hover:bg-cyan-400/20 hover:text-cyan-200"
              >
                ENABLE CAMERA
              </button>
              <p className="max-w-xs font-mono text-[10px] leading-relaxed text-zinc-500">
                Your face never leaves this device. The model is running locally. Probably.
              </p>
            </div>
          )}

          {phase === "requesting" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-b from-zinc-950/90 to-zinc-900/90 p-6 text-center">
              <div className="h-10 w-10 animate-spin rounded-full border-2 border-cyan-400/30 border-t-cyan-400" />
              <div className="font-mono text-[10px] tracking-[0.3em] text-cyan-300">
                NEGOTIATING WITH OPERATING SYSTEM…
              </div>
              <p className="max-w-xs font-mono text-[10px] leading-relaxed text-zinc-500">
                Please accept the browser's camera prompt to continue.
              </p>
            </div>
          )}

          {showFallback && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-gradient-to-b from-zinc-950/90 to-zinc-900/90 p-6 text-center">
              <SkullFallback active />
              <div className="font-mono text-[10px] tracking-[0.3em] text-red-400">
                {phase === "denied" && "BIOMETRIC LOCK REJECTED"}
                {phase === "notfound" && "NO OPTICAL SENSOR FOUND"}
                {phase === "busy" && "SENSOR OCCUPIED"}
                {phase === "error" && "SUBSYSTEM FAILURE"}
              </div>
              <p className="max-w-xs font-mono text-[10px] leading-relaxed text-zinc-400">
                {errorMsg}
              </p>
              <button
                onClick={requestCamera}
                className="rounded-full border border-cyan-400/60 bg-cyan-400/10 px-5 py-2 font-mono text-[10px] tracking-[0.25em] text-cyan-300 transition hover:bg-cyan-400/20"
              >
                RETRY ACQUISITION
              </button>
            </div>
          )}

          {/* Scan grid overlay (only during active scan) */}
          {showVideo && (
            <>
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
              <div className="pointer-events-none absolute inset-x-0 top-0 h-full overflow-hidden">
                <div className="animate-scan absolute inset-x-0 top-0 h-[2px] bg-cyan-400 shadow-[0_0_24px_4px_rgba(6,182,212,0.7)]" />
              </div>

              {/* Face reticle */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="h-2/3 w-1/2 rounded-[42%] border border-cyan-400/40 shadow-[inset_0_0_60px_rgba(6,182,212,0.15)]" />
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
            </>
          )}
        </div>

        {/* Telemetry side panel */}
        <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/40 p-5 backdrop-blur-md">
          <div className="font-mono text-[10px] tracking-[0.25em] text-cyan-400">TELEMETRY STREAM</div>
          <div className="mt-4 h-[260px] overflow-hidden mask-fade sm:h-[360px]">
            {showVideo ? (
              <div className="animate-ticker space-y-2 font-mono text-[11px] leading-relaxed text-zinc-400">
                {[...TELEMETRY, ...TELEMETRY].map((t, i) => (
                  <div key={i} className="flex gap-2">
                    <span className="text-cyan-500/70">›</span>
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex h-full items-center justify-center font-mono text-[10px] tracking-[0.25em] text-zinc-600">
                STANDBY…
              </div>
            )}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 font-mono text-[10px] text-zinc-500">
            <Stat label="TEMP" value={showVideo ? "36.7°C" : "—"} />
            <Stat label="PULSE" value={showVideo ? "84 bpm" : "—"} />
            <Stat label="IRIS" value={showVideo ? "MATCH" : "—"} />
            <Stat label="SOUL" value="N/A" />
          </div>
        </div>
      </div>

      <div className="mt-6 text-center font-mono text-[10px] tracking-[0.3em] text-zinc-500">
        {showVideo
          ? "DO NOT BLINK. DO NOT BREATHE. DO NOT QUESTION THE RESULT."
          : "ACQUISITION CANNOT PROCEED WITHOUT BIOMETRIC AUTHORIZATION."}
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
    <svg
      viewBox="0 0 200 240"
      className={`h-40 w-40 ${active ? "animate-spin-slow" : ""}`}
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
  );
}
