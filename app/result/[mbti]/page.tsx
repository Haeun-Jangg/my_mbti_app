import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { getPersona, mbtiData } from "@/lib/mbtiData";
import ShareButton from "./ShareButton";

interface ResultPageProps {
  params: Promise<{ mbti: string }>;
}

export function generateStaticParams() {
  return Object.keys(mbtiData).map((mbti) => ({ mbti }));
}

export async function generateMetadata({ params }: ResultPageProps): Promise<Metadata> {
  const { mbti } = await params;
  const persona = getPersona(mbti);

  if (!persona) {
    return { title: "결과를 찾을 수 없어요" };
  }

  return {
    title: `${persona.code} · ${persona.title} | 내 IT 부캐 찾기`,
    description: persona.tagline,
  };
}

export default async function ResultPage({ params }: ResultPageProps) {
  const { mbti } = await params;
  const persona = getPersona(mbti);

  if (!persona) {
    notFound();
  }

  const { code, title, tagline, traits, bestMatch, worstMatch } = persona;

  return (
    <PageShell>
      <div className="flex flex-col gap-6 animate-fade-in-up">
        <div className="space-y-2 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
            Your IT Alter-Ego
          </p>
          <h1 className="text-2xl font-black leading-snug text-white">{title}</h1>
          <span className="inline-block rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-1 text-sm font-bold tracking-[0.2em] text-white">
            {code}
          </span>
          <p className="pt-2 text-sm italic text-slate-300">&ldquo;{tagline}&rdquo;</p>
        </div>

        <div className="space-y-3 rounded-xl border border-white/10 bg-white/5 p-5">
          <p className="text-sm font-bold text-indigo-300">✨ 나의 일상 속 모습</p>
          <ul className="space-y-2 text-sm leading-relaxed text-slate-200">
            {traits.map((trait, idx) => (
              <li key={idx} className="flex gap-2">
                <span className="mt-0.5 text-cyan-400">•</span>
                <span>{trait}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-4">
            <p className="text-xs font-bold text-emerald-300">💚 최고의 협업 파트너</p>
            <p className="mt-1 text-sm font-bold text-white">
              {bestMatch.code} · {bestMatch.title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">{bestMatch.reason}</p>
          </div>
          <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 p-4">
            <p className="text-xs font-bold text-rose-300">💥 최악의 협업 파트너</p>
            <p className="mt-1 text-sm font-bold text-white">
              {worstMatch.code} · {worstMatch.title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">{worstMatch.reason}</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <Link
            href="/quiz"
            className="flex-1 rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-center text-sm font-bold text-white transition-all hover:scale-105 hover:bg-white/10 active:scale-95"
          >
            테스트 다시 하기
          </Link>
          <ShareButton className="flex-1" />
        </div>
      </div>
    </PageShell>
  );
}
