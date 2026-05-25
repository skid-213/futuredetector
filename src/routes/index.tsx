import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Page } from "@/components/future-detector/Shell";
import { Hero } from "@/components/future-detector/Hero";
import { Scanner } from "@/components/future-detector/Scanner";
import { Quiz } from "@/components/future-detector/Quiz";
import { Processing } from "@/components/future-detector/Processing";
import { Result } from "@/components/future-detector/Result";
import { Outcome, resolveOutcome } from "@/components/future-detector/outcomes";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Future Detector // V1.0 — Plot your inevitable destiny" },
      {
        name: "description",
        content:
          "Premium facial scanning and deterministic algorithmic logic to calculate where you'll be in 10 years. 99% accuracy. 0% mercy.",
      },
      { property: "og:title", content: "Future Detector // V1.0" },
      {
        property: "og:description",
        content: "Your future is a data point. Let us plot it.",
      },
    ],
  }),
  component: Index,
});

type Stage = "hero" | "scan" | "quiz" | "processing" | "result";

function Index() {
  const [stage, setStage] = useState<Stage>("hero");
  const [scores, setScores] = useState<Record<Outcome, number>>({
    dubai: 0,
    street: 0,
    ai: 0,
  });
  const outcome = resolveOutcome(scores);

  function reset() {
    setScores({ dubai: 0, street: 0, ai: 0 });
    setStage("hero");
  }

  return (
    <Page>
      {stage === "hero" && <Hero onStart={() => setStage("scan")} />}
      {stage === "scan" && <Scanner onDone={() => setStage("quiz")} />}
      {stage === "quiz" && (
        <Quiz
          onDone={(s) => {
            setScores(s);
            setStage("processing");
          }}
        />
      )}
      {stage === "processing" && <Processing onDone={() => setStage("result")} />}
      {stage === "result" && (
        <Result outcome={outcome} scores={scores} onReset={reset} />
      )}
    </Page>
  );
}
