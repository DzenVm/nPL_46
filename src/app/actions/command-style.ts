"use server";

import { ARCHETYPES, QUESTIONS, type ArchetypeId } from "@/components/command-style-test/data";
import type { CommandStyleState } from "./command-style.types";

export async function scoreCommandStyle(
  _prevState: CommandStyleState,
  formData: FormData,
): Promise<CommandStyleState> {
  const scores: Partial<Record<ArchetypeId, number>> = {};
  let answered = 0;

  for (const question of QUESTIONS) {
    const chosen = formData.get(question.id);
    if (typeof chosen !== "string") continue;
    const option = question.options.find((candidate) => candidate.id === chosen);
    if (!option) continue;
    answered += 1;
    for (const [archetypeId, points] of Object.entries(option.points)) {
      scores[archetypeId as ArchetypeId] = (scores[archetypeId as ArchetypeId] ?? 0) + points;
    }
  }

  if (answered < QUESTIONS.length) {
    return {
      result: null,
      answeredCount: answered,
      error: "Test składa się z pięciu pytań — brakuje jeszcze odpowiedzi.",
    };
  }

  let best: ArchetypeId = ARCHETYPES[0].id;
  let bestScore = -1;
  for (const archetype of ARCHETYPES) {
    const score = scores[archetype.id] ?? 0;
    if (score > bestScore) {
      bestScore = score;
      best = archetype.id;
    }
  }

  return { result: best, answeredCount: answered, error: null };
}
