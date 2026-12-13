import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../app/language";
import { useLearner } from "../../app/store";
import { AutosaveField } from "../../components/AutosaveField";
import { companyWork } from "../../content/company-work";

export function CompanyDesk({
  view,
  focusedTask,
}: {
  view: "inbox" | "board";
  focusedTask: string | null;
}) {
  const { t, english } = useLanguage();
  const { state, update } = useLearner();
  const [openMessage, setOpenMessage] = useState<string>();
  const selectedTask = useRef<HTMLElement>(null);
  const work = state.companyWork;
  const lang = english ? 1 : 0;
  const unread = companyWork.filter(({ id }) => !work.read[id]).length;
  const done = companyWork.filter(
    ({ id }) => work.tasks[id]?.status === "done",
  ).length;

  useEffect(() => {
    if (view === "board" && focusedTask) selectedTask.current?.focus();
  }, [view, focusedTask]);

  function toggleMessage(id: string) {
    if (openMessage === id) {
      setOpenMessage(undefined);
      return;
    }
    setOpenMessage(id);
    if (work.read[id]) return;
    void update((current) => ({
      ...current,
      companyWork: {
        ...current.companyWork,
        read: { ...current.companyWork.read, [id]: true },
      },
    }));
  }

  function saveNote(id: string, note: string) {
    void update((current) => {
      const status = current.companyWork.tasks[id]?.status;
      return {
        ...current,
        companyWork: {
          ...current.companyWork,
          tasks: {
            ...current.companyWork.tasks,
            [id]: {
              note,
              status: status === "done" && note.trim() ? "done" : "in-progress",
            },
          },
        },
      };
    });
  }

  function setTaskStatus(id: string, status: "in-progress" | "done") {
    void update((current) => {
      const note = current.companyWork.tasks[id]?.note ?? "";
      if (status === "done" && !note.trim()) return current;
      return {
        ...current,
        companyWork: {
          ...current.companyWork,
          tasks: { ...current.companyWork.tasks, [id]: { status, note } },
        },
      };
    });
  }

  return (
    <section className="panel">
      <h2>{t(view === "inbox" ? "company-inbox" : "company-task-board")}</h2>
      {view === "inbox" ? (
        <>
          <p>{t("company-pilot-intro")}</p>
          <p className="muted">
            {t("company-unread")} · {unread}/{companyWork.length}
          </p>
          {companyWork.map((item) => (
            <article className="inset" key={item.id}>
              <p className="muted">
                {item.sender[lang]}
                {!work.read[item.id] && <> · {t("company-new-message")}</>}
              </p>
              <h3>
                <button
                  type="button"
                  aria-expanded={openMessage === item.id}
                  onClick={() => toggleMessage(item.id)}
                >
                  {item.subject[lang]}
                </button>
              </h3>
              {openMessage === item.id && (
                <>
                  <p>{item.message[lang]}</p>
                  <Link to={`/company?task=${item.id}`}>
                    {t("company-open-task")}
                  </Link>
                </>
              )}
            </article>
          ))}
        </>
      ) : (
        <>
          <p>{t("company-board-instructions")}</p>
          <p role="status">
            {t("company-finished")} · {done}/{companyWork.length}
          </p>
          {companyWork.map((item) => {
            const task = work.tasks[item.id];
            return (
              <article
                className="inset"
                key={item.id}
                tabIndex={focusedTask === item.id ? -1 : undefined}
                ref={focusedTask === item.id ? selectedTask : undefined}
                aria-labelledby={item.id + "-title"}
              >
                <h3 id={item.id + "-title"}>{item.task[lang]}</h3>
                <p className="muted">
                  {item.sender[lang]} ·{" "}
                  {t(
                    task?.status === "done"
                      ? "company-done"
                      : task
                        ? "company-in-progress"
                        : "company-todo",
                  )}
                </p>
                <p>{item.deliverable[lang]}</p>
                <Link to={item.link.to}>{item.link.text[lang]}</Link>
                {task ? (
                  <>
                    <AutosaveField
                      label={t("company-work-note")}
                      value={task.note}
                      save={(value) => saveNote(item.id, value)}
                      rows={3}
                    />
                    {task.status === "done" ? (
                      <button
                        onClick={() => setTaskStatus(item.id, "in-progress")}
                      >
                        {t("company-reopen")}
                      </button>
                    ) : (
                      <button
                        className="primary"
                        disabled={!task.note.trim()}
                        onClick={() => setTaskStatus(item.id, "done")}
                      >
                        {t("company-mark-done")}
                      </button>
                    )}
                  </>
                ) : (
                  <div className="actions">
                    <button
                      onClick={() => setTaskStatus(item.id, "in-progress")}
                    >
                      {t("company-start-task")}
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </>
      )}
    </section>
  );
}
