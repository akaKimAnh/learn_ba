export const relationKinds = ["association", "include", "extend"] as const;
export type RelationKind = (typeof relationKinds)[number];

export interface UseCaseElement {
  id: string;
  label: string;
  kind: "actor" | "case";
}

export interface UseCaseRelation {
  id: string;
  kind: RelationKind;
  from: string;
  to: string;
}

export interface UseCaseDiagram {
  subject: string;
  elements: UseCaseElement[];
  relations: UseCaseRelation[];
}

export const maxUseCaseElements = 14;
export const maxUseCaseRelations = 40;

export function sampleUseCases(
  english: boolean,
  correction = false,
): UseCaseDiagram {
  const name = (vi: string, en: string) => (english ? en : vi);
  return {
    subject: name("Đặt vé Mây Chiếu", "Mây Chiếu booking"),
    elements: [
      { id: "customer", kind: "actor", label: name("Khách", "Customer") },
      {
        id: "provider",
        kind: "actor",
        label: name("Bên thanh toán", "Payment provider"),
      },
      { id: "book", kind: "case", label: name("Đặt vé", "Book tickets") },
      {
        id: "lookup",
        kind: "case",
        label: name("Tra cứu vé", "Look up ticket"),
      },
      {
        id: "total",
        kind: "case",
        label: name("Tính tổng tiền", "Calculate total"),
      },
      {
        id: "discount",
        kind: "case",
        label: name("Áp mã giảm", "Apply voucher"),
      },
    ],
    relations: [
      {
        id: "customer-book",
        kind: "association",
        from: "customer",
        to: "book",
      },
      {
        id: "customer-lookup",
        kind: "association",
        from: "customer",
        to: "lookup",
      },
      {
        id: "payment",
        kind: "association",
        from: "provider",
        to: correction ? "customer" : "book",
      },
      { id: "quote", kind: "include", from: "book", to: "total" },
      {
        id: "voucher",
        kind: "extend",
        from: correction ? "book" : "discount",
        to: correction ? "discount" : "book",
      },
    ],
  };
}

// An edited diagram can be structurally wrong and still needs to reload for correction.
export function parseUseCaseDiagram(raw: string): UseCaseDiagram | undefined {
  try {
    const diagram = JSON.parse(raw) as UseCaseDiagram | null;
    if (
      !diagram ||
      typeof diagram.subject !== "string" ||
      !Array.isArray(diagram.elements) ||
      !Array.isArray(diagram.relations) ||
      diagram.elements.length > maxUseCaseElements ||
      diagram.relations.length > maxUseCaseRelations
    )
      return;
    const ids = new Set<string>();
    for (const item of [...diagram.elements, ...diagram.relations]) {
      if (!item || typeof item.id !== "string" || !item.id || ids.has(item.id))
        return;
      ids.add(item.id);
    }
    if (
      !diagram.elements.every(
        (item) =>
          typeof item.label === "string" &&
          (item.kind === "actor" || item.kind === "case"),
      )
    )
      return;
    const elements = new Set(diagram.elements.map((item) => item.id));
    if (
      !diagram.relations.every(
        (item) =>
          relationKinds.includes(item.kind) &&
          elements.has(item.from) &&
          elements.has(item.to),
      )
    )
      return;
    return diagram;
  } catch {
    return undefined;
  }
}

export function validateUseCases(diagram: UseCaseDiagram) {
  const issues: {
    code:
      | "subject"
      | "label"
      | "missingActor"
      | "missingUseCase"
      | "endpoint"
      | "self"
      | "duplicate"
      | "includeCycle"
      | "isolated";
    label?: string;
  }[] = [];
  if (!diagram.subject.trim()) issues.push({ code: "subject" });
  if (!diagram.elements.some((item) => item.kind === "actor"))
    issues.push({ code: "missingActor" });
  if (!diagram.elements.some((item) => item.kind === "case"))
    issues.push({ code: "missingUseCase" });

  const elements = new Map(diagram.elements.map((item) => [item.id, item]));
  const attached = new Set<string>();
  const keys = new Set<string>();
  const includes = new Map<string, string[]>();
  for (const relation of diagram.relations) {
    const from = elements.get(relation.from);
    const to = elements.get(relation.to);
    if (!from || !to) {
      issues.push({ code: "endpoint" });
      continue;
    }
    const label = from.label + " → " + to.label;
    if (from.id === to.id) {
      issues.push({ code: "self", label });
      continue;
    }
    const ends = [from.id, to.id];
    if (relation.kind === "association") ends.sort();
    const key = JSON.stringify([relation.kind, ...ends]);
    if (keys.has(key)) issues.push({ code: "duplicate", label });
    keys.add(key);
    const valid =
      relation.kind === "association"
        ? from.kind !== to.kind
        : from.kind === "case" && to.kind === "case";
    if (!valid) {
      issues.push({ code: "endpoint", label });
      continue;
    }
    attached.add(from.id);
    attached.add(to.id);
    if (relation.kind === "include")
      includes.set(from.id, [...(includes.get(from.id) ?? []), to.id]);
  }
  for (const item of diagram.elements) {
    if (!item.label.trim()) issues.push({ code: "label" });
    if (!attached.has(item.id))
      issues.push({ code: "isolated", label: item.label });
  }

  const visited = new Set<string>();
  const active = new Set<string>();
  function hasCycle(id: string): boolean {
    if (active.has(id)) return true;
    if (visited.has(id)) return false;
    active.add(id);
    const cycle = (includes.get(id) ?? []).some(hasCycle);
    active.delete(id);
    visited.add(id);
    return cycle;
  }
  if ([...includes.keys()].some(hasCycle))
    issues.push({ code: "includeCycle" });
  return issues;
}

