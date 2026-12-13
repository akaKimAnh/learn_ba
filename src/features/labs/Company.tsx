import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useLanguage } from "../../app/language";
import { useLearner } from "../../app/store";
import { AutosaveField } from "../../components/AutosaveField";
import {
  caseStudies,
  interviewGroups,
  interviewScenarios,
} from "../../content/company";
import { lessons, sources } from "../../core/content";
import { download } from "../../core/export";
import { CompanyDesk } from "./CompanyDesk";

export function Company() {
  const { t, english } = useLanguage();
  const [params, setParams] = useSearchParams();
  const requestedScenario = params.get("scenario");
  const task = params.get("task");
  const view =
    requestedScenario || params.get("view") === "interviews"
      ? "interviews"
      : task || params.get("view") === "board"
        ? "board"
        : "inbox";
  const scenario =
    interviewScenarios.find(({ id }) => id === requestedScenario) ??
    interviewScenarios[0];
  const lang = english ? 1 : 0;
  return (
    <>
      <section className="panel">
        <h1>{t("m-ys-virtual-ba-company")}</h1>
        <nav className="actions" aria-label={t("company-navigation")}>
          <Link
            className={view === "inbox" ? "button primary" : "button"}
            aria-current={view === "inbox" ? "page" : undefined}
            to="/company"
          >
            {t("company-inbox")}
          </Link>
          <Link
            className={view === "board" ? "button primary" : "button"}
            aria-current={view === "board" ? "page" : undefined}
            to="/company?view=board"
          >
            {t("company-task-board")}
          </Link>
          <Link
            className={view === "interviews" ? "button primary" : "button"}
            aria-current={view === "interviews" ? "page" : undefined}
            to="/company?view=interviews"
          >
            {t("company-interviews")}
          </Link>
        </nav>
        {view === "interviews" && (
          <>
            <p className="muted">
              {t("a-scripted-interview-with-predefined-responses")}
            </p>
            <label>
              {t("interview-scenario")}
              <select
                value={scenario.id}
                onChange={(event) =>
                  setParams({ scenario: event.target.value })
                }
              >
                {interviewGroups.map((group) => {
                  const matches = interviewScenarios.filter(
                    (entry) => (entry.group ?? "project") === group,
                  );
                  return (
                    matches.length > 0 && (
                      <optgroup
                        key={group}
                        label={t(`simulation-group-${group}`)}
                      >
                        {matches.map(({ id, title }) => (
                          <option key={id} value={id}>
                            {title[lang]}
                          </option>
                        ))}
                      </optgroup>
                    )
                  );
                })}
              </select>
            </label>
            <Interview key={scenario.id} scenario={scenario} />
            {scenario.references?.length ? (
              <details>
                <summary>{t("simulation-references")}</summary>
                <ul>
                  {scenario.references.map((id) => {
                    const source = sources[id];
                    return (
                      source && (
                        <li key={id}>
                          <a
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {source.title}
                          </a>
                        </li>
                      )
                    );
                  })}
                </ul>
              </details>
            ) : null}
          </>
        )}
      </section>
      {view !== "interviews" && <CompanyDesk view={view} focusedTask={task} />}
    </>
  );
}

