import type { Dimension } from "@/lib/questions";

const TIE_BREAK_PRIORITY: Record<string, Dimension> = {
  EI: "I",
  SN: "N",
  TF: "T",
  JP: "P",
};

export function calculateMbti(answers: Dimension[]): string {
  const score: Record<Dimension, number> = {
    E: 0,
    I: 0,
    S: 0,
    N: 0,
    T: 0,
    F: 0,
    J: 0,
    P: 0,
  };

  for (const answer of answers) {
    score[answer] += 1;
  }

  const pickAxis = (a: Dimension, b: Dimension) => {
    if (score[a] === score[b]) return TIE_BREAK_PRIORITY[`${a}${b}`];
    return score[a] > score[b] ? a : b;
  };

  return [pickAxis("E", "I"), pickAxis("S", "N"), pickAxis("T", "F"), pickAxis("J", "P")].join(
    ""
  );
}
