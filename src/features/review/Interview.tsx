import { Link, useSearchParams } from "react-router-dom";
import { useLanguage } from "../../app/language";
import { useLearner } from "../../app/store";
import { AutosaveField } from "../../components/AutosaveField";
import { lessons, localize } from "../../core/content";

export function Interview() {
  const { t, english } = useLanguage();
  const { state, update } = useLearner();
  const [params, setParams] = useSearchParams();
  const current =
    lessons.find((lesson) => lesson.id === params.get("lesson")) ?? lessons[0];
  if (!current) return null;
  const lesson = localize(current, english);
  return (
    <section className="panel">
      <h1>{t("interview-center")}</h1>
      <p>{t("draft-an-answer-in-your-own-words-then")}</p>
      <Link to="/company">{t("try-a-stakeholder-interview")}</Link>
      <label>
        {t("topic")}
        <select
          value={current.id}
          onChange={(event) => setParams({ lesson: event.target.value })}
        >
          {lessons.map((item) => (
            <option key={item.id} value={item.id}>
              {english ? item.en : item.vi}
            </option>
          ))}
        </select>
      </label>
      {lesson.interviews.map((item, index) => {
        const id = "interview-" + lesson.id + "-" + index;
        const draft = state.drafts[id] ?? "";
        return (
          <div className="inset" key={id}>
            <h2>{item.prompt}</h2>
            <AutosaveField
              label={t("your-answer-2")}
              rows={5}
              value={draft}
              save={(value) =>
                void update((current) => ({
                  ...current,
                  drafts: { ...current.drafts, [id]: value },
                }))
              }
            />
            {draft.trim() && (
              <details>
                <summary>{t("read-the-model-answer")}</summary>
                <p>{item.answer}</p>
                <label className="choice">
                  <input type="checkbox" />
                  {t("i-gave-an-example-and-explained-my-reasoning")}
                </label>
              </details>
            )}
          </div>
        );
      })}
    </section>
  );
}
