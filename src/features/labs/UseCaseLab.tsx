import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../app/language";
import { useLearner } from "../../app/store";
import { AutosaveField } from "../../components/AutosaveField";
import { download } from "../../core/export";
import {
  maxUseCaseElements,
  maxUseCaseRelations,
  parseUseCaseDiagram,
  relationKinds,
  sampleUseCases,
  useCaseSvg,
  validateUseCases,
  type RelationKind,
  type UseCaseDiagram,
  type UseCaseElement,
} from "../../core/useCaseDiagram";

const draftKey = "uml-use-case";

export function UseCaseLab() {
  const { t, english } = useLanguage();
  const { state, update } = useLearner();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [kind, setKind] = useState<RelationKind>("association");
  const saved = state.drafts[draftKey];
  const diagram = parseUseCaseDiagram(saved ?? "") ?? sampleUseCases(english);
  const title = t("m-y-chi-u-use-case-diagram");
  const svg = useCaseSvg(diagram, title);
  const issues = validateUseCases(diagram);
  const role = { actor: t("actor"), case: t("use-case") };
  const relationNames = {
    association: t("association"),
    include: "«include»",
    extend: "«extend»",
  };
  const issueText = {
    subject: t("name-the-system-inside-the-boundary"),
    label: t("name-each-actor-and-goal"),
    missingActor: t("add-at-least-one-actor"),
    missingUseCase: t("add-at-least-one-use-case"),
    endpoint: t("associate-an-actor-to-a-use-case-include"),
    self: t("a-connector-needs-two-different-endpoints"),
    duplicate: t("this-connection-is-duplicated"),
    includeCycle: t("include-dependencies-form-a-cycle"),
    isolated: t("has-no-valid-connection-yet"),
  };
  function save(edit: (current: UseCaseDiagram) => UseCaseDiagram) {
    void update((current) => {
      const value =
        parseUseCaseDiagram(current.drafts[draftKey] ?? "") ??
        sampleUseCases(english);
      return {
        ...current,
        drafts: { ...current.drafts, [draftKey]: JSON.stringify(edit(value)) },
      };
    });
  }
  function load(correction: boolean) {
    if (
      saved &&
      !window.confirm(t("replace-your-current-draft-with-this-sample"))
    )
      return;
    setFrom("");
    setTo("");
    setKind("association");
    save(() => sampleUseCases(english, correction));
  }
  function addElement(elementKind: UseCaseElement["kind"]) {
    save((current) =>
      current.elements.length >= maxUseCaseElements
        ? current
        : {
            ...current,
            elements: [
              ...current.elements,
              {
                id: crypto.randomUUID(),
                kind: elementKind,
                label: elementKind === "actor" ? t("new-actor") : t("new-goal"),
              },
            ],
          },
    );
  }
  const hasFrom = diagram.elements.some((item) => item.id === from);
  const hasTo = diagram.elements.some((item) => item.id === to);
  const canAddRelation =
    hasFrom &&
    hasTo &&
    from !== to &&
    diagram.relations.length < maxUseCaseRelations;
  return (
    <section className="panel">
      <h1>{t("use-case-lab")}</h1>
      <p>{t("edit-the-m-y-chi-u-roles-and")}</p>
      <div className="actions">
        <Link to="/classroom/system-02?preview=1">
          {t("read-the-actors-lesson")}
        </Link>
        <Link to="/sequence">{t("sequence-lab")}</Link>
        <Link to="/erd">{t("erd-lab")}</Link>
        <Link to="/diagram">{t("flowchart-and-bpmn-labs")}</Link>
      </div>
      <div
        className="diagram-scroll"
        tabIndex={0}
        aria-label={t("scroll-to-explore-the-diagram")}
      >
        <img
          className="diagram-preview"
          src={"data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg)}
          alt={title}
        />
      </div>
      <div className="actions">
        <button onClick={() => load(false)}>{t("load-worked-example")}</button>
        <button onClick={() => load(true)}>
          {t("load-correction-exercise")}
        </button>
        <button
          onClick={() =>
            download("use-case.svg", svg, "image/svg+xml;charset=utf-8")
          }
        >
          {t("export-svg")}
        </button>
      </div>
      <section className="inset">
        <h2>{t("review-the-model")}</h2>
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
          <p>
            {t("the-diagram-passes-structural-checks-review-arrow-direction")}
          </p>
        )}
      </section>
      <AutosaveField
        label={t("system-name")}
        maxLength={60}
        value={diagram.subject}
        save={(subject) => save((current) => ({ ...current, subject }))}
      />
      <h2>{t("actors-and-goals")}</h2>
      {diagram.elements.map((item) => (
        <details className="inset" key={item.id}>
          <summary>
            {role[item.kind]} · {item.label}
          </summary>
          <AutosaveField
            label={t("name")}
            value={item.label}
            maxLength={56}
            save={(label) =>
              save((current) => ({
                ...current,
                elements: current.elements.map((element) =>
                  element.id === item.id ? { ...element, label } : element,
                ),
              }))
            }
          />
          <button
            onClick={() =>
              save((current) => ({
                ...current,
                elements: current.elements.filter(
                  (element) => element.id !== item.id,
                ),
                relations: current.relations.filter(
                  (relation) =>
                    relation.from !== item.id && relation.to !== item.id,
                ),
              }))
            }
          >
            {t("remove-element-and-its-connectors")}
          </button>
        </details>
      ))}
      <div className="actions">
        <button
          disabled={diagram.elements.length >= maxUseCaseElements}
          onClick={() => addElement("actor")}
        >
          {t("add-actor")}
        </button>
        <button
          disabled={diagram.elements.length >= maxUseCaseElements}
          onClick={() => addElement("case")}
        >
          {t("add-use-case")}
        </button>
      </div>
      <h2>{t("connectors")}</h2>
      <ul>
        {diagram.relations.map((relation, index) => (
          <li key={relation.id}>
            {diagram.elements.find((item) => item.id === relation.from)?.label}{" "}
            {relation.kind === "association" ? "—" : "→"}{" "}
            {diagram.elements.find((item) => item.id === relation.to)?.label} ·{" "}
            {relationNames[relation.kind]}{" "}
            <button
              aria-label={t(
                `Xóa đường nối ${index + 1}`,
                `Remove connector ${index + 1}`,
              )}
              onClick={() =>
                save((current) => ({
                  ...current,
                  relations: current.relations.filter(
                    (item) => item.id !== relation.id,
                  ),
                }))
              }
            >
              {t("remove")}
            </button>
          </li>
        ))}
      </ul>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (!canAddRelation) return;
          save((current) => {
            if (
              current.relations.length >= maxUseCaseRelations ||
              ![from, to].every((id) =>
                current.elements.some((item) => item.id === id),
              )
            )
              return current;
            return {
              ...current,
              relations: [
                ...current.relations,
                { id: crypto.randomUUID(), from, to, kind },
              ],
            };
          });
        }}
      >
        <label>
          {t("connection-type")}
          <select
            value={kind}
            onChange={(event) => setKind(event.target.value as RelationKind)}
          >
            {relationKinds.map((key) => (
              <option key={key} value={key}>
                {relationNames[key]}
              </option>
            ))}
          </select>
        </label>
        <div className="split">
          {(
            [
              [hasFrom ? from : "", setFrom, t("from-element")],
              [hasTo ? to : "", setTo, t("to-element")],
            ] as const
          ).map(([value, change, label]) => (
            <label key={label}>
              {label}
              <select
                value={value}
                onChange={(event) => change(event.target.value)}
                required
              >
                <option value="">{t("choose-an-element")}</option>
                {diagram.elements.map((item) => (
                  <option key={item.id} value={item.id}>
                    {role[item.kind]} · {item.label}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <button className="primary" disabled={!canAddRelation}>
          {t("add-connector")}
        </button>
      </form>
    </section>
  );
}
