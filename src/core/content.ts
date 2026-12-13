import type { Lesson } from "./domain";
import { lessonInLanguage, type EnglishLesson } from "./lessonLanguage";
import raw from "../content/lessons.vi.json";
import translations from "../content/lessons.en.json";
import sourceData from "../content/sources.json";

export const lessons = raw as Lesson[];
export const sources: Record<string, { title: string; url: string }> =
  sourceData;
export const levels = [
  "level-0",
  "level-1",
  "level-2",
  "level-3",
  "level-4",
  "level-5",
  "level-6",
  "level-7",
  "level-8",
  "level-9",
  "level-10",
  "level-11",
  "level-12",
  "level-13",
  "level-14",
] as const;
export const cards = lessons.flatMap((lesson) =>
  lesson.cards.map((card, index) => ({
    ...card,
    id: `${lesson.id}-card-${index + 1}`,
  })),
);

const englishContent: Readonly<Record<string, EnglishLesson>> = translations;

export function localize(lesson: Lesson, english: boolean) {
  if (!english) return lessonInLanguage(lesson);
  const translation = englishContent[lesson.id];
  if (!translation) throw new Error(`Missing English lesson: ${lesson.id}`);
  return lessonInLanguage(lesson, translation);
}
