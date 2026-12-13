export const customers = {
  columns: ["customer_id", "name"],
  rows: [
    ["C001", "Mai"],
    ["C002", "Lan"],
    ["C003", "Hà"],
  ],
};

export const bookings = {
  columns: ["booking_id", "customer_id", "starts_at", "status"],
  rows: [
    ["B017", "C001", "2026-12-20 09:00", "pending"],
    ["B018", "C001", "2026-12-20 10:00", "canceled"],
    ["B019", "C002", "2026-12-20 11:00", "pending"],
    ["B020", "C002", "2026-12-21 09:00", "completed"],
  ],
};

export const pendingQuery =
  "SELECT booking_id, starts_at\nFROM bookings\nWHERE status = 'pending';";

export const sqlExercises = {
  pending: {
    title: "sql-first-exercise",
    prompt: "sql-pending-prompt",
    hint: "sql-pending-hint",
    starter: "SELECT booking_id, starts_at\nFROM bookings",
    answer: pendingQuery,
    ordered: false,
  },
  totals: {
    title: "sql-totals-exercise",
    prompt: "sql-totals-prompt",
    hint: "sql-totals-hint",
    starter: "SELECT status, COUNT(*) AS total\nFROM bookings",
    answer:
      "SELECT status, COUNT(*) AS total\nFROM bookings\nGROUP BY status\nORDER BY total DESC, status ASC;",
    ordered: true,
  },
  join: {
    title: "sql-join-exercise",
    prompt: "sql-join-prompt",
    hint: "sql-join-hint",
    starter:
      "SELECT c.name, b.booking_id\nFROM customers AS c\nLEFT JOIN bookings AS b ON c.customer_id = b.customer_id",
    answer:
      "SELECT c.name, b.booking_id\nFROM customers AS c\nLEFT JOIN bookings AS b ON c.customer_id = b.customer_id\n  AND b.status = 'pending';",
    ordered: false,
  },
} as const;

export type SqlExerciseId = keyof typeof sqlExercises;