const escapeSvg = (text: string) =>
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

export function useCaseSvg(diagram: UseCaseDiagram, title: string) {
  const actors = diagram.elements.filter((item) => item.kind === "actor");
  const cases = diagram.elements.filter((item) => item.kind === "case");
  const width = 870;
  const height = Math.max(270, Math.max(actors.length, cases.length) * 94 + 58);
  const points = new Map<string, { x: number; y: number; radius: number }>([
    ...actors.map(
      (item, i) => [item.id, { x: 130, y: 103 + i * 94, radius: 17 }] as const,
    ),
    ...cases.map(
      (item, i) =>
        [
          item.id,
          { x: i % 2 === 0 ? 425 : 697, y: 103 + i * 94, radius: 116 },
        ] as const,
    ),
  ]);
  const connectors = diagram.relations
    .map((item) => {
      const from = points.get(item.from);
      const to = points.get(item.to);
      if (!from || !to || item.from === item.to) return "";
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const offset = (
        x: number,
        y: number,
        radius: number,
        direction: number,
      ) => {
        const scale = 1 / Math.hypot(dx / radius, dy / 27);
        return [
          x + dx * scale * direction,
          y + dy * scale * direction,
        ] as const;
      };
      const [startX, startY] = offset(from.x, from.y, from.radius, 1);
      const [endX, endY] = offset(to.x, to.y, to.radius, -1);
      const dependency = item.kind !== "association";
      return `<path d="M ${startX} ${startY} L ${endX} ${endY}" fill="none" stroke="${dependency ? "#65477f" : "#315b4c"}" stroke-width="2" ${dependency ? 'stroke-dasharray="6 4" marker-end="url(#dependency)"' : ""}/>${
        dependency
          ? `<text x="${(startX + endX) / 2}" y="${(startY + endY) / 2 - 8}" text-anchor="middle" fill="#573b70" stroke="#ecf8ef" stroke-width="5" paint-order="stroke">«${item.kind}»</text>`
          : ""
      }`;
    })
    .join("");

  const glyphs = diagram.elements
    .map((item) => {
      const { x, y } = points.get(item.id)!;
      const label = item.label.trim().slice(0, 56);
      const lines =
        label.length <= 25 ? [label] : [label.slice(0, 25), label.slice(25)];
      const shape =
        item.kind === "actor"
          ? `<g stroke="#315b4c" stroke-width="2" fill="#ecf8ef"><circle cx="${x}" cy="${y - 21}" r="8"/><path d="M ${x} ${y - 13} v 24 m -15 -16 h 30 m -15 16 l -10 13 m 10 -13 l 10 13" fill="none"/></g>`
          : `<ellipse cx="${x}" cy="${y}" rx="116" ry="27" fill="#f4effb" stroke="#745b8d" stroke-width="1.5"/>`;
      const baseline =
        item.kind === "actor" ? y + 42 : y + (lines.length === 1 ? 4 : -5);
      return (
        shape +
        `<text x="${x}" y="${baseline}" text-anchor="middle" fill="#193a32">${lines
          .map(
            (line, i) =>
              `<tspan x="${x}" dy="${i * 14}">${escapeSvg(line)}</tspan>`,
          )
          .join("")}</text>`
      );
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="system-ui,sans-serif" font-size="14"><title>${escapeSvg(title)}</title><defs><marker id="dependency" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M 0 0 L 7 4 L 0 8" fill="none" stroke="#65477f"/></marker></defs><rect width="100%" height="100%" fill="#def2e6"/><rect x="278" y="21" width="567" height="${height - 42}" rx="7" fill="#ecf8ef" stroke="#315b4c" stroke-width="2"/><text x="292" y="49" fill="#193a32" font-weight="700">${escapeSvg(diagram.subject.slice(0, 60))}</text>${connectors}${glyphs}</svg>`;
}
