import { useEffect, useState } from "react";

const STEPS = [
  "Analyzing if you will be on B.S... answers...",
  "Calculating life downgrade...",
  "Cross-referencing parental disappointment index...",
  "Compiling final destiny manifest...",
];

export function Processing({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);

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
    <section className="mx-auto max-w-2xl px-5 md:px-8">
      <div className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-8 backdrop-blur-md sm:p-12">
        <div className="font-mono text-[10px] tracking-[0.3em] text-cyan-400">
          ● COMPUTING DESTINY
        </div>
        <div className="mt-4 font-display text-3xl font-medium leading-tight sm:text-4xl">
          Plotting your data point...
        </div>

        <div className="mt-10 space-y-3 font-mono text-[12px] text-zinc-300">
          {STEPS.map((s, i) => {
            const done = progress > ((i + 1) / STEPS.length) * 100;
            const active = !done && progress > (i / STEPS.length) * 100;
            return (
              <div key={s} className="flex items-center gap-3">
                <span
                  className={`inline-block h-2 w-2 rounded-full ${
                    done
                      ? "bg-cyan-400"
                      : active
                      ? "bg-cyan-400 animate-pulse"
                      : "bg-zinc-700"
                  }`}
                />
                <span className={done || active ? "text-zinc-200" : "text-zinc-600"}>
                  {s}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-8 h-1 overflow-hidden rounded-full bg-zinc-800">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 to-cyan-600 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-3 flex justify-between font-mono text-[10px] tracking-[0.25em] text-zinc-500">
          <span>DET-9 CORE</span>
          <span>{Math.floor(progress)}%</span>
        </div>
      </div>
    </section>
  );
}
