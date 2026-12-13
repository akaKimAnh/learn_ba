export interface ErdField {
  id: string;
  name: string;
  primary: boolean;
  required: boolean;
}

export interface ErdTable {
  id: string;
  name: string;
  fields: ErdField[];
}

export interface ErdReference {
  id: string;
  from: string;
  to: string;
  columns: { child: string; parent: string }[];
  maxChildren: "one" | "many";
}

export interface Erd {
  title: string;
  tables: ErdTable[];
  references: ErdReference[];
  exercise?: "cinema";
}

export const erdLimits = { tables: 8, fields: 10, references: 24 } as const;

function text(value: unknown): value is string {
  return typeof value === "string";
}

export function primaryFields(table: ErdTable | undefined) {
  return table?.fields.filter((field) => field.primary) ?? [];
}

export function sampleErd(english: boolean, correction = false): Erd {
  const label = (vi: string, en: string) => (english ? en : vi);
  const field = (
    id: string,
    name: string,
    primary = false,
    required = true,
  ) => ({ id, name, primary, required });
  const parent = (
    id: string,
    from: string,
    to: string,
    child: string,
    key: string,
  ): ErdReference => ({
    id,
    from,
    to,
    columns: [{ child, parent: key }],
    maxChildren: "many",
  });
  return {
    title: label("Ghế và vé Mây Chiếu", "Mây Chiếu seats and tickets"),
    exercise: "cinema",
    tables: [
      {
        id: "screening",
        name: label("Suất chiếu", "Screening"),
        fields: [
          field("screening-id", "screening_id", true),
          field("starts-at", "starts_at"),
        ],
      },
      {
        id: "seat",
        name: label("Ghế", "Seat"),
        fields: [
          field("seat-id", "seat_id", true),
          field("seat-label", "label"),
        ],
      },
      {
        id: "screening-seat",
        name: label("Ghế theo suất", "ScreeningSeat"),
        fields: [
          field("pair-screening", "screening_id", true),
          field("pair-seat", "seat_id", true),
        ],
      },
      {
        id: "ticket",
        name: label("Vé", "Ticket"),
        fields: [
          field("ticket-id", "ticket_id", true),
          field("ticket-screening", "screening_id"),
          field("ticket-seat", "seat_id"),
          field("ticket-status", "status"),
        ],
      },
    ],
    references: [
      parent(
        "screening-ref",
        "screening-seat",
        "screening",
        "pair-screening",
        "screening-id",
      ),
      parent("seat-ref", "screening-seat", "seat", "pair-seat", "seat-id"),
      correction
        ? parent("ticket-ref", "ticket", "seat", "ticket-seat", "seat-id")
        : {
            id: "ticket-ref",
            from: "ticket",
            to: "screening-seat",
            maxChildren: "many",
            columns: [
              { child: "ticket-screening", parent: "pair-screening" },
              { child: "ticket-seat", parent: "pair-seat" },
            ],
          },
    ],
  };
}

export function parseErd(value: string): Erd | undefined {
  try {
    const draft = JSON.parse(value) as Erd | null;
    if (
      !draft ||
      !text(draft.title) ||
      !Array.isArray(draft.tables) ||
      !Array.isArray(draft.references) ||
      draft.tables.length > erdLimits.tables ||
      draft.references.length > erdLimits.references ||
      (draft.exercise !== undefined && draft.exercise !== "cinema")
    )
      return;
    const ids = new Set<string>();
    const remember = (id: unknown) => {
      if (!text(id) || !id || ids.has(id)) return false;
      ids.add(id);
      return true;
    };
    const tables = new Map<string, ErdTable>();
    for (const table of draft.tables) {
      if (
        !table ||
        !remember(table.id) ||
        !text(table.name) ||
        !Array.isArray(table.fields) ||
        table.fields.length > erdLimits.fields
      )
        return;
      if (
        !table.fields.every(
          (field) =>
            field &&
            remember(field.id) &&
            text(field.name) &&
            typeof field.primary === "boolean" &&
            typeof field.required === "boolean",
        )
      )
        return;
      tables.set(table.id, table);
    }
    for (const ref of draft.references) {
      if (
        !ref ||
        !remember(ref.id) ||
        !Array.isArray(ref.columns) ||
        ref.columns.length > erdLimits.fields ||
        !tables.has(ref.from) ||
        !tables.has(ref.to) ||
        (ref.maxChildren !== "one" && ref.maxChildren !== "many")
      )
        return;
      if (
        !ref.columns.every(
          (column) => column && text(column.child) && text(column.parent),
        )
      )
        return;
    }
    return draft;
  } catch {
    return undefined;
  }
}

