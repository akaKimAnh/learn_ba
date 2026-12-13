export interface Exercise {
  prompt: string;
  hints: string[];
  solution: string;
  rubric: string[];
}
export interface Question {
  id: string;
  kind: "knowledge" | "scenario";
  prompt: string;
  options: string[];
  answer: number;
  explanations: string[];
}
export interface Term {
  en: string;
  vi: string;
  pronunciation: string;
  sentence: string;
}
export interface Lesson {
  id: string;
  level: number;
  module: string;
  vi: string;
  en: string;
  minutes: number;
  difficulty: "introductory" | "foundation" | "applied" | "advanced";
  prerequisites: string[];
  objectives: string[];
  scenario: string;
  lecture: string[];
  terms: Term[];
  everyday: string;
  professional: string;
  visual: { label: string; detail: string }[];
  worked: string[];
  correct: string;
  incorrect: string;
  mistakes: string[];
  guided: Exercise;
  independent: Exercise;
  questions: Question[];
  cards: { front: string; back: string }[];
  interviews: { prompt: string; answer: string }[];
  takeaways: string[];
  references: string[];
  completion: string[];
}
