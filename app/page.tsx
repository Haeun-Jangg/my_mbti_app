import Link from "next/link";
import PageShell from "@/components/PageShell";
import { getParticipantCount } from "@/lib/actions";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const count = await getParticipantCount();

  return (
    <PageShell>
      <div className="flex flex-col items-center text-center gap-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-gradient-to-r from-indigo-500/20 to-cyan-400/20 px-4 py-2 text-sm font-medium text-cyan-200 shadow-inner">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
          </span>
          👥 이미{" "}
          <span className="font-bold text-white">{count.toLocaleString("ko-KR")}명</span>의
          동료들이 자신의 부캐를 확인했어요!
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300">
            My IT Alter-Ego MBTI
          </p>
          <h1 className="text-2xl font-black leading-snug text-gradient sm:text-3xl">
            출근길 내 모습으로 알아보는
            <br />
            &apos;IT 부캐&apos; 테스트
          </h1>
          <p className="text-sm leading-relaxed text-slate-300">
            협업 스타일부터 위기 대처법까지, 내 MBTI 유형에 맞는
            <br className="hidden sm:block" /> IT 직무 페르소나는?
          </p>
        </div>

        <Link
          href="/quiz"
          className="group relative mt-2 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-indigo-600 px-6 py-4 text-base font-bold text-white shadow-lg shadow-indigo-600/30 transition-all hover:scale-105 hover:bg-indigo-500 active:scale-95"
        >
          <span className="absolute inset-0 shimmer-bg animate-shimmer" />
          <span className="relative">내 IT 부캐 확인하러 가기</span>
          <span className="relative transition-transform group-hover:translate-x-1">➔</span>
        </Link>

        <p className="text-xs text-slate-500">8개의 질문 · 소요 시간 약 1분</p>
      </div>
    </PageShell>
  );
}
