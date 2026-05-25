import { useState } from "react";
import { Outcome } from "./outcomes";

type Opt = { label: string; value: Outcome };
type Q = { title: string; options: Opt[] };

const QUESTIONS: Q[] = [
  {
    title: "What financial strategy would you choose for the next 5 years?",
    options: [
      {
        label:
          "Post motivational quotes on Instagram and buy cheap courses online.",
        value: "dubai",
      },
      {
        label:
          "Ignore my bank account and pretend money is not a real thing because your McDonald's job is paying you enough.",
        value: "street",
      },
      {
        label: "Try to work hard and learn highly technical skills or knowledge.",
        value: "ai",
      },
    ],
  },
  {
    title: "How do you react to a difficult challenge?",
    options: [
      {
        label:
          "Fake it till I make it, even if I have absolutely no idea what I'm doing.",
        value: "dubai",
      },
      {
        label:
          "Identify what is causing the problem and try to get help if I can't do it on my own.",
        value: "ai",
      },
      {
        label:
          "Sit in my room, turn off the lights, and look at AI slop videos for hours.",
        value: "street",
      },
    ],
  },
  {
    title: "How would you approach your objectives?",
    options: [
      {
        label:
          "Focusing on what I need to learn or do to get there. No distraction allowed.",
        value: "ai",
      },
      {
        label: "Walking around downtown Sherbrooke completely disconnected from reality.",
        value: "street",
      },
      {
        label: "I try to find the quickest way to get there. Work smart not hard.",
        value: "dubai",
      },
    ],
  },
];

export function Quiz({ onDone }: { onDone: (scores: Record<Outcome, number>) => void }) {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Record<Outcome, number>>({
    dubai: 0,
    street: 0,
    ai: 0,
  });
  const [exiting, setExiting] = useState(false);

  const q = QUESTIONS[step];

  function pick(v: Outcome) {
    if (exiting) return;
    const next = { ...scores, [v]: scores[v] + 1 };
    setScores(next);
    setExiting(true);
    setTimeout(() => {
      if (step + 1 >= QUESTIONS.length) {
        onDone(next);
      } else {
        setStep(step + 1);
        setExiting(false);
      }
    }, 280);
  }

  return (
    <section className="mx-auto max-w-3xl px-5 md:px-8">
      <div className="mb-6 flex items-center justify-between font-mono text-[10px] tracking-[0.25em] text-zinc-500">
        <span className="text-cyan-400">● ASSESSMENT MODULE</span>
        <span>
          QUERY {String(step + 1).padStart(2, "0")} / {String(QUESTIONS.length).padStart(2, "0")}
        </span>
      </div>

      {/* progress */}
      <div className="mb-8 flex gap-2">
        {QUESTIONS.map((_, i) => (
          <div
            key={i}
            className={`h-[3px] flex-1 rounded-full transition-all ${
              i < step
                ? "bg-cyan-400"
                : i === step
                ? "bg-cyan-400/60"
                : "bg-zinc-800"
            }`}
          />
        ))}
      </div>

      <div
        key={step}
        className={`relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/40 p-7 backdrop-blur-md sm:p-10 ${
          exiting ? "opacity-0 translate-y-2" : "animate-fade-up"
        } transition-all duration-300`}
      >
        <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="font-mono text-[10px] tracking-[0.3em] text-cyan-400">
          ANSWER HONESTLY.
        </div>
        <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-white sm:text-4xl">
          {q.title}
        </h2>

        <div className="mt-8 space-y-3">
          {q.options.map((o, i) => (
            <button
              key={i}
              onClick={() => pick(o.value)}
              className="group flex w-full items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-950/60 p-4 text-left transition-all hover:border-cyan-400/60 hover:bg-zinc-900 hover:translate-x-1"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900 font-mono text-[11px] text-cyan-400 group-hover:border-cyan-400/60">
                {String.fromCharCode(65 + i)}
              </span>
              <span className="text-sm leading-relaxed text-zinc-200 sm:text-[15px]">
                {o.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
