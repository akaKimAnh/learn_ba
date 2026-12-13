import { Link } from "react-router-dom";
import { useLanguage } from "../../app/language";
import { useLearner } from "../../app/store";
import { lessons } from "../../core/content";
import { masteryThreshold, steps, totalXp } from "../../core/learning.mjs";
import { localDay } from "../../core/state";

function daysBefore(count: number) {
  return Array.from({ length: count }, (_, offset) => {
    const date = new Date();
    date.setDate(date.getDate() - offset);
    return localDay(date);
  });
}

export function Analytics() {
  const { state, update } = useLearner();
  const { english, t } = useLanguage();
  const history = new Set(state.activity);
  const week = daysBefore(7);
  const month = daysBefore(28);
  const weekly = week.filter((day) => history.has(day)).length;
  const goal = Math.min(
    7,
    Math.max(1, Number(state.drafts["weekly-goal"]) || 3),
  );
  const mastered = lessons.filter(
    (lesson) => (state.progress[lesson.id]?.best ?? 0) >= masteryThreshold,
  ).length;
  const read = lessons.filter(
    (lesson) => state.progress[lesson.id]?.visited.length === steps.length,
  ).length;
  const xp = totalXp(state.progress);
  let streak = 0;
  const today = month[0];
  const previous = today && history.has(today) ? 0 : 1;
  const streakDays = daysBefore(history.size + 2).slice(previous);
  for (const date of streakDays) {
    if (!history.has(date)) break;
    streak++;
  }
  const badges = [
    {
      title: t("first-milestone"),
      hint: t("master-your-first-lesson"),
      unlocked: mastered >= 1,
    },
    {
      title: t("small-steps"),
      hint: t("study-on-any-three-days"),
      unlocked: history.size >= 3,
    },
    {
      title: t("ready-for-the-next-level"),
      hint: t("pass-the-verified-it-level-exam"),
      unlocked: Number(state.drafts["exam-0-best"]) >= masteryThreshold,
    },
  ];
  return (
    <>
      <section className="panel">
        <h1>{t("study-progress")}</h1>
        <div className="summary-grid">
          <div className="inset">
            <strong>{xp}</strong>
            <p>XP</p>
          </div>
          <div className="inset">
            <strong>
              {read}/{lessons.length}
            </strong>
            <p>{t("read-all-sections")}</p>
          </div>
          <div className="inset">
            <strong>
              {mastered}/{lessons.length}
            </strong>
            <p>{t("mastered-2")}</p>
          </div>
        </div>
        <p>
          {today && history.has(today)
            ? t("you-studied-today")
            : t("no-classroom-activity-yet-today")}
        </p>
        <p>
          {t("consecutive-study-days")} · {streak}
        </p>
        <label>
          {t("weekly-goal-in-study-days")}
          <select
            value={goal}
            onChange={(event) => {
              const weeklyGoal = event.target.value;
              void update((current) => ({
                ...current,
                drafts: { ...current.drafts, "weekly-goal": weeklyGoal },
              }));
            }}
          >
            {Array.from({ length: 7 }, (_, i) => (
              <option key={i} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>
        </label>
        <p>
          {t("last-7-days")} · {weekly}/{goal}
        </p>
        <div
          className="study-calendar"
          role="list"
          aria-label={t("last-28-study-days")}
        >
          {[...month].reverse().map((day) => {
            const label = new Intl.DateTimeFormat(english ? "en" : "vi", {
              day: "numeric",
              month: "numeric",
            }).format(new Date(day + "T12:00:00"));
            const active = history.has(day);
            return (
              <div
                key={day}
                role="listitem"
                title={label + " · " + (active ? t("studied") : t("rest"))}
                className={active ? "studied" : ""}
              >
                <span>{label}</span>
                <span className="sr-only">
                  {active ? t("studied") : t("rest")}
                </span>
                {active && <span aria-hidden="true"> ✓</span>}
              </div>
            );
          })}
        </div>
      </section>
      <section className="panel">
        <h2>{t("achievements")}</h2>
        {badges.map((badge) => (
          <div className="inset" key={badge.title}>
            <strong>{badge.title}</strong>
            <p>
              {badge.hint} · {badge.unlocked ? t("earned") : t("in-progress")}
            </p>
          </div>
        ))}
        <Link className="button" to="/roadmap">
          {t("open-roadmap")}
        </Link>
      </section>
    </>
  );
}
