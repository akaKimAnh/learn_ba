import initSqlJs from "sql.js";
import wasmUrl from "sql.js/dist/sql-wasm.wasm?url";
import {
  bookings,
  customers,
  sqlExercises,
  type SqlExerciseId,
} from "./garage";

export type QueryResponse =
  | { kind: "result"; data: Grid; matches: boolean; capped: boolean }
  | { kind: "invalid" | "failed" }
  | { kind: "error"; detail: string };

export interface Grid {
  columns: string[];
  rows: (string | number | null)[][];
}

function rowSignature(rows: unknown[][], ordered: boolean) {
  const encoded = rows.map((row) => JSON.stringify(row));
  return (ordered ? encoded : encoded.sort()).join("\n");
}

export interface QueryRequest {
  sql: string;
  exerciseId: SqlExerciseId;
}

self.onmessage = async (event: MessageEvent<QueryRequest>) => {
  const exercise = sqlExercises[event.data.exerciseId];
  const sql = event.data.sql.trim();
  const send = (response: QueryResponse) => self.postMessage(response);
  if (!/^(SELECT|WITH)\b/i.test(sql)) {
    send({ kind: "invalid" });
    return;
  }
  try {
    const sqlite = await initSqlJs({ locateFile: () => wasmUrl });
    const db = new sqlite.Database();
    try {
      db.run(`
        PRAGMA foreign_keys = ON;
        CREATE TABLE customers (
          customer_id TEXT PRIMARY KEY NOT NULL,
          name TEXT NOT NULL
        );
        CREATE TABLE bookings (
          booking_id TEXT PRIMARY KEY NOT NULL,
          customer_id TEXT NOT NULL REFERENCES customers(customer_id),
          starts_at TEXT NOT NULL,
          status TEXT NOT NULL CHECK (status IN ('pending', 'canceled', 'completed'))
        );
      `);
      customers.rows.forEach((row) =>
        db.run("INSERT INTO customers VALUES (?, ?)", row),
      );
      bookings.rows.forEach((row) =>
        db.run("INSERT INTO bookings VALUES (?, ?, ?, ?)", row),
      );
      db.run("PRAGMA query_only = ON");
      const statements = db.iterateStatements(sql);
      const first = statements.next().value;
      if (!first) {
        send({ kind: "invalid" });
        return;
      }
      const rows: Grid["rows"] = [];
      while (rows.length < 200 && first.step()) {
        rows.push(
          first
            .get()
            .map((value) =>
              value instanceof Uint8Array
                ? `BLOB (${value.length} bytes)`
                : value,
            ),
        );
      }
      const data = { columns: first.getColumnNames(), rows };
      const capped = rows.length === 200 && first.step();
      if (!statements.next().done || !data.columns.length) {
        send({ kind: "invalid" });
        return;
      }
      const expected = db.exec(exercise.answer)[0];
      const matches =
        !capped &&
        expected !== undefined &&
        data.columns.length === expected.columns.length &&
        data.columns.every(
          (column, index) => column === expected.columns[index],
        ) &&
        rowSignature(data.rows, exercise.ordered) ===
          rowSignature(expected.values, exercise.ordered);
      send({ kind: "result", data, matches, capped });
    } finally {
      db.close();
    }
  } catch (cause) {
    send({
      kind: "error",
      detail: cause instanceof Error ? cause.message : String(cause),
    });
  }
};
