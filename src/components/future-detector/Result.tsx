import { Download, RotateCcw } from "lucide-react";
import { jsPDF } from "jspdf";
import { Outcome, OUTCOMES } from "./outcomes";

export function Result({
  outcome,
  scores,
  onReset,
}: {
  outcome: Outcome;
  scores: Record<Outcome, number>;
  onReset: () => void;
}) {
  const o = OUTCOMES[outcome];

  function downloadPdf() {
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const w = doc.internal.pageSize.getWidth();
    const h = doc.internal.pageSize.getHeight();
    doc.setFillColor(9, 9, 11);
    doc.rect(0, 0, w, h, "F");
    doc.setDrawColor(6, 182, 212);
    doc.setLineWidth(0.6);
    doc.rect(28, 28, w - 56, h - 56);

    doc.setTextColor(6, 182, 212);
    doc.setFont("courier", "bold");
    doc.setFontSize(10);
    doc.text("FUTURE DETECTOR // V1.0  —  OFFICIAL DESTINY MANIFEST", 48, 60);

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(28);
    doc.text(o.title.toUpperCase(), 48, 130, { maxWidth: w - 96 });

    doc.setFont("courier", "normal");
    doc.setFontSize(10);
    doc.setTextColor(180, 180, 180);
    doc.text(`OUTCOME ${o.code}  /  ${o.tagline}`, 48, 152);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.setTextColor(220, 220, 220);
    doc.text(o.body, 48, 200, { maxWidth: w - 96, lineHeightFactor: 1.5 });

    doc.setDrawColor(40, 40, 40);
    doc.line(48, 380, w - 48, 380);

    doc.setFont("courier", "normal");
    doc.setFontSize(10);
    doc.setTextColor(160, 160, 160);
    doc.text("SCORE BREAKDOWN", 48, 410);
    doc.setTextColor(220, 220, 220);
    doc.text(`DUBAI .................. ${scores.dubai}`, 48, 432);
    doc.text(`ON THE STREET .......... ${scores.street}`, 48, 450);
    doc.text(`REPLACED BY A.I. ....... ${scores.ai}`, 48, 468);

    doc.setTextColor(120, 120, 120);
    doc.setFontSize(8);
    doc.text(
      "DEVELOPED BY SAID CHIBANI & RAYANE BEY LABS  ©  2026",
      w / 2,
      h - 50,
      { align: "center" }
    );
    doc.text(
      "This document is non-binding, deeply scientific, and 99% accurate.",
      w / 2,
      h - 38,
      { align: "center" }
    );

    doc.save(`future-detector-${outcome}.pdf`);
  }

  return (
    <section className="mx-auto max-w-5xl px-5 md:px-8">
      <div className="mb-6 flex items-center justify-between font-mono text-[10px] tracking-[0.25em] text-zinc-500">
        <span className="text-cyan-400">● MANIFEST READY</span>
        <span>{o.code}</span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/40 p-8 backdrop-blur-md sm:p-10 lg:col-span-2 animate-fade-up">
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl" />
          <div className="font-mono text-[10px] tracking-[0.3em] text-cyan-400">
            FINAL DESTINY DETECTED
          </div>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-[1] sm:text-6xl">
            {o.title}
          </h2>
          <div className="mt-3 font-mono text-[11px] tracking-[0.2em] text-zinc-400">
            {o.tagline}
          </div>
          <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-zinc-300 sm:text-base">
            {o.body}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <button
              onClick={downloadPdf}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-cyan-400 to-cyan-600 px-6 py-3 font-mono text-[11px] font-semibold tracking-[0.25em] text-zinc-950 transition-all hover:scale-[1.03] glow-cyan"
            >
              <Download className="h-4 w-4" /> DOWNLOAD DESTINY PDF
            </button>
            <button
              onClick={onReset}
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-zinc-950 px-6 py-3 font-mono text-[11px] font-semibold tracking-[0.25em] text-cyan-300 transition-all hover:border-cyan-400 hover:text-white glow-cyan-sm"
            >
              <RotateCcw className="h-4 w-4" /> RECALIBRATE DNA
            </button>
          </div>
        </div>

        <div
          className="space-y-4 animate-fade-up"
          style={{ animationDelay: "120ms" }}
        >
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-6 backdrop-blur-md">
            <div className="font-mono text-[10px] tracking-[0.25em] text-zinc-400">
              SCORE BREAKDOWN
            </div>
            <div className="mt-5 space-y-4">
              <ScoreRow label="DUBAI" value={scores.dubai} active={outcome === "dubai"} />
              <ScoreRow
                label="ON THE STREET"
                value={scores.street}
                active={outcome === "street"}
              />
              <ScoreRow
                label="REPLACED BY A.I."
                value={scores.ai}
                active={outcome === "ai"}
              />
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-6 backdrop-blur-md">
            <div className="font-mono text-[10px] tracking-[0.25em] text-zinc-400">
              CERTIFIED BY
            </div>
            <div className="mt-3 font-display text-lg font-medium">
              DET-9 Deterministic Engine
            </div>
            <div className="mt-1 font-mono text-[10px] text-zinc-500">
              SIGNED · {new Date().toISOString()}
            </div>
            <div className="mt-3 text-xs leading-relaxed text-zinc-500">
              Outcome is final, non-appealable, and legally binding to your psyche.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ScoreRow({
  label,
  value,
  active,
}: {
  label: string;
  value: number;
  active: boolean;
}) {
  return (
    <div>
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em]">
        <span className={active ? "text-cyan-400" : "text-zinc-500"}>{label}</span>
        <span className={active ? "text-cyan-300" : "text-zinc-400"}>{value} / 3</span>
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded bg-zinc-800">
        <div
          className={`h-full transition-all ${
            active
              ? "bg-gradient-to-r from-cyan-400 to-cyan-600"
              : "bg-zinc-600"
          }`}
          style={{ width: `${(value / 3) * 100}%` }}
        />
      </div>
    </div>
  );
}
