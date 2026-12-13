import type { Lesson } from "./domain";

export type EnglishLesson = Pick<
  Lesson,
  | "module"
  | "objectives"
  | "scenario"
  | "lecture"
  | "everyday"
  | "professional"
  | "visual"
  | "worked"
  | "correct"
  | "incorrect"
  | "mistakes"
  | "guided"
  | "independent"
  | "interviews"
  | "takeaways"
  | "completion"
> & {
  termDefinitions: Record<string, string>;
  questions: Record<
    string,
    Pick<Lesson["questions"][number], "prompt" | "options" | "explanations">
  >;
};

export type LocalizedLesson = Omit<Lesson, "terms"> & {
  title: string;
  terms: (Lesson["terms"][number] & { definition: string })[];
};

export function lessonInLanguage(
  lesson: Lesson,
  translation?: EnglishLesson,
): LocalizedLesson {
  if (!translation) {
    return {
      ...lesson,
      title: lesson.vi,
      terms: lesson.terms.map((term) => ({ ...term, definition: term.vi })),
    };
  }

  const { questions, termDefinitions, ...text } = translation;
  return {
    ...lesson,
    ...text,
    title: lesson.en,
    questions: lesson.questions.map((question) => {
      const localized = questions[question.id];
      if (!localized)
        throw new Error(`Missing English question: ${question.id}`);
      return {
        ...question,
        prompt: localized.prompt,
        options: localized.options,
        explanations: localized.explanations,
      };
    }),
    terms: lesson.terms.map((term) => {
      const definition = termDefinitions[term.en];
      if (!definition)
        throw new Error(`Missing English term: ${lesson.id} · ${term.en}`);
      return { ...term, definition };
    }),
  };
}
