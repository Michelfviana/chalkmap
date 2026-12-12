import type { Lesson } from "@/types/lesson";
import { agentesIa } from "./agentes-ia";
import { comoFuncionaUmLlm } from "./como-funciona-um-llm";
import { comoUsarUmLlm } from "./como-usar-um-llm";
import { mapaDasIas } from "./mapa-das-ias";
import { oQueEIa } from "./o-que-e-ia";

// Ordered as a course: what AI is, how an LLM works, how to use one, then tools and agents.
export const LESSONS: Lesson[] = [oQueEIa, comoFuncionaUmLlm, comoUsarUmLlm, mapaDasIas, agentesIa];

export const DEFAULT_LESSON: Lesson = oQueEIa;

export function getLessonBySlug(slug: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.slug === slug);
}
