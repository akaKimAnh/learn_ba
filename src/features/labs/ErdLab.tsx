import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../app/language";
import { useLearner } from "../../app/store";
import { AutosaveField } from "../../components/AutosaveField";
import { download } from "../../core/export";
import {
  erdCardinality,
  erdLimits,
  erdSvg,
  parseErd,
  primaryFields,
  sampleErd,
  validateErd,
  type Erd,
  type ErdField,
  type ErdTable,
} from "../../core/erd";

const draftId = "erd";

export function ErdLab() {
  const { t, english } = useLanguage();
  const { state, update } = useLearner();
  const saved = state.drafts[draftId];
  const diagram = parseErd(saved ?? "") ?? sampleErd(english);
  const svg = erdSvg(diagram);
  const errors = validateErd(diagram);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [mapping, setMapping] = useState<Record<string, string>>({});
  const [maxChildren, setMaximum] = useState<"one" | "many">("many");
  const child = diagram.tables.find((table) => table.id === from);
  const parent = diagram.tables.find((table) => table.id === to);
  const targetFields = primaryFields(parent);
  const columns = targetFields.map(({ id }) => ({
    parent: id,
    child: mapping[id] ?? "",
  }));
  const issueText = {
    title: t("erd-title-required"),
    empty: t("erd-table-required"),
    tableName: t("erd-table-name-rule"),
    fieldName: t("erd-field-name-rule"),
    primary: t("erd-primary-required"),
    reference: t("erd-reference-error"),
    duplicateReference: t("erd-duplicate-reference"),
    cinemaPair: t("erd-pair-error"),
    cinemaTicket: t("erd-ticket-error"),
  };

  function save(edit: (current: Erd) => Erd) {
    void update((current) => ({
      ...current,
      drafts: {
        ...current.drafts,
        [draftId]: JSON.stringify(
          edit(parseErd(current.drafts[draftId] ?? "") ?? sampleErd(english)),
        ),
      },
    }));
  }
  function changeTable(id: string, change: (table: ErdTable) => ErdTable) {
    save((current) => ({
      ...current,
      tables: current.tables.map((table) =>
        table.id === id ? change(table) : table,
      ),
    }));
  }
  function changeField(tableId: string, id: string, patch: Partial<ErdField>) {
    changeTable(tableId, (table) => ({
      ...table,
      fields: table.fields.map((field) =>
        field.id === id ? { ...field, ...patch } : field,
      ),
    }));
  }
  function load(mode: "worked" | "repair" | "blank") {
    if (saved && !window.confirm(t("erd-confirm-reset"))) return;
    setFrom("");
    setTo("");
    setMapping({});
    setMaximum("many");
    save(() =>
      mode === "blank"
        ? { title: t("erd-new-model"), tables: [], references: [] }
        : sampleErd(english, mode === "repair"),
    );
  }
  const canAdd = Boolean(
    child &&
      parent &&
      columns.length &&
      columns.every((column) =>
        child.fields.some((field) => field.id === column.child),
      ) &&
      new Set(columns.map((column) => column.child)).size === columns.length &&
      diagram.references.length < erdLimits.references,
  );

  return (
    <section className="panel">
      <h1>{t("erd-lab")}</h1>
      <p>{t("erd-lab-intro")}</p>
      <div className="actions">
        <Link to="/classroom/system-10?preview=1">{t("erd-lesson")}</Link>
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
          alt={diagram.title || t("erd-lab")}
        />
      </div>
      <div className="actions">
        <button onClick={() => load("worked")}>
          {t("load-worked-example")}
        </button>
        <button onClick={() => load("repair")}>
          {t("load-correction-exercise")}
        </button>
        <button onClick={() => load("blank")}>{t("erd-new-model")}</button>
        <button
          onClick={() =>
            download("erd.svg", svg, "image/svg+xml;charset=utf-8")
          }
        >
          {t("export-svg")}
        </button>
      </div>
      <section className="inset" aria-live="polite">
        <h2>{t("erd-checks")}</h2>
        {errors.length ? (
          <ul>
            {errors.map((issue, i) => (
              <li key={i}>
                {issue.label && <strong>{issue.label} · </strong>}
                {issueText[issue.code]}
              </li>
            ))}
          </ul>
        ) : (
          <p>
            {t(diagram.exercise ? "erd-cinema-pass" : "erd-structure-pass")}
          </p>
        )}
      </section>
      <AutosaveField
        label={t("erd-model-name")}
        value={diagram.title}
        maxLength={70}
        save={(title) => save((current) => ({ ...current, title }))}
      />
      <h2>{t("erd-entities")}</h2>
      {diagram.tables.map((table) => (
        <details className="inset" key={table.id}>
          <summary>{table.name || t("erd-table-name")}</summary>
          <AutosaveField
            label={t("erd-table-name")}
            maxLength={34}
            value={table.name}
            save={(name) => changeTable(table.id, (old) => ({ ...old, name }))}
          />
          {table.fields.map((field) => (
            <div className="actions inset" key={field.id}>
              <AutosaveField
                label={t("erd-field-name")}
                value={field.name}
                maxLength={25}
                save={(name) => changeField(table.id, field.id, { name })}
              />
              <label className="choice">
                <input
                  type="checkbox"
                  checked={field.primary}
                  onChange={(event) =>
                    changeField(table.id, field.id, {
                      primary: event.target.checked,
                    })
                  }
                />{" "}
                {t("erd-primary")}
              </label>
              <label className="choice">
                <input
                  type="checkbox"
                  checked={field.required || field.primary}
                  disabled={field.primary}
                  onChange={(event) =>
                    changeField(table.id, field.id, {
                      required: event.target.checked,
                    })
                  }
                />{" "}
                {t("erd-required")}
              </label>
              <button
                onClick={() =>
                  changeTable(table.id, (old) => ({
                    ...old,
                    fields: old.fields.filter((item) => item.id !== field.id),
                  }))
                }
              >
                {t("erd-remove-field")}
              </button>
            </div>
          ))}
          <div className="actions">
            <button
              disabled={table.fields.length >= erdLimits.fields}
              onClick={() =>
                changeTable(table.id, (old) =>
                  old.fields.length < erdLimits.fields
                    ? {
                        ...old,
                        fields: [
                          ...old.fields,
                          {
                            id: crypto.randomUUID(),
                            name: "",
                            primary: false,
                            required: true,
                          },
                        ],
                      }
                    : old,
                )
              }
            >
              {t("erd-add-field")}
            </button>
            <button
              onClick={() =>
                save((current) => ({
                  ...current,
                  tables: current.tables.filter((item) => item.id !== table.id),
                  references: current.references.filter(
                    (ref) => ref.from !== table.id && ref.to !== table.id,
                  ),
                }))
              }
            >
              {t("erd-remove-table")}
            </button>
          </div>
        </details>
      ))}
      <button
        disabled={diagram.tables.length >= erdLimits.tables}
        onClick={() =>
          save((current) =>
            current.tables.length < erdLimits.tables
              ? {
                  ...current,
                  tables: [
                    ...current.tables,
                    { id: crypto.randomUUID(), name: "", fields: [] },
                  ],
                }
              : current,
          )
        }
      >
        {t("erd-add-table")}
      </button>
      <h2>{t("erd-references")}</h2>
      <ul>
        {diagram.references.map((ref) => {
          const fromTable = diagram.tables.find(
            (table) => table.id === ref.from,
          );
          const target = diagram.tables.find((table) => table.id === ref.to);
          const counts = erdCardinality(ref, fromTable);
          return (
            <li key={ref.id}>
              <b>
                {fromTable?.name} ({counts.child}) → {target?.name} (
                {counts.parent})
              </b>
              <p>
                {ref.columns
                  .map(
                    (column) =>
                      (fromTable?.fields.find(
                        (field) => field.id === column.child,
                      )?.name ?? "—") +
                      " → " +
                      (target?.fields.find(
                        (field) => field.id === column.parent,
                      )?.name ?? "—"),
                  )
                  .join(", ")}
              </p>
              <button
                onClick={() =>
                  save((current) => ({
                    ...current,
                    references: current.references.filter(
                      (item) => item.id !== ref.id,
                    ),
                  }))
                }
              >
                {t("erd-remove-reference")}
              </button>
            </li>
          );
        })}
      </ul>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (!canAdd) return;
          save((current) => {
            if (
              current.references.length >= erdLimits.references ||
              ![from, to].every((id) =>
                current.tables.some((table) => table.id === id),
              )
            )
              return current;
            return {
              ...current,
              references: [
                ...current.references,
                { id: crypto.randomUUID(), from, to, columns, maxChildren },
              ],
            };
          });
        }}
      >
        <div className="split">
          {(
            [
              [child?.id ?? "", setFrom, t("erd-source-table")],
              [parent?.id ?? "", setTo, t("erd-target-table")],
            ] as const
          ).map(([id, set, label]) => (
            <label key={label}>
              {label}
              <select
                value={id}
                onChange={(event) => {
                  set(event.target.value);
                  setMapping({});
                }}
              >
                <option value="">{t("erd-select-table")}</option>
                {diagram.tables.map((table) => (
                  <option value={table.id} key={table.id}>
                    {table.name || t("erd-table-name")}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        {parent && !targetFields.length && <p>{t("erd-primary-required")}</p>}
        {child &&
          targetFields.map((field) => (
            <label key={field.id}>
              {t("erd-map")}: {parent?.name}.{field.name}
              <select
                value={mapping[field.id] ?? ""}
                onChange={(event) =>
                  setMapping({ ...mapping, [field.id]: event.target.value })
                }
              >
                <option value="">{t("erd-select-field")}</option>
                {child.fields.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
          ))}
        <label>
          {t("erd-child-maximum")}
          <select
            value={maxChildren}
            onChange={(event) =>
              setMaximum(event.target.value === "one" ? "one" : "many")
            }
          >
            <option value="many">0..*</option>
            <option value="one">0..1</option>
          </select>
        </label>
        <button className="primary" disabled={!canAdd}>
          {t("erd-add-reference")}
        </button>
      </form>
    </section>
  );
}