function sameValues(left: string[], right: string[]) {
  return (
    left.length === right.length &&
    new Set(left).size === left.length &&
    right.every((item) => left.includes(item))
  );
}

export function erdCardinality(ref: ErdReference, from: ErdTable | undefined) {
  const optional =
    ref.columns.length === 0 ||
    ref.columns.some(
      (column) =>
        !from?.fields.some(
          (field) =>
            field.id === column.child && (field.required || field.primary),
        ),
    );
  return {
    child: ref.maxChildren === "one" ? "0..1" : "0..*",
    parent: optional ? "0..1" : "1",
  };
}

export function validateErd(draft: Erd) {
  const issues: {
    code:
      | "title"
      | "empty"
      | "tableName"
      | "fieldName"
      | "primary"
      | "reference"
      | "duplicateReference"
      | "cinemaPair"
      | "cinemaTicket";
    label?: string;
  }[] = [];
  if (!draft.title.trim()) issues.push({ code: "title" });
  if (!draft.tables.length) issues.push({ code: "empty" });
  const tableNames = new Set<string>();
  const tables = new Map(draft.tables.map((table) => [table.id, table]));
  for (const table of draft.tables) {
    const name = table.name.trim().toLocaleLowerCase();
    if (!name || tableNames.has(name))
      issues.push({ code: "tableName", label: table.name });
    tableNames.add(name);
    if (!primaryFields(table).length)
      issues.push({ code: "primary", label: table.name });
    const fieldNames = new Set<string>();
    for (const field of table.fields) {
      const fieldName = field.name.trim().toLocaleLowerCase();
      if (!fieldName || fieldNames.has(fieldName))
        issues.push({ code: "fieldName", label: table.name });
      fieldNames.add(fieldName);
    }
  }
  const keys = new Set<string>();
  for (const ref of draft.references) {
    const from = tables.get(ref.from);
    const to = tables.get(ref.to);
    const label = (from?.name ?? "") + " → " + (to?.name ?? "");
    const target = primaryFields(to).map((field) => field.id);
    const child = ref.columns.map((column) => column.child);
    if (
      !from ||
      !to ||
      !target.length ||
      !sameValues(
        ref.columns.map((column) => column.parent),
        target,
      ) ||
      child.some((id) => !from.fields.some((field) => field.id === id)) ||
      new Set(child).size !== child.length
    )
      issues.push({ code: "reference", label });
    const key = JSON.stringify([
      ref.from,
      ref.to,
      ref.columns.map((column) => [column.parent, column.child]).sort(),
    ]);
    if (keys.has(key)) issues.push({ code: "duplicateReference", label });
    keys.add(key);
  }
  if (draft.exercise === "cinema") {
    const inputReferences = [
      ["screening", "pair-screening", "screening-id"],
      ["seat", "pair-seat", "seat-id"],
    ] as const;
    const hasInputReferences = inputReferences.every(([table, child, parent]) =>
      draft.references.some(
        (ref) =>
          ref.from === "screening-seat" &&
          ref.to === table &&
          ref.columns.length === 1 &&
          ref.columns[0]?.child === child &&
          ref.columns[0]?.parent === parent &&
          ref.maxChildren === "many",
      ),
    );
    if (
      !hasInputReferences ||
      !sameValues(
        primaryFields(tables.get("screening-seat")).map((field) => field.id),
        ["pair-screening", "pair-seat"],
      )
    )
      issues.push({ code: "cinemaPair" });
    const ticket = draft.references.find(
      (ref) =>
        ref.from === "ticket" &&
        ref.to === "screening-seat" &&
        ref.maxChildren === "many" &&
        ref.columns.length === 2 &&
        ref.columns.some(
          (column) =>
            column.child === "ticket-screening" &&
            column.parent === "pair-screening",
        ) &&
        ref.columns.some(
          (column) =>
            column.child === "ticket-seat" && column.parent === "pair-seat",
        ) &&
        erdCardinality(ref, tables.get("ticket")).parent === "1",
    );
    if (!ticket) issues.push({ code: "cinemaTicket" });
  }
  return issues;
}

