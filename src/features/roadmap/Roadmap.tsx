import { RabbitMascot } from "../../components/RabbitMascot";
import { Link } from "react-router-dom";
import { useLanguage, type UiKey } from "../../app/language";
import { useLearner } from "../../app/store";
import { roadmapOutcomes } from "../../content/roadmap-outcomes";
import { lessons, levels } from "../../core/content";
import { masteryThreshold, recommend, steps } from "../../core/learning.mjs";
import "./roadmap.css";

const stages = levels.map((name, index) => ({
  name,
  lessons: lessons.filter((lesson) => lesson.level === index),
}));

export function Roadmap() {
  const { state } = useLearner();
  const { t, english } = useLanguage();
  const mastered = (id: string) =>
    (state.progress[id]?.best ?? 0) >= masteryThreshold;
  const next = recommend(lessons, state.progress);
  const recent = lessons.find(({ id }) => id === state.last);
  const resume =
    recent && !mastered(recent.id) && recent.prerequisites.every(mastered)
      ? recent
      : next;
  const totalMastered = lessons.filter(({ id }) => mastered(id)).length;
  const stageByState = t("roadmap-stage");

  return (
    <div className="journey">
      <section className="journey-intro" aria-labelledby="journey-heading">
        <div>
          <h1 id="journey-heading">{t("your-ba-journey")}</h1>
          <p>{t("roadmap-intro")}</p>
          <div className="journey-progress">
            <label htmlFor="journey-mastery">
              {totalMastered}/{lessons.length} {t("roadmap-lessons-mastered")}
            </label>
            <progress
              id="journey-mastery"
              value={totalMastered}
              max={lessons.length}
            />
          </div>
          {resume ? (
            <div className="journey-resume">
              <Link className="button primary" to={`/classroom/${resume.id}`}>
                {t("continue-learning")} <span aria-hidden="true">→</span>
              </Link>
              <p>{english ? resume.en : resume.vi}</p>
            </div>
          ) : (
            <Link className="button primary" to="/exams?exam=final">
              {t("comprehensive-final-exam")} <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
        <RabbitMascot className="journey-rabbit" />
      </section>
      <ol className="journey-stages" start={0} aria-label={t("roadmap-stages")}>
        {stages.map((stage, index) => {
          const completed = stage.lessons.filter(({ id }) =>
            mastered(id),
          ).length;
          const active = index === resume?.level;
          const complete =
            stage.lessons.length > 0 && completed === stage.lessons.length;
          return (
            <li
              className="journey-stage"
              key={stage.name}
              data-status={
                complete ? "mastered" : active ? "current" : "future"
              }
            >
              <span className="journey-stop" aria-hidden="true">
                {complete ? "✓" : index}
              </span>
              <details
                className="journey-card"
                aria-current={active ? "step" : undefined}
              >
                <summary>
                  <span className="journey-stage-label">
                    {stageByState} {index}
                    {active && (
                      <span className="journey-here">
                        {t("roadmap-you-are-here")}
                      </span>
                    )}
                  </span>
                  <span className="journey-stage-title">{t(stage.name)}</span>
                  <span className="journey-stage-progress">
                    {completed}/{stage.lessons.length}{" "}
                    {t("roadmap-lessons-mastered")}
                  </span>
                </summary>
                <div className="journey-stage-body">
                  <p>{roadmapOutcomes[index]?.[english ? 1 : 0]}</p>
                  <ul className="journey-lessons">
                    {stage.lessons.map((lesson) => {
                      const progress = state.progress[lesson.id];
                      const ready = lesson.prerequisites.every(mastered);
                      const done = mastered(lesson.id);
                      const title = english ? lesson.en : lesson.vi;
                      const status: UiKey = done
                        ? "mastered-2"
                        : progress?.visited.length === steps.length
                          ? "read-all-sections"
                          : progress?.visited.length
                            ? "roadmap-reading"
                            : ready
                              ? "ready-to-study"
                              : "prerequisites-required";
                      return (
                        <li className="journey-lesson" key={lesson.id}>
                          <Link
                            className="journey-lesson-main"
                            to={`/classroom/${lesson.id}`}
                            aria-current={
                              lesson.id === resume?.id ? "step" : undefined
                            }
                          >
                            <strong>{title}</strong>
                            <small>
                              {lesson.minutes} {t("min")} · {t(status)}
                            </small>
                            {!ready &&
                              !done &&
                              status !== "prerequisites-required" && (
                                <small>{t("prerequisites-required")}</small>
                              )}
                          </Link>
                          {!ready && !state.browse && !done && (
                            <Link
                              className="journey-preview"
                              to={`/classroom/${lesson.id}?preview=1`}
                              aria-label={t("roadmap-preview") + " · " + title}
                            >
                              {t("roadmap-preview")}
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </details>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
