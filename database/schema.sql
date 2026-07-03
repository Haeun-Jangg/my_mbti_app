-- ============================================================================
-- "내 성격에 딱 맞는 IT 부캐 찾기" MBTI 테스트 - Supabase 스키마
-- Supabase Dashboard > SQL Editor 에서 아래 전체 내용을 실행하세요.
-- ============================================================================

-- 1) 결과 저장 테이블
create table if not exists public.mbti_results (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  mbti_result text not null,
  answers text[] not null
);

-- 2) Row Level Security 활성화 (익명 사용자의 결과 목록 열람은 차단)
alter table public.mbti_results enable row level security;

-- 3) 익명(anon) 사용자가 본인 테스트 결과를 저장(INSERT)할 수 있도록 허용
drop policy if exists "Allow anonymous insert" on public.mbti_results;
create policy "Allow anonymous insert"
  on public.mbti_results
  for insert
  to anon
  with check (true);

-- 4) 전체 참여자 수만 안전하게 조회할 수 있는 함수 (개별 응답 데이터는 노출하지 않음)
create or replace function public.get_participant_count()
returns bigint
language sql
security definer
set search_path = public
as $$
  select count(*) from public.mbti_results;
$$;

grant execute on function public.get_participant_count() to anon;
