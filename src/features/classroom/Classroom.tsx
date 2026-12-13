import { toolPractice } from "../../content/tool-practice";
import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { lessons, localize, sources } from "../../core/content";
import type { Exercise, Lesson, Question } from "../../core/domain";
import type { LocalizedLesson } from "../../core/lessonLanguage";
import {
  masteryThreshold,
  recommend,
  score,
  steps,
} from "../../core/learning.mjs";
import { emptyProgress, localDay, type Progress } from "../../core/state";
import { useLearner } from "../../app/store";
import { useLanguage, type UiKey } from "../../app/language";
import { AutosaveField } from "../../components/AutosaveField";
import { List, MarkdownLine } from "../../components/Text";

function Practice({
  exercise,
  answer,
  save,
}: {
  exercise: Exercise;
  answer: string;
  save: (value: string) => void;
}) {
  const { t } = useLanguage();
  const [hints, setHints] = useState(0);
  const [solution, setSolution] = useState(false);
  return (
    <>
      <p>{exercise.prompt}</p>
      <AutosaveField
        label={t("your-answer")}
        value={answer}
        save={save}
        rows={5}
      />
      <div className="actions">
        {hints < exercise.hints.length && (
          <button onClick={() => setHints(hints + 1)}>
            {t("reveal-a-hint")}
          </button>
        )}
        <button
          disabled={!answer.trim()}
          aria-expanded={solution}
          onClick={() => setSolution(!solution)}
        >
          {solution ? t("hide-model-answer") : t("show-model-answer")}
        </button>
      </div>
      {hints > 0 && <List ordered values={exercise.hints.slice(0, hints)} />}
      {solution && answer.trim() && (
        <div className="inset">
          <h3>{t("model-answer")}</h3>
          <p>{exercise.solution}</p>
          <h3>{t("self-assessment")}</h3>
          {exercise.rubric.map((item) => (
            <label className="choice" key={item}>
              <input type="checkbox" />
              {item}
            </label>
          ))}
        </div>
      )}
    </>
  );
}

export function Quiz({
  questions,
  submit,
}: {
  questions: Question[];
  submit: (selections: Record<string, number>) => void;
}) {
  const { t } = useLanguage();
  const [selections, setSelections] = useState<Record<string, number>>({});
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submit(selections);
      }}
    >
      {questions.map((question, index) => (
        <fieldset key={question.id}>
          <legend>
            {index + 1}. {question.prompt}
          </legend>
          {question.options.map((option, n) => (
            <label className="choice" key={option}>
              <input
                type="radio"
                name={question.id}
                checked={selections[question.id] === n}
                onChange={() =>
                  setSelections({ ...selections, [question.id]: n })
                }
              />
              {option}
            </label>
          ))}
        </fieldset>
      ))}
      <button
        className="primary"
        disabled={Object.keys(selections).length !== questions.length}
      >
        {t("submit-answers")}
      </button>
    </form>
  );
}

function LessonReferences({ lesson }: { lesson: Lesson }) {
  const { t } = useLanguage();
  return (
    <footer
      className="lesson-references"
      aria-labelledby="lesson-references-heading"
    >
      <h2 id="lesson-references-heading">{t("lesson-sources")}</h2>
      <ul>
        {[
          ...new Set([
            ...lesson.references,
            ...(toolPractice[lesson.id] ?? []).flatMap(
              (item) => item.references,
            ),
          ]),
        ].map((id) => {
          const source = sources[id];
          if (!source) return null;
          return (
            <li key={id}>
              <a href={source.url} target="_blank" rel="noopener noreferrer">
                {source.title}
              </a>
            </li>
          );
        })}
      </ul>
    </footer>
  );
}

function LessonToolPractice({ lessonId }: { lessonId: string }) {
  const { english, t } = useLanguage();
  const practices = toolPractice[lessonId];
  if (!practices?.length) return null;
  const language = english ? 1 : 0;
  return (
    <section className="inset" aria-labelledby="lesson-tool-practice">
      <h2 id="lesson-tool-practice">{t("tool-practice")}</h2>
      {practices.map((practice) => (
        <div key={practice.title[0]}>
          <h3>
            {practice.tool} · {practice.title[language]}
          </h3>
          <p>{practice.setup[language]}</p>
          <ol>
            {practice.steps.map((step) => (
              <li key={step[0]}>{step[language]}</li>
            ))}
          </ol>
          <p>
            <strong>{t("check-your-result")}</strong>
          </p>
          <p>{practice.check[language]}</p>
          {practice.alternative && (
            <Link to={practice.alternative.route}>
              {practice.alternative.label[language]}
            </Link>
          )}
        </div>
      ))}
    </section>
  );
}

