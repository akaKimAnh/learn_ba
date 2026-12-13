import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../app/language";
import {
  bookings,
  customers,
  sqlExercises,
  type SqlExerciseId,
} from "./garage";
import type { Grid, QueryRequest, QueryResponse } from "./sql.worker";

function SqlTable({ grid, caption }: { grid: Grid; caption: string }) {
  return (
    <div className="diagram-scroll">
      <table className="document-example-table">
        <caption>{caption}</caption>
        <thead>
          <tr>
            {grid.columns.map((name, index) => (
              <th key={index} scope="col">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {grid.rows.map((row, index) => (
            <tr key={index}>
              {row.map((value, column) => (
                <td key={column}>{value ?? "NULL"}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SqlLab() {
  const { t } = useLanguage();
  const [exerciseId, setExerciseId] = useState<SqlExerciseId>("pending");
  const exercise = sqlExercises[exerciseId];
  const [sql, setSql] = useState(exercise.starter as string);
  const [result, setResult] = useState<QueryResponse>();
  const [running, setRunning] = useState(false);
  const cancel = useRef<() => void>();

  useEffect(() => () => cancel.current?.(), []);

  function run() {
    cancel.current?.();
    setRunning(true);
    setResult(undefined);
    const worker = new Worker(new URL("./sql.worker.ts", import.meta.url), {
      type: "module",
    });
    function stop() {
      window.clearTimeout(timer);
      worker.terminate();
    }
    function finish(response: QueryResponse) {
      stop();
      cancel.current = undefined;
      setResult(response);
      setRunning(false);
    }
    const timer = window.setTimeout(() => finish({ kind: "failed" }), 5000);
    cancel.current = stop;
    worker.onmessage = (event: MessageEvent<QueryResponse>) =>
      finish(event.data);
    worker.onerror = () => finish({ kind: "failed" });
    const request: QueryRequest = { sql, exerciseId };
    worker.postMessage(request);
  }

  return (
    <section className="panel">
      <h1>{t("sql-lab")}</h1>
      <p>{t("sql-practice-intro")}</p>
      <details>
        <summary>{t("sql-sample-tables")}</summary>
        <SqlTable grid={customers} caption="customers" />
        <SqlTable grid={bookings} caption="bookings" />
      </details>
      <div className="inset">
        <label>
          {t("sql-choose-exercise")}
          <select
            value={exerciseId}
            disabled={running}
            onChange={(event) => {
              const next = event.target.value as SqlExerciseId;
              setExerciseId(next);
              setSql(sqlExercises[next].starter);
              setResult(undefined);
            }}
          >
            {Object.entries(sqlExercises).map(([id, item]) => (
              <option key={id} value={id}>
                {t(item.title)}
              </option>
            ))}
          </select>
        </label>
        <p>{t(exercise.prompt)}</p>
        <details>
          <summary>{t("sql-hint-label")}</summary>
          <p>{t(exercise.hint)}</p>
        </details>
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          run();
        }}
      >
        <label>
          {t("sql-query")}
          <textarea
            rows={6}
            maxLength={4000}
            value={sql}
            onChange={(event) => {
              setSql(event.target.value);
              setResult(undefined);
            }}
            disabled={running}
          />
        </label>
        <div className="actions">
          <button className="primary" disabled={running || !sql.trim()}>
            {t("sql-run")}
          </button>
          <button
            type="button"
            onClick={() => {
              cancel.current?.();
              cancel.current = undefined;
              setRunning(false);
              setSql(exercise.starter);
              setResult(undefined);
            }}
          >
            {t("sql-reset")}
          </button>
        </div>
      </form>
      <div aria-live="polite">
        {running && <p>{t("sql-running")}</p>}
        {result?.kind === "invalid" && <p>{t("sql-read-only")}</p>}
        {result?.kind === "failed" && <p>{t("sql-query-stopped")}</p>}
        {result?.kind === "error" && (
          <p>
            {t("sql-query-error")} {result.detail}
          </p>
        )}
        {result?.kind === "result" && (
          <>
            <h2>{t("sql-results")}</h2>
            <SqlTable grid={result.data} caption={t("sql-results")} />
            <p>
              {t(
                result.matches
                  ? "sql-expected-match"
                  : "sql-expected-different",
              )}
            </p>
            {result.capped && <p>{t("sql-results-capped")}</p>}
          </>
        )}
      </div>
      {result && (
        <details>
          <summary>{t("sql-show-solution")}</summary>
          <pre>{exercise.answer}</pre>
        </details>
      )}
    </section>
  );
}
