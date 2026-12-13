import { useState } from "react";
import { useLanguage } from "../../app/language";
import { useLearner } from "../../app/store";
import { AutosaveField } from "../../components/AutosaveField";
import { requirementTasks } from "../../content/requirements";

export function RequirementLab() {
  const { t, english } = useLanguage();
  const { state, update } = useLearner();
  const [index, setIndex] = useState(0);
  const [revealedHint, setHint] = useState(false);
  const [revealedModel, setModel] = useState(false);
  const active = requirementTasks[index];
  const locale = english ? 1 : 0;
  if (!active) return null;
  const id = "requirement-" + active.id;
  const draft = state.drafts[id] ?? "";
  const selected = draft ? Number(draft) : -1;
  const save = (value: string) =>
    void update((current) => ({
      ...current,
      drafts: { ...current.drafts, [id]: value },
    }));
  return (
    <section className="panel">
      <h1>{t("requirement-lab")}</h1>
      <label>
        {t("choose-a-skill")}
        <select
          value={index}
          onChange={(event) => {
            setIndex(Number(event.target.value));
            setHint(false);
            setModel(false);
          }}
        >
          {requirementTasks.map((task, n) => (
            <option value={n} key={task.id}>
              {task.skill[locale]}
            </option>
          ))}
        </select>
      </label>
      <p className="lead">{active.prompt[locale]}</p>
      {active.options ? (
        <fieldset>
          <legend>{t("choose-an-answer")}</legend>
          {active.options.map((option, number) => (
            <label className="choice" key={option[0]}>
              <input
                type="radio"
                name={id}
                checked={selected === number}
                onChange={() => {
                  setModel(false);
                  save(String(number));
                }}
              />
              {option[locale]}
            </label>
          ))}
        </fieldset>
      ) : (
        <AutosaveField
          key={id}
          rows={6}
          label={t("your-answer-2")}
          value={draft}
          save={save}
        />
      )}
      <div className="actions">
        <button
          aria-expanded={revealedHint}
          onClick={() => setHint(!revealedHint)}
        >
          {t("hint")}
        </button>
        <button
          className="primary"
          aria-expanded={revealedModel}
          disabled={!draft.trim()}
          onClick={() => setModel(!revealedModel)}
        >
          {t("check-answer")}
        </button>
      </div>
      {revealedHint && <p className="inset">{active.hint[locale]}</p>}
      {revealedModel && (
        <div className="inset" aria-live="polite">
          {active.options && (
            <strong>
              {active.answer === selected
                ? t("correct")
                : t("review-the-reasoning")}
            </strong>
          )}
          <p>{active.model[locale]}</p>
          {!active.options && (
            <label className="choice">
              <input type="checkbox" />
              {active.check[locale]}
            </label>
          )}
        </div>
      )}
    </section>
  );
}