const escape = (text: string) =>
  text.replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&apos;",
      })[char] ?? "",
  );

export function erdSvg(draft: Erd) {
  const width = 900;
  const rowHeight = 280;
  const height =
    64 + Math.max(1, Math.ceil(draft.tables.length / 2)) * rowHeight;
  const boxes = new Map(
    draft.tables.map((table, i) => [
      table.id,
      {
        x: i % 2 === 0 ? 45 : 584,
        y: 56 + Math.floor(i / 2) * rowHeight,
        height: 32 + Math.max(1, table.fields.length) * 21,
        table,
      },
    ]),
  );
  const tableWidth = 270;
  const lines = draft.references
    .map((ref, index) => {
      const from = boxes.get(ref.from);
      const to = boxes.get(ref.to);
      if (!from || !to) return "";
      const cardinal = erdCardinality(ref, from.table);
      const y1 = from.y + from.height / 2;
      const y2 = to.y + to.height / 2;
      const x1 = from.x + (from.x <= to.x ? tableWidth : 0);
      const x2 = to.x + (from.x < to.x ? 0 : tableWidth);
      const mid =
        from.x === to.x
          ? Math.min(width - 15, x1 + 30 + index * 6)
          : (x1 + x2) / 2;
      const path =
        from === to
          ? `M ${x1} ${y1 - 16} H ${mid} V ${y2 + 19} H ${x2}`
          : `M ${x1} ${y1} H ${mid} V ${y2} H ${x2}`;
      const forward = from.x <= to.x ? 1 : -1;
      const targetOffset = from.x === to.x ? 21 : -forward * 21;
      return `<path d="${path}" fill="none" stroke="#335a4b" stroke-width="1.5"/><text x="${x1 + forward * 21}" y="${y1 - (from === to ? 24 : 8)}" text-anchor="middle" fill="#234437" stroke="#f4faf7" stroke-width="4" paint-order="stroke">${cardinal.child}</text><text x="${x2 + targetOffset}" y="${y2 + (from === to ? 14 : -8)}" text-anchor="middle" fill="#234437" stroke="#f4faf7" stroke-width="4" paint-order="stroke">${cardinal.parent}</text>`;
    })
    .join("");
  const shapes = [...boxes.values()]
    .map(({ x, y, height: h, table }) => {
      const fields = table.fields
        .map((field, i) => {
          const fk = draft.references.some(
            (ref) =>
              ref.from === table.id &&
              ref.columns.some((column) => column.child === field.id),
          );
          const markers = [field.primary ? "PK" : "", fk ? "FK" : ""]
            .filter(Boolean)
            .join(", ");
          return `<text x="${x + 12}" y="${y + 50 + i * 21}" fill="#1f392e">${escape(field.name.slice(0, 25))}</text><text x="${x + tableWidth - 12}" y="${y + 50 + i * 21}" fill="#325c79" text-anchor="end">${markers}</text>`;
        })
        .join("");
      return `<rect x="${x}" y="${y}" width="${tableWidth}" height="${h}" rx="6" fill="#eaf4fa" stroke="#567d91"/><path d="M ${x} ${y + 32} h ${tableWidth}" stroke="#567d91"/><text x="${x + 12}" y="${y + 22}" font-weight="700" fill="#1f392e">${escape(table.name.slice(0, 34))}</text>${fields}`;
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="system-ui,sans-serif" font-size="14"><title>${escape(draft.title)}</title><rect width="100%" height="100%" fill="#f4faf7"/><text x="21" y="30" font-weight="700" fill="#1f392e">${escape(draft.title.slice(0, 70))}</text>${lines}${shapes}</svg>`;
}
