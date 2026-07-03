"use server";

import { supabase } from "@/lib/supabase";
import type { Dimension } from "@/lib/questions";

export async function submitQuizResult(mbtiResult: string, answers: Dimension[]) {
  const { error } = await supabase
    .from("mbti_results")
    .insert({ mbti_result: mbtiResult, answers });

  if (error) {
    console.error("Failed to save quiz result:", error.message);
  }
}

export async function getParticipantCount(): Promise<number> {
  const { data, error } = await supabase.rpc("get_participant_count");

  if (error || data == null) {
    console.error("Failed to fetch participant count:", error?.message);
    return 0;
  }

  return Number(data);
}