function Interview({
  scenario,
}: {
  scenario: (typeof interviewScenarios)[number];
}) {
  const { t, english } = useLanguage();
  const [current, setCurrent] = useState("request");
  const [selected, setSelected] = useState<number>();
  const node = scenario.nodes[current];
  if (!node) return null;
  const feedback = selected === undefined ? undefined : node.choices[selected];
  const lang = english ? 1 : 0;
  return (
    <>
      <div className="inset">
        <h2>{node.role[lang]}</h2>
        <p>{node.message[lang]}</p>
      </div>
      {!feedback ? (
        <div className="actions">
          {node.choices.map((choice, index) => (
            <button key={index} onClick={() => setSelected(index)}>
              {choice.label[lang]}
            </button>
          ))}
        </div>
      ) : (
        <div className="panel" aria-live="polite">
          <p>{feedback.consequence[lang]}</p>
          <div className="actions">
            {feedback.next ? (
              <button
                className="primary"
                onClick={() => {
                  setCurrent(feedback.next ?? "request");
                  setSelected(undefined);
                }}
              >
                {t("continue-interviewing")}
              </button>
            ) : (
              <Link className="button primary" to={scenario.exit.route}>
                {scenario.exit.label[lang]}
              </Link>
            )}
            <button
              onClick={() => {
                setCurrent("request");
                setSelected(undefined);
              }}
            >
              {t("restart-interview")}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
export function CaseStudy() {
  const { t, english } = useLanguage();
  const [params, setParams] = useSearchParams();
  const project =
    caseStudies.find(({ id }) => id === params.get("project")) ??
    caseStudies[0];
  const lang = english ? 1 : 0;
  return (
    <>
      <section className="panel">
        <h1>{project.title[lang]}</h1>
        <label>
          {t("choose-a-project")}
          <select
            value={project.id}
            onChange={(event) => setParams({ project: event.target.value })}
          >
            {caseStudies.map(({ id, title }) => (
              <option key={id} value={id}>
                {title[lang]}
              </option>
            ))}
          </select>
        </label>
        {project.scenarioIds ? (
          <div className="actions">
            {interviewScenarios
              .filter(({ id }) => project.scenarioIds?.includes(id))
              .map(({ id, title }) => (
                <Link
                  key={id}
                  className="button"
                  to={"/company?scenario=" + id}
                >
                  {title[lang]}
                </Link>
              ))}
          </div>
        ) : (
          <Link
            className="button primary"
            to={"/company?scenario=" + project.id}
          >
            {t(
              project.kind === "capstone"
                ? "interview-the-capstone-team"
                : "interview-the-shop-team",
            )}
          </Link>
        )}
        {project.sections.map((section) => (
          <details key={section.name[0]}>
            <summary>{section.name[lang]}</summary>
            <p>{section.text[lang]}</p>
            {section.records && (
              <dl>
                {section.records.map(({ id, detail }) => (
                  <div key={id}>
                    <dt>{id}</dt>
                    <dd>{detail[lang]}</dd>
                  </div>
                ))}
              </dl>
            )}
          </details>
        ))}
        {project.references && (
          <details>
            <summary>{t("project-sources")}</summary>
            <ul>
              {project.references.map((id) => {
                const source = sources[id];
                return (
                  source && (
                    <li key={id}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {source.title}
                      </a>
                    </li>
                  )
                );
              })}
            </ul>
          </details>
        )}
      </section>
      <ProjectAssignments
        key={project.id}
        project={project}
        assignment={params.get("assignment")}
      />
    </>
  );
}

function ProjectAssignments({
  project,
  assignment,
}: {
  project: (typeof caseStudies)[number];
  assignment: string | null;
}) {
  const { t, english } = useLanguage();
  const { state, update } = useLearner();
  const linkedTask = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    linkedTask.current?.scrollIntoView({ block: "start" });
  }, [assignment]);
  const lang = english ? 1 : 0;
  const writtenAssignments = project.assignments.filter((task) =>
    state.drafts[project.draftPrefix + task.id]?.trim(),
  );
  function exportPortfolio() {
    const lines = writtenAssignments.map(
      (task) =>
        "## " +
        task.title[lang] +
        "\n\n" +
        state.drafts[project.draftPrefix + task.id],
    );
    download(
      project.id + "-portfolio.md",
      "# " + project.title[lang] + "\n\n" + lines.join("\n\n"),
      "text/markdown;charset=utf-8",
    );
  }
  return (
    <section className="panel">
      <h2>{t("project-assignments")}</h2>
      {project.assignments.map((task) => {
        const key = project.draftPrefix + task.id;
        const answer = state.drafts[key] ?? "";
        return (
          <details
            key={task.id}
            className="inset"
            ref={task.id === assignment ? linkedTask : undefined}
            open={task.id === assignment ? true : undefined}
          >
            <summary>{task.title[lang]}</summary>
            <p>{task.prompt[lang]}</p>
            {task.lessonIds && (
              <nav aria-label={t("related-lessons")}>
                <ul>
                  {task.lessonIds.map((id) => {
                    const lesson = lessons.find((item) => item.id === id);
                    return (
                      lesson && (
                        <li key={id}>
                          <Link to={`/classroom/${id}?preview=1`}>
                            {english ? lesson.en : lesson.vi}
                          </Link>
                        </li>
                      )
                    );
                  })}
                </ul>
              </nav>
            )}
            <AutosaveField
              label={t("your-draft")}
              rows={5}
              value={answer}
              save={(value) =>
                void update((current) => ({
                  ...current,
                  drafts: { ...current.drafts, [key]: value },
                }))
              }
            />
            {answer.trim() && (
              <details>
                <summary>{t("model-answer-and-rubric")}</summary>
                <p>{task.solution[lang]}</p>
                <p>{task.rubric[lang]}</p>
              </details>
            )}
          </details>
        );
      })}
      <button disabled={!writtenAssignments.length} onClick={exportPortfolio}>
        {t("export-portfolio-drafts-md")}
      </button>
    </section>
  );
}
