export type Outcome = "dubai" | "street" | "ai";

export const OUTCOMES: Record<
  Outcome,
  { code: string; title: string; tagline: string; body: string; accent: string }
> = {
  dubai: {
    code: "OUT-001",
    title: "Dubai \"Millionaire\"",
    tagline: "Larping rich. Living small.",
    body:
      "You got your way into prestigious Dubai. You are destined to larp online as a rich entrepreneur to scam 14-year-old kids, while making under-minimum wage living in the slums outside of the actual city. You will survive by selling your feet online on spicy platforms.",
    accent: "Burj coping syndrome",
  },
  street: {
    code: "OUT-002",
    title: "On the Street",
    tagline: "Downtown Sherbrooke awaits.",
    body:
      "You either decided to pursue your college degree in art or history, or tried pursuing your passion and didn't think about your future enough (should have used our website earlier). In 10 to 20 years, you will be in downtown Sherbrooke feening substances, not fentanyl or cocaine, but TikTok videos for your fried brain.",
    accent: "Algorithmic withdrawal projected",
  },
  ai: {
    code: "OUT-003",
    title: "Replaced by A.I.",
    tagline: "Automated by a 12-line script.",
    body:
      "Congratulations, you tried to do things the \"right\" way but your life will be automated by a basic computer script written by an unpaid indian in 2028. The good news? You will have plenty of free time and a universal basic income. The bad news? Your life is basically worth nothing to society.",
    accent: "UBI eligibility: confirmed",
  },
};

export function resolveOutcome(scores: Record<Outcome, number>): Outcome {
  const { dubai, street, ai } = scores;
  if (dubai === street && street === ai) return "street"; // 3-way tie
  const max = Math.max(dubai, street, ai);
  // Prefer street on ties as well (stays on-brand with spec default)
  if (street === max) return "street";
  if (dubai === max) return "dubai";
  return "ai";
}
