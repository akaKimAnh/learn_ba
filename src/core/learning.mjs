export const masteryThreshold = 80;
export const steps = [
  "lesson-intro",
  "lesson-objectives",
  "lesson-lecture",
  "lesson-diagram",
  "lesson-example",
  "lesson-guided",
  "lesson-independent",
  "lesson-check",
  "lesson-feedback",
  "lesson-summary",
];

export function score(questions, selections) {
  if (!questions.length) return 0;
  const correct = questions.filter(
    (question) => selections[question.id] === question.answer,
  ).length;
  return Math.floor((correct * 100) / questions.length);
}

export function recommend(lessons, progress) {
  return lessons.find(
    (lesson) =>
      (progress[lesson.id]?.best ?? 0) < masteryThreshold &&
      lesson.prerequisites.every(
        (id) => (progress[id]?.best ?? 0) >= masteryThreshold,
      ),
  );
}

export function scheduleReview(previous, rating, now = Date.now()) {
  const intervals = [1, 3, 7, 14, 30];
  const last = previous?.stage ?? -1;
  const stage =
    rating === "again"
      ? 0
      : Math.min(last + (rating === "easy" ? 2 : 1), intervals.length - 1);
  return {
    stage,
    misses: (previous?.misses ?? 0) + Number(rating === "again"),
    due: now + intervals[stage] * 86_400_000,
  };
}

export function totalXp(progress) {
  return Object.values(progress).reduce(
    (sum, lesson) =>
      sum +
      (lesson.visited.length === steps.length ? 10 : 0) +
      (lesson.best >= masteryThreshold ? 25 : 0),
    0,
  );
}
