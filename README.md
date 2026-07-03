# 내 성격에 딱 맞는 IT 부캐 찾기 (My IT Alter-Ego MBTI)

`docs/requirements.md`, `docs/design_guide.md` 기획/디자인 명세를 기반으로 구현한 Next.js 15(App Router) + Tailwind CSS + Supabase MBTI 테스트 웹앱입니다.

## 실행 방법

```bash
npm install
npm run dev
```

`http://localhost:3000` 에서 확인할 수 있습니다.

> 이 코드는 Node.js/npm이 설치되어 있지 않은 샌드박스 환경에서 작성되어, 위 명령을 직접 실행/검증하지 못했습니다. 로컬(Node.js 18.18+ 또는 20+)에서 실행해 주세요.

## Supabase 설정 (필수, 1회)

1. [Supabase 대시보드](https://supabase.com/dashboard/project/lhoylkckfxuwbsbckxdf) 접속 → **SQL Editor**
2. 이 저장소의 [`database/schema.sql`](database/schema.sql) 내용을 그대로 붙여넣고 실행
   - `mbti_results` 테이블 생성 (결과 저장용)
   - RLS(Row Level Security) 활성화 + 익명 사용자 INSERT만 허용 (개별 응답 열람은 차단)
   - `get_participant_count()` 함수 생성 — 전체 참여자 수만 안전하게 카운트 (홈 화면 실시간 배너용)

`.env.local` 에는 `docs/supabase_info.md` 에 기입된 프로젝트 URL과 Publishable Key가 이미 반영되어 있습니다.

> 위 SQL을 실행하기 전에는 참여자 수 배너가 0명으로 표시되고, 테스트 결과 저장이 서버 콘솔에만 에러 로그를 남기며 조용히 실패합니다(사용자 플로우는 끊기지 않음). SQL 실행 후 정상 동작합니다.

## 주요 화면 / 플로우

- `/` — 홈 (실시간 참여자 수 배너, CTA)
- `/quiz` — 8문항 성향 진단 (진행바, 페이드 전환, 결과 분석 로딩)
- `/result/[MBTI]` — 16가지 IT 부캐 페르소나 결과 (특징 3가지, 베스트/워스트 케미, 다시하기 · 링크 복사)

## 폴더 구조

```
app/
  layout.tsx            # 공통 레이아웃, 폰트, 배경 데코
  page.tsx              # 홈 화면
  quiz/page.tsx          # 퀴즈 화면 (클라이언트)
  result/[mbti]/page.tsx # 결과 화면
  result/[mbti]/ShareButton.tsx
components/
  PageShell.tsx          # 모바일 퍼스트 카드 레이아웃 (max-w-md, rounded-2xl, shadow-xl)
  BackgroundDecor.tsx     # 배경 블롭 애니메이션
lib/
  questions.ts            # 8문항 데이터
  mbtiData.ts             # 16유형 페르소나 데이터
  scoring.ts              # MBTI 채점 로직 (동점 시 I·N·T·P 우선)
  supabase.ts             # Supabase 클라이언트
  actions.ts              # Server Actions (결과 저장 / 참여자 수 조회)
database/
  schema.sql              # Supabase 테이블 + RLS + RPC 함수
```