function ClassroomContent({ lesson }: { lesson: LocalizedLesson }) {
  const { state, update } = useLearner();
  const { t, english } = useLanguage();
  const [query] = useSearchParams();
  const preview = query.get("preview") === "1";
  const [focus, setFocus] = useState(false);
  const [diagram, setDiagram] = useState(0);
  const [retry, setRetry] = useState(false);
  const progress = state.progress[lesson.id] ?? emptyProgress();
  const step = progress.step;
  const latest = progress.answers[progress.answers.length - 1];
  const names = steps.map((key) => t(key as UiKey));
  const save = (change: (current: Progress) => Progress) => {
    void update((current) => {
      const value = change(current.progress[lesson.id] ?? emptyProgress());
      return {
        ...current,
        last: lesson.id,
        progress: { ...current.progress, [lesson.id]: value },
        activity: [...new Set([...current.activity, localDay()])],
      };
    });
  };
  function go(number: number) {
    save((current) => ({
      ...current,
      step: number,
      visited: [...new Set([...current.visited, current.step, number])],
    }));
    window.scrollTo(0, 0);
  }
  const ready = lesson.prerequisites.every(
    (id) => (state.progress[id]?.best ?? 0) >= masteryThreshold,
  );
  if (!ready && !state.browse && !preview)
    return (
      <section className="panel">
        <h1>{lesson.title}</h1>
        <p>{t("master-the-prerequisites-to-continue-you-can-enable")}</p>
        <div className="actions">
          {lesson.prerequisites.map((id) => (
            <Link key={id} className="button" to={`/classroom/${id}`}>
              {lessons.find((item) => item.id === id)?.[english ? "en" : "vi"]}
            </Link>
          ))}
          <Link to={`/classroom/${lesson.id}?preview=1`}>
            {t("preview-lesson-and-sources")}
          </Link>
          <Link to="/settings">{t("settings")}</Link>
        </div>
        <LessonReferences lesson={lesson} />
      </section>
    );
  const draftKey = step === 5 ? "guided" : "independent";
  const wrong = lesson.questions.filter(
    (question) => latest?.selections[question.id] !== question.answer,
  );
  const quizQuestions = retry && wrong.length ? wrong : lesson.questions;
  const render = () => {
    switch (step) {
      case 0:
        return <p className="lead">{lesson.scenario}</p>;
      case 1:
        return <List values={lesson.objectives} />;
      case 2:
        return (
          <>
            {lesson.lecture.map((part) => (
              <p key={part}>
                <MarkdownLine value={part} />
              </p>
            ))}
            <h3>{t("key-terms")}</h3>
            <dl>
              {lesson.terms.map((term) => (
                <div key={term.en}>
                  <dt lang="en">
                    {term.en} <small>{term.pronunciation}</small>
                  </dt>
                  <dd>
                    {term.definition}
                    <p lang="en">{term.sentence}</p>
                  </dd>
                </div>
              ))}
            </dl>
            <h3>{t("everyday-example")}</h3>
            <p>{lesson.everyday}</p>
            <h3>{t("workplace-example")}</h3>
            <p>{lesson.professional}</p>
          </>
        );
      case 3:
        return (
          <>
            <div className="diagram">
              {lesson.visual.map((node, index) => (
                <button
                  key={node.label}
                  aria-pressed={diagram === index}
                  onClick={() => setDiagram(index)}
                >
                  {node.label}
                </button>
              ))}
            </div>
            <p className="inset" aria-live="polite">
              {lesson.visual[diagram]?.detail}
            </p>
          </>
        );
      case 4:
        return (
          <>
            <List ordered values={lesson.worked} />
            <div className="inset">
              <h3>{t("clear-example")}</h3>
              <p>{lesson.correct}</p>
              <h3>{t("misleading-example")}</h3>
              <p>{lesson.incorrect}</p>
            </div>
            <h3>{t("common-mistakes")}</h3>
            <List values={lesson.mistakes} />
          </>
        );
      case 5:
      case 6:
        return (
          <Practice
            key={draftKey}
            exercise={lesson[draftKey]}
            answer={progress.drafts[draftKey] ?? ""}
            save={(value) =>
              save((current) => ({
                ...current,
                drafts: { ...current.drafts, [draftKey]: value },
              }))
            }
          />
        );
      case 7:
        return (
          <Quiz
            questions={quizQuestions}
            submit={(selected) => {
              save((current) => {
                const previous = current.answers[current.answers.length - 1];
                const selections = retry
                  ? { ...previous?.selections, ...selected }
                  : selected;
                const result = score(lesson.questions, selections);
                return {
                  ...current,
                  step: 8,
                  visited: [...new Set([...current.visited, 7, 8])],
                  best: ready ? Math.max(current.best, result) : current.best,
                  answers: [
                    ...current.answers,
                    {
                      selections,
                      score: result,
                      date: new Date().toISOString(),
                    },
                  ],
                };
              });
              setRetry(false);
            }}
          />
        );
      case 8:
        return latest ? (
          <>
            <p className="lead">
              {latest.score}% ·{" "}
              {latest.score >= masteryThreshold
                ? ready
                  ? t("mastered-2")
                  : t("practice-score")
                : t("needs-review")}
            </p>
            {lesson.questions.map((question) => (
              <div className="inset" key={question.id}>
                <strong>{question.prompt}</strong>
                <p>
                  {t("answer")} · {question.options[question.answer]}
                </p>
                <p>
                  {
                    question.explanations[
                      latest.selections[question.id] ?? question.answer
                    ]
                  }
                </p>
                {latest.selections[question.id] !== question.answer && (
                  <p>{question.explanations[question.answer]}</p>
                )}
              </div>
            ))}
            {wrong.length > 0 && (
              <button
                onClick={() => {
                  setRetry(true);
                  go(7);
                }}
              >
                {t("retry-missed-questions")}
              </button>
            )}
          </>
        ) : (
          <button onClick={() => go(7)}>{t("take-the-knowledge-check")}</button>
        );
      default:
        return (
          <>
            <List values={lesson.takeaways} />
            <h3>{t("completion-criteria")}</h3>
            <List values={lesson.completion} />
            <h3>{t("interview-practice")}</h3>
            {lesson.interviews.map((item) => (
              <details key={item.prompt}>
                <summary>{item.prompt}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
            {lesson.id === "it-07" && (
              <Link className="button" to="/api">
                {t("try-a-request-in-the-api-lab")}
              </Link>
            )}
            <Link
              className="button primary"
              to={`/classroom/${recommend(lessons, state.progress)?.id ?? lesson.id}`}
            >
              {t("recommended-lesson")}
            </Link>
          </>
        );
    }
  };
  return (
    <div className={focus ? "classroom focus-reading" : "classroom"}>
      <article
        className="panel classroom-body"
        style={{ fontSize: `${state.textSize}px` }}
      >
        <div className="actions">
          <Link to="/roadmap">{t("roadmap")}</Link>
          <span>
            · {lesson.minutes} {t("min")} ·{" "}
            {t(`difficulty-${lesson.difficulty}`)}
          </span>
          <button aria-pressed={focus} onClick={() => setFocus(!focus)}>
            {t("focus-mode")}
          </button>
        </div>
        <h1>{lesson.title}</h1>
        {!ready && (
          <p className="notice">
            {t("preview-mode-complete-the-prerequisites-before-taking-the")}
          </p>
        )}
        <div className="progress-row">
          <progress
            max={steps.length}
            value={new Set([...progress.visited, step]).size}
            aria-label={t("reading-progress")}
          />{" "}
          <span>
            {step + 1}/{steps.length}
          </span>
        </div>
        <h2 className={progress.highlight ? "highlight" : ""}>{names[step]}</h2>
        {render()}
        <div className="actions classroom-controls">
          <button disabled={step === 0} onClick={() => go(step - 1)}>
            {t("previous-section")}
          </button>
          <button
            className="primary"
            disabled={step === steps.length - 1}
            onClick={() => {
              setRetry(false);
              go(step + 1);
            }}
          >
            {t("next-section")}
          </button>
        </div>
        <LessonToolPractice lessonId={lesson.id} />
        <LessonReferences lesson={lesson} />
      </article>
      {!focus && (
        <aside className="panel lesson-aside">
          <h2>{t("in-this-lesson")}</h2>
          {names.map((name, index) => (
            <button
              className="section-link"
              key={name}
              aria-current={step === index ? "step" : undefined}
              onClick={() => {
                setRetry(false);
                go(index);
              }}
            >
              {name}
            </button>
          ))}
          <div className="actions">
            <button
              aria-pressed={progress.bookmark}
              onClick={() =>
                save((current) => ({ ...current, bookmark: !current.bookmark }))
              }
            >
              {t("bookmark")}
            </button>
            <button
              aria-pressed={progress.highlight}
              onClick={() =>
                save((current) => ({
                  ...current,
                  highlight: !current.highlight,
                }))
              }
            >
              {t("highlight")}
            </button>
          </div>
          <AutosaveField
            label={t("my-notes")}
            rows={4}
            value={progress.note}
            save={(note) => save((current) => ({ ...current, note }))}
          />
        </aside>
      )}
    </div>
  );
}

export function Classroom() {
  const { id } = useParams();
  const { t, english } = useLanguage();
  const lesson = lessons.find((item) => item.id === id);
  return lesson ? (
    <ClassroomContent key={lesson.id} lesson={localize(lesson, english)} />
  ) : (
    <Link to="/roadmap">{t("choose-a-lesson")}</Link>
  );
}
