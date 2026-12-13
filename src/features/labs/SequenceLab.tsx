import { Link } from "react-router-dom";
import { useLanguage } from "../../app/language";
import { useLearner } from "../../app/store";
import { AutosaveField } from "../../components/AutosaveField";
import { download } from "../../core/export";
import {
  maxLifelines,
  maxMessages,
  messageKinds,
  moveSequenceMessage,
  parseSequence,
  sampleSequence,
  sequenceSvg,
  validateSequence,
  type MessageKind,
  type SequenceDiagram,
  type SequenceMessage,
} from "../../core/sequenceDiagram";

const draftKey = "uml-sequence";

export function SequenceLab() {
  const { t, english } = useLanguage();
  const { state, update } = useLearner();
  const saved = state.drafts[draftKey];
  const diagram = parseSequence(saved ?? "") ?? sampleSequence(english);
  const svg = sequenceSvg(diagram);
  const issues = validateSequence(diagram);
  const names = {
    call: t("sequence-call"),
    signal: t("sequence-signal"),
    reply: t("sequence-reply"),
  };
  const issueText = {
    title: t("sequence-missing-title"),
    participants: t("sequence-missing-participants"),
    label: t("sequence-missing-label"),
    empty: t("sequence-empty"),
    reply: t("sequence-unmatched-reply"),
    "checkout-order": t("sequence-checkout-order"),
  };

  function save(edit: (draft: SequenceDiagram) => SequenceDiagram) {
    void update((current) => ({
      ...current,
      drafts: {
        ...current.drafts,
        [draftKey]: JSON.stringify(
          edit(
            parseSequence(current.drafts[draftKey] ?? "") ??
              sampleSequence(english),
          ),
        ),
      },
    }));
  }
  function changeMessage(id: string, patch: Partial<SequenceMessage>) {
    save((current) => ({
      ...current,
      messages: current.messages.map((message) =>
        message.id === id ? { ...message, ...patch } : message,
      ),
    }));
  }
  function load(correction: boolean) {
    if (!saved || window.confirm(t("sequence-replace")))
      save(() => sampleSequence(english, correction));
  }

  return (
    <section className="panel">
      <h1>{t("sequence-lab")}</h1>
      <p>{t("sequence-lab-intro")}</p>
      <div className="actions">
        <Link to="/classroom/system-07?preview=1">{t("sequence-lesson")}</Link>
        <Link to="/uml">{t("open-the-use-case-lab")}</Link>
      </div>
      <div
        className="diagram-scroll"
        tabIndex={0}
        aria-label={t("diagram-preview-scroll-to-explore")}
      >
        <img
          className="diagram-preview"
          src={"data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg)}
          alt={diagram.title || t("sequence-lab")}
        />
      </div>
      <div className="actions">
        <button onClick={() => load(false)}>{t("load-worked-example")}</button>
        <button onClick={() => load(true)}>
          {t("load-correction-exercise")}
        </button>
        <button
          onClick={() =>
            download("sequence.svg", svg, "image/svg+xml;charset=utf-8")
          }
        >
          {t("export-svg")}
        </button>
      </div>
      <section
        className="inset"
        aria-label={t("sequence-checks")}
        aria-live="polite"
      >
        <h2>{t("sequence-checks")}</h2>
        {issues.length ? (
          <ul>
            {issues.map((issue, index) => (
              <li key={index}>
                {issue.label && <strong>{issue.label} · </strong>}
                {issueText[issue.code]}
              </li>
            ))}
          </ul>
        ) : (
          <p>{t("sequence-checks-passed")}</p>
        )}
      </section>
      <AutosaveField
        label={t("sequence-title")}
        value={diagram.title}
        maxLength={70}
        save={(title) => save((current) => ({ ...current, title }))}
      />
      <h2>{t("sequence-lifelines")}</h2>
      {diagram.lifelines.map((line) => (
        <details className="inset" key={line.id}>
          <summary>{line.label || t("sequence-lifeline-name")}</summary>
          <AutosaveField
            label={t("sequence-lifeline-name")}
            value={line.label}
            maxLength={28}
            save={(label) =>
              save((current) => ({
                ...current,
                lifelines: current.lifelines.map((item) =>
                  item.id === line.id ? { ...item, label } : item,
                ),
              }))
            }
          />
          <button
            onClick={() =>
              save((current) => ({
                ...current,
                lifelines: current.lifelines.filter(
                  (item) => item.id !== line.id,
                ),
                messages: current.messages.filter(
                  (item) => item.from !== line.id && item.to !== line.id,
                ),
              }))
            }
          >
            {t("sequence-remove-lifeline")}
          </button>
        </details>
      ))}
      <button
        disabled={diagram.lifelines.length >= maxLifelines}
        onClick={() =>
          save((current) =>
            current.lifelines.length >= maxLifelines
              ? current
              : {
                  ...current,
                  lifelines: [
                    ...current.lifelines,
                    {
                      id: crypto.randomUUID(),
                      label: t("sequence-new-lifeline"),
                    },
                  ],
                },
          )
        }
      >
        {t("sequence-add-lifeline")}
      </button>
      <h2>{t("sequence-messages")}</h2>
      {diagram.messages.map((message, index) => (
        <details className="inset" key={message.id}>
          <summary>
            {index + 1}. {message.label || t("sequence-new-message")}
          </summary>
          <AutosaveField
            label={t("sequence-message-name")}
            value={message.label}
            maxLength={64}
            save={(label) => changeMessage(message.id, { label })}
          />
          <div className="split">
            {(["from", "to"] as const).map((key) => (
              <label key={key}>
                {t(key === "from" ? "sequence-from" : "sequence-to")}
                <select
                  value={message[key]}
                  onChange={(event) =>
                    changeMessage(message.id, { [key]: event.target.value })
                  }
                >
                  {diagram.lifelines.map((line) => (
                    <option key={line.id} value={line.id}>
                      {line.label}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
          <label>
            {t("sequence-message-kind")}
            <select
              value={message.kind}
              onChange={(event) =>
                changeMessage(message.id, {
                  kind: event.target.value as MessageKind,
                })
              }
            >
              {messageKinds.map((kind) => (
                <option key={kind} value={kind}>
                  {names[kind]}
                </option>
              ))}
            </select>
          </label>
          <div className="actions">
            <button
              disabled={index === 0}
              onClick={() =>
                save((current) => moveSequenceMessage(current, message.id, -1))
              }
            >
              {t("sequence-move-up")}
            </button>
            <button
              disabled={index === diagram.messages.length - 1}
              onClick={() =>
                save((current) => moveSequenceMessage(current, message.id, 1))
              }
            >
              {t("sequence-move-down")}
            </button>
            <button
              onClick={() =>
                save((current) => ({
                  ...current,
                  messages: current.messages.filter(
                    (item) => item.id !== message.id,
                  ),
                }))
              }
            >
              {t("sequence-remove-message")}
            </button>
          </div>
        </details>
      ))}
      <button
        disabled={
          diagram.lifelines.length < 2 || diagram.messages.length >= maxMessages
        }
        onClick={() =>
          save((current) => {
            const [from, to] = current.lifelines;
            if (!from || !to || current.messages.length >= maxMessages)
              return current;
            return {
              ...current,
              messages: [
                ...current.messages,
                {
                  id: crypto.randomUUID(),
                  from: from.id,
                  to: to.id,
                  kind: "call",
                  label: t("sequence-new-message"),
                },
              ],
            };
          })
        }
      >
        {t("sequence-add-message")}
      </button>
    </section>
  );
}
