import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useLanguage } from "../../app/language";
import { useLearner } from "../../app/store";
import { AutosaveField } from "../../components/AutosaveField";
import { templates, type Template } from "../../content/templates";
import { download } from "../../core/export";

function TemplateExample({
  template,
  locale,
}: {
  template: Template;
  locale: 0 | 1;
}) {
  const table = template.exampleTable;
  return (
    <>
      <p>{template.example[locale]}</p>
      {table && (
        <table
          className="document-example-table"
          aria-label={template.title[locale]}
        >
          <thead>
            <tr>
              {table.columns.map((column) => (
                <th key={column[0]} scope="col">
                  {column[locale]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, index) => (
              <tr key={index}>
                {row.map((cell, column) => (
                  <td key={table.columns[column]?.[0]}>{cell[locale]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}

export function DocumentLab() {
  const { t, english } = useLanguage();
  const { state, update } = useLearner();
  const [params, setParams] = useSearchParams();
  const select = (id: string) => setParams({ template: id }, { replace: true });
  const [library, setLibrary] = useState(false);
  const locale = english ? 1 : 0;
  const active =
    templates.find((template) => template.id === params.get("template")) ??
    templates[0];
  const selected = active?.id ?? "";
  const key = "doc-" + selected;
  const draft = state.drafts[key] ?? "";
  return (
    <section className="panel">
      <h1>{library ? t("template-library") : t("document-lab")}</h1>
      <p>{t("teams-use-different-document-names-and-structures-choose")}</p>
      <div className="actions">
        <button aria-pressed={library} onClick={() => setLibrary(!library)}>
          {library ? t("open-editor") : t("browse-template-library")}
        </button>
      </div>
      {library
        ? templates.map((template) => (
            <details key={template.id} className="inset">
              <summary>{template.title[locale]}</summary>
              <TemplateExample template={template} locale={locale} />
              <button
                onClick={() => {
                  select(template.id);
                  setLibrary(false);
                }}
              >
                {t("use-this-template")}
              </button>
            </details>
          ))
        : active && (
            <>
              <label>
                {t("document-template")}
                <select
                  value={active.id}
                  onChange={(event) => select(event.target.value)}
                >
                  {templates.map((template) => (
                    <option key={template.id} value={template.id}>
                      {template.title[locale]}
                    </option>
                  ))}
                </select>
              </label>
              <details open>
                <summary>{t("worked-example")}</summary>
                <TemplateExample template={active} locale={locale} />
              </details>
              <div className="actions">
                <button
                  disabled={Boolean(draft.trim())}
                  onClick={() =>
                    void update((current) =>
                      current.drafts[key]?.trim()
                        ? current
                        : {
                            ...current,
                            drafts: {
                              ...current.drafts,
                              [key]:
                                "# " +
                                active.title[locale] +
                                "\n\n" +
                                active.fields
                                  .map((field) => "## " + field[locale])
                                  .join("\n\n"),
                            },
                          },
                    )
                  }
                >
                  {t("insert-template-headings")}
                </button>
                <button
                  disabled={!draft.trim()}
                  onClick={() =>
                    download(
                      "ba-" + selected + ".md",
                      draft,
                      "text/markdown;charset=utf-8",
                    )
                  }
                >
                  {t("download-markdown")}
                </button>
              </div>
              <AutosaveField
                key={key}
                label={t("your-document-autosaved")}
                rows={10}
                value={draft}
                save={(value) =>
                  void update((current) => ({
                    ...current,
                    drafts: { ...current.drafts, [key]: value },
                  }))
                }
              />
              <details>
                <summary>{t("self-assessment-checklist")}</summary>
                {active.review.map((item) => (
                  <label className="choice" key={item[0]}>
                    <input type="checkbox" />
                    {item[locale]}
                  </label>
                ))}
              </details>
            </>
          )}
    </section>
  );
}
