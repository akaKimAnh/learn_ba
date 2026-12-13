import { RabbitMascot } from "../components/RabbitMascot";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { cards, lessons, localize } from "../core/content";
import {
  masteryThreshold,
  recommend,
  score,
  totalXp,
} from "../core/learning.mjs";
import { initial, migrateBackup } from "../core/state";
import { AutosaveField } from "../components/AutosaveField";
import { Quiz } from "../features/classroom/Classroom";
import { useLearner } from "./store";
import { useLanguage } from "./language";

export function Dashboard() {
  const { state } = useLearner();
  const { t, english } = useLanguage();
  const next = recommend(lessons, state.progress);
  const recent = lessons.find((item) => item.id === state.last);
  const done = lessons.filter(
    (item) => (state.progress[item.id]?.best ?? 0) >= masteryThreshold,
  ).length;
  const due = [...cards, ...state.customCards].filter(
    (item) => (state.reviews[item.id]?.due ?? 0) <= Date.now(),
  ).length;
  const destination =
    next &&
    recent &&
    (state.progress[recent.id]?.best ?? 0) < masteryThreshold &&
    (recent.id === next.id || state.browse)
      ? recent
      : next;
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">FROM ZERO TO HERO</p>
          <h1>
            {state.welcome ||
              (state.name
                ? t(`Chào ${state.name}!`, `Hi, ${state.name}!`)
                : t("welcome"))}
          </h1>
          <p>{t("every-expert-was-once-a-beginner")}</p>
          <div className="actions">
            {destination ? (
              <Link
                className="button primary"
                to={`/classroom/${destination.id}`}
              >
                {recent?.id === destination.id
                  ? t("continue-learning")
                  : t("start-learning")}
              </Link>
            ) : (
              <Link className="button primary" to="/review">
                {t("review-lessons")}
              </Link>
            )}
            {!state.name && (
              <Link className="button" to="/welcome">
                {t("get-started")}
              </Link>
            )}
          </div>
        </div>
        <RabbitMascot
          className="dashboard-rabbit"
          label={t("m-y-a-bunny-reading-a-book")}
        />
      </section>
      <div className="summary-grid">
        <section className="panel">
          <p className="eyebrow">{t("experience")}</p>
          <strong>{totalXp(state.progress)} XP</strong>
        </section>
        <section className="panel">
          <p className="eyebrow">{t("mastered")}</p>
          <strong>
            {done}/{lessons.length}
          </strong>
        </section>
        <section className="panel">
          <p className="eyebrow">{t("cards-due")}</p>
          <strong>{due}</strong>
        </section>
      </div>
      <div className="split">
        <section className="panel">
          <h2>{t("todays-recommendation")}</h2>
          {next ? (
            <>
              <p>
                {english ? next.en : next.vi} · {next.minutes} {t("min")}
              </p>
              <Link to={`/classroom/${next.id}`}>{t("open-lesson")}</Link>
            </>
          ) : (
            <p>
              {t("you-mastered-the-available-lessons-revisit-tricky-questions")}
            </p>
          )}
        </section>
        <section className="panel">
          <h2>{t("start-at-your-pace")}</h2>
          <p>{t("try-a-few-questions-to-find-a-starting")}</p>
          <Link to="/placement">{t("take-the-placement-check")}</Link>
        </section>
      </div>
    </>
  );
}
export function Welcome() {
  const { state, update } = useLearner();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [name, setName] = useState(state.name);
  return (
    <form
      className="panel"
      onSubmit={(event) => {
        event.preventDefault();
        void update((current) => ({ ...current, name: name.trim() })).then(
          (saved) => {
            if (saved) navigate("/placement");
          },
        );
      }}
    >
      <h1>{t("welcome-to-ba-with-love")}</h1>
      <p>{t("start-with-everyday-tasks-ordering-a-tea-choosing")}</p>
      <label>
        {t("what-should-we-call-you")}
        <input
          maxLength={60}
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </label>
      <p className="muted">
        {t("your-study-record-is-stored-in-this-browser")}
      </p>
      <div className="actions">
        <button className="primary">{t("continue")}</button>
        <Link to="/roadmap">{t("view-roadmap")}</Link>
      </div>
    </form>
  );
}
export function Placement() {
  const { t, english } = useLanguage();
  const [selections, setSelections] = useState<Record<string, number>>();
  const questions = lessons
    .filter((lesson) => lesson.level === 0)
    .flatMap((lesson) =>
      localize(lesson, english)
        .questions.filter((question) => question.kind === "scenario")
        .slice(0, 1),
    );
  const next =
    lessons.find((lesson) =>
      lesson.questions.some(
        (question) =>
          question.id in (selections ?? {}) &&
          selections?.[question.id] !== question.answer,
      ),
    ) ?? lessons[0];
  return (
    <div className="panel">
      <h1>{t("placement-check")}</h1>
      <p>{t("a-short-check-on-the-available-it-lessons")}</p>
      {selections ? (
        <>
          <h2>{score(questions, selections)}%</h2>
          {questions.map((question) => (
            <p key={question.id}>
              <strong>{question.prompt}</strong>
              <br />
              {
                question.explanations[
                  selections[question.id] ?? question.answer
                ]
              }{" "}
              {selections[question.id] !== question.answer &&
                question.explanations[question.answer]}
            </p>
          ))}
          <div className="actions">
            {next && (
              <Link
                className="button primary"
                to={`/classroom/${next.id}?preview=1`}
              >
                {t("view-suggested-lesson")} · {english ? next.en : next.vi}
              </Link>
            )}
            <button onClick={() => setSelections(undefined)}>
              {t("try-again")}
            </button>
          </div>
        </>
      ) : (
        <Quiz questions={questions} submit={setSelections} />
      )}
    </div>
  );
}
export function Notebook() {
  const { state } = useLearner();
  const { t, english } = useLanguage();
  const saved = lessons.filter(
    (lesson) =>
      state.progress[lesson.id]?.note || state.progress[lesson.id]?.bookmark,
  );
  return (
    <section className="panel">
      <h1>{t("notebook")}</h1>
      {saved.length ? (
        saved.map((lesson) => (
          <div className="inset" key={lesson.id}>
            <h2>
              <Link to={`/classroom/${lesson.id}`}>
                {english ? lesson.en : lesson.vi}
              </Link>
            </h2>
            {state.progress[lesson.id]?.bookmark && <p>{t("bookmarked")}</p>}
            <p className="preserve">{state.progress[lesson.id]?.note}</p>
          </div>
        ))
      ) : (
        <p>{t("notes-and-bookmarks-from-the-classroom-will-appear")}</p>
      )}
    </section>
  );
}
export function Settings() {
  const { state, update } = useLearner();
  const { t, locale, setLanguage } = useLanguage();
  return (
    <section className="panel">
      <h1>{t("settings")}</h1>
      <AutosaveField
        label={t("display-name")}
        value={state.name}
        maxLength={60}
        save={(name) => void update((current) => ({ ...current, name }))}
      />
      <AutosaveField
        label={t("personal-welcome-message")}
        value={state.welcome}
        maxLength={140}
        save={(welcome) => void update((current) => ({ ...current, welcome }))}
      />
      <label>
        {t("theme")}
        <select
          value={state.theme}
          onChange={(event) => {
            const theme = event.target.value === "dark" ? "dark" : "light";
            void update((current) => ({ ...current, theme }));
          }}
        >
          <option value="light">{t("light")}</option>
          <option value="dark">{t("dark")}</option>
        </select>
      </label>
      <label>
        {t("lesson-text-size")} · {state.textSize}px
        <input
          type="range"
          min={14}
          max={24}
          value={state.textSize}
          onChange={(event) => {
            const textSize = Number(event.target.value);
            void update((current) => ({ ...current, textSize }));
          }}
        />
      </label>
      <label className="choice">
        <input
          type="checkbox"
          checked={state.browse}
          onChange={(event) => {
            const browse = event.target.checked;
            void update((current) => ({ ...current, browse }));
          }}
        />
        {t("allow-browsing-before-prerequisites-are-mastered")}
      </label>
      <div className="actions">
        <label>
          {t("display-language")}
          <select
            value={locale}
            onChange={(event) =>
              setLanguage(event.target.value === "en" ? "en" : "vi")
            }
          >
            <option lang="vi" value="vi">
              Tiếng Việt
            </option>
            <option lang="en" value="en">
              English
            </option>
          </select>
        </label>
        <Link to="/backup">{t("backup-and-restore")}</Link>
      </div>
    </section>
  );
}
export function Backup() {
  const { state, update } = useLearner();
  const { t } = useLanguage();
  const [status, setStatus] = useState("");
  return (
    <section className="panel">
      <h1>{t("backup-and-restore")}</h1>
      <p>{t("study-data-stays-in-this-devices-browser-clearing")}</p>
      <div className="actions">
        <button
          className="primary"
          onClick={() => {
            const url = URL.createObjectURL(
              new Blob([JSON.stringify(state, null, 2)], {
                type: "application/json",
              }),
            );
            const link = document.createElement("a");
            link.href = url;
            link.download = "ba-with-love-learner-backup.json";
            link.click();
            window.setTimeout(() => URL.revokeObjectURL(url), 1000);
          }}
        >
          {t("download-json-backup")}
        </button>
      </div>
      <label>
        {t("choose-a-backup-file-to-restore")}
        <input
          type="file"
          accept=".json,application/json"
          onChange={async (event) => {
            const file = event.target.files?.[0];
            event.target.value = "";
            if (!file) return;
            let value: unknown;
            try {
              if (file.size > 10_000_000) throw new Error("File too large");
              value = JSON.parse(await file.text());
            } catch {
              setStatus(t("could-not-read-the-backup-file"));
              return;
            }
            const restore = migrateBackup(value, state.language);
            if (!restore) {
              setStatus(t("the-file-does-not-match-the-backup-format"));
              return;
            }
            if (
              window.confirm(t("replace-the-current-data-with-this-backup"))
            ) {
              const saved = await update(() => restore);
              if (saved) setStatus(t("backup-restored"));
            }
          }}
        />
      </label>
      <button
        className="danger"
        onClick={async () => {
          if (
            window.confirm(t("erase-all-study-data-in-this-browser")) &&
            (await update(() => initial(state.language)))
          )
            setStatus(t("study-data-reset"));
        }}
      >
        {t("reset-study-data")}
      </button>
      <p role="status">{status}</p>
    </section>
  );
}
