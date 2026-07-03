"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PageShell from "@/components/PageShell";
import { questions, type Dimension } from "@/lib/questions";
import { calculateMbti } from "@/lib/scoring";
import { submitQuizResult } from "@/lib/actions";

const MIN_ANALYZING_MS = 1800;

export default function QuizPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Dimension[]>([]);
  const [fading, setFading] = useState(false);
  const [phase, setPhase] = useState<"quiz" | "analyzing">("quiz");

  const total = questions.length;
  const current = questions[currentIndex];
  const progress = Math.round((currentIndex / total) * 100);

  const finish = async (finalAnswers: Dimension[]) => {
    const mbti = calculateMbti(finalAnswers);
    await Promise.all([
      submitQuizResult(mbti, finalAnswers),
      new Promise((resolve) => setTimeout(resolve, MIN_ANALYZING_MS)),
    ]);
    router.push(`/result/${mbti}`);
  };

  const handleSelect = (value: Dimension) => {
    if (fading) return;
    setFading(true);

    setTimeout(() => {
      const nextAnswers = [...answers, value];
      const isLast = currentIndex + 1 >= total;

      if (isLast) {
        setAnswers(nextAnswers);
        setPhase("analyzing");
        void finish(nextAnswers);
      } else {
        setAnswers(nextAnswers);
        setCurrentIndex((i) => i + 1);
        setFading(false);
      }
    }, 250);
  };

  if (phase === "analyzing") {
    return (
      <PageShell>
        <div className="flex flex-col items-center gap-6 py-10 text-center">
          <div className="h-14 w-14 animate-spin-slow rounded-full border-4 border-indigo-500/30 border-t-cyan-400" />
          <div className="space-y-2">
            <p className="text-lg font-bold text-white">결과를 분석하고 있어요</p>
            <p className="text-sm text-slate-400">
              8개의 답변으로 나만의 IT 부캐를 찾는 중...
            </p>
          </div>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <div className="flex flex-col gap-8">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
            <span>
              [ {currentIndex + 1} / {total} ]
            </span>
            <span className="uppercase tracking-widest text-indigo-300">{current.axis}</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div
          key={current.id}
          className={fading ? "animate-fade-out" : "animate-fade-in"}
        >
          <p className="mb-8 text-center text-lg font-bold leading-relaxed text-white">
            {current.question}
          </p>

          <div className="flex flex-col gap-3">
            {current.options.map((option, idx) => (
              <button
                key={idx}
                type="button"
                disabled={fading}
                onClick={() => handleSelect(option.value)}
                className="rounded-xl border border-white/10 bg-white/5 p-4 text-left text-sm leading-relaxed text-slate-200 transition-all hover:scale-105 hover:border-indigo-400/50 hover:bg-indigo-500/10 active:scale-95 disabled:pointer-events-none"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
