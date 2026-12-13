import type { Lesson, Question } from "./domain";
import type { Progress, Review } from "./state";
export const masteryThreshold: number;
export const steps: string[];
export function score(
  questions: Question[],
  selections: Record<string, number>,
): number;
export function recommend(
  lessons: Lesson[],
  progress: Record<string, Progress>,
): Lesson | undefined;
export function scheduleReview(
  previous: Review | undefined,
  rating: "again" | "good" | "easy",
  now?: number,
): Review;
export function totalXp(progress: Record<string, Progress>): number;
