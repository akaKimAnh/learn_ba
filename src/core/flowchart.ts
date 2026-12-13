export const flowchartShapes = ["start", "task", "decision", "end"] as const;
export const bpmnShapes = [
  "start",
  "task",
  "timer",
  "subprocess",
  "exclusive",
  "parallel",
  "inclusive",
  "end",
] as const;
export const activityShapes = [
  "start",
  "task",
  "decision",
  "merge",
  "fork",
  "join",
  "end",
] as const;
export const stateShapes = ["start", "state", "end"] as const;
export type Shape =
  | (typeof flowchartShapes)[number]
  | (typeof bpmnShapes)[number]
  | (typeof activityShapes)[number]
  | (typeof stateShapes)[number];
export const diagramShapes = {
  flowchart: flowchartShapes,
  bpmn: bpmnShapes,
  activity: activityShapes,
  state: stateShapes,
};
export type DiagramMode = keyof typeof diagramShapes;
export interface DiagramNode {
  id: string;
  label: string;
  type: Shape;
  column: number;
  row: number;
  laneId?: string;
}
export interface DiagramEdge {
  from: string;
  to: string;
  label: string;
  kind?: "sequence" | "message";
}
interface Lane {
  id: string;
  label: string;
}
export interface DiagramPool {
  id: string;
  label: string;
  lanes: Lane[];
}
export interface Flowchart {
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  pools?: DiagramPool[];
}

export const maxDiagramPools = 4;
export const maxPoolLanes = 6;

function validPools(pools: DiagramPool[]) {
  const ids = new Set<string>();
  const validItem = (item: Lane) => {
    if (
      !item ||
      typeof item.id !== "string" ||
      !item.id ||
      typeof item.label !== "string" ||
      ids.has(item.id)
    )
      return false;
    ids.add(item.id);
    return true;
  };
  return (
    Array.isArray(pools) &&
    pools.length > 0 &&
    pools.length <= maxDiagramPools &&
    pools.every(
      (pool) =>
        validItem(pool) &&
        Array.isArray(pool.lanes) &&
        pool.lanes.length > 0 &&
        pool.lanes.length <= maxPoolLanes &&
        pool.lanes.every(validItem),
    )
  );
}

export function withDiagramPools(
  chart: Flowchart,
  pool: DiagramPool,
): Flowchart {
  if (chart.pools) return chart;
  const firstLane = pool.lanes[0];
  if (!firstLane) return chart;
  return {
    ...chart,
    pools: [pool],
    nodes: chart.nodes.map((node) => ({ ...node, laneId: firstLane.id })),
  };
}

export function sampleCollaboration(english: boolean): Flowchart {
  const name = (vi: string, en: string) => (english ? en : vi);
  return {
    pools: [
      {
        id: "nursery",
        label: name("Nhà vườn Trúc Mộc", "Trúc Mộc nursery"),
        lanes: [
          { id: "greenhouse", label: name("Nhà lưới", "Greenhouse") },
          { id: "counter", label: name("Quầy", "Counter") },
        ],
      },
      {
        id: "carrier",
        label: name("Bên giao cây", "Plant courier"),
        lanes: [{ id: "dispatch", label: name("Điều phối", "Dispatch") }],
      },
    ],
    nodes: [
      {
        id: "start",
        label: name("Có đơn cần giao", "Delivery requested"),
        type: "start",
        laneId: "counter",
        column: 0,
        row: 0,
      },
      {
        id: "lookup",
        label: name("Tra đơn", "Look up order"),
        type: "task",
        laneId: "counter",
        column: 1,
        row: 0,
      },
      {
        id: "match",
        label: name("Đối chiếu chậu, thẻ", "Match plant and tag"),
        type: "task",
        laneId: "greenhouse",
        column: 1,
        row: 0,
      },
      {
        id: "send",
        label: name("Gửi phiếu giao", "Send dispatch request"),
        type: "task",
        laneId: "counter",
        column: 2,
        row: 0,
      },
      {
        id: "end",
        label: name("Đã gửi phiếu", "Request sent"),
        type: "end",
        laneId: "counter",
        column: 3,
        row: 0,
      },
      {
        id: "carrier-start",
        label: name("Bắt đầu nhận chuyến", "Dispatch intake starts"),
        type: "start",
        laneId: "dispatch",
        column: 1,
        row: 0,
      },
      {
        id: "accept",
        label: name("Nhận phiếu giao", "Receive dispatch request"),
        type: "task",
        laneId: "dispatch",
        column: 2,
        row: 0,
      },
      {
        id: "carrier-end",
        label: name("Phiếu được ghi nhận", "Request recorded"),
        type: "end",
        laneId: "dispatch",
        column: 3,
        row: 0,
      },
    ],
    edges: [
      { from: "start", to: "lookup", label: "" },
      { from: "lookup", to: "match", label: "" },
      { from: "match", to: "send", label: "" },
      { from: "send", to: "end", label: "" },
      { from: "carrier-start", to: "accept", label: "" },
      { from: "accept", to: "carrier-end", label: "" },
      {
        from: "send",
        to: "accept",
        kind: "message",
        label: name("Phiếu giao", "Dispatch request"),
      },
    ],
  };
}

export function sampleFlowchart(
  english: boolean,
  mode: DiagramMode = "flowchart",
): Flowchart {
  const label = (vi: string, en: string) => (english ? en : vi);
  if (mode === "activity") {
    return {
      pools: [
        {
          id: "checkout",
          label: label("Hoạt động thanh toán", "Checkout activity"),
          lanes: [
            { id: "guest", label: label("Khách", "Guest") },
            { id: "booking", label: label("Đặt vé", "Booking") },
          ],
        },
      ],
      nodes: [
        {
          id: "start",
          type: "start",
          label: "",
          laneId: "guest",
          column: 0,
          row: 0,
        },
        {
          id: "choose",
          type: "task",
          label: label(
            "Chọn dùng mã hay không",
            "Choose whether to use a voucher",
          ),
          laneId: "guest",
          column: 1,
          row: 0,
        },
        {
          id: "decide",
          type: "decision",
          label: label("Có mã hợp lệ?", "Valid voucher?"),
          laneId: "booking",
          column: 1,
          row: 0,
        },
        {
          id: "voucher",
          type: "task",
          label: label("Tính tổng đã giảm", "Calculate discount total"),
          laneId: "booking",
          column: 0,
          row: 1,
        },
        {
          id: "base",
          type: "task",
          label: label("Giữ giá gốc", "Keep base price"),
          laneId: "booking",
          column: 2,
          row: 1,
        },
        {
          id: "merge",
          type: "merge",
          label: "",
          laneId: "booking",
          column: 1,
          row: 2,
        },
        {
          id: "confirm",
          type: "task",
          label: label("Xác nhận giá", "Confirm price"),
          laneId: "guest",
          column: 3,
          row: 1,
        },
        {
          id: "end",
          type: "end",
          label: "",
          laneId: "guest",
          column: 3,
          row: 0,
        },
      ],
      edges: [
        { from: "start", to: "choose", label: "" },
        { from: "choose", to: "decide", label: "" },
        {
          from: "decide",
          to: "voucher",
          label: label("Có mã hợp lệ", "valid voucher"),
        },
        { from: "decide", to: "base", label: label("Còn lại", "else") },
        { from: "voucher", to: "merge", label: "" },
        { from: "base", to: "merge", label: "" },
        { from: "merge", to: "confirm", label: "" },
        { from: "confirm", to: "end", label: "" },
      ],
    };
  }
  if (mode === "state") {
    return {
      nodes: [
        { id: "start", type: "start", label: "", column: 0, row: 1 },
        {
          id: "hold",
          type: "state",
          label: label("Đang giữ H07", "Held H07"),
          column: 1,
          row: 1,
        },
        {
          id: "confirmed",
          type: "state",
          label: label("Đã xác nhận", "Confirmed"),
          column: 2,
          row: 0,
        },
        {
          id: "expired",
          type: "state",
          label: label("Hết hạn", "Expired"),
          column: 2,
          row: 2,
        },
        { id: "end", type: "end", label: "", column: 3, row: 1 },
      ],
      edges: [
        { from: "start", to: "hold", label: "" },
        {
          from: "hold",
          to: "confirmed",
          label: label(
            "Nhận tiền [trước 19h, đúng H07] / ghi nhận",
            "Payment [before 19:00, matches H07] / record",
          ),
        },
        {
          from: "hold",
          to: "expired",
          label: label(
            "19h00 [chưa xác nhận] / thả ghế",
            "19:00 [unconfirmed] / release seat",
          ),
        },
        { from: "confirmed", to: "end", label: "" },
        { from: "expired", to: "end", label: "" },
      ],
    };
  }
  if (mode === "bpmn") {
    return {
      nodes: [
        {
          id: "start",
          label: label("Có mã nhận cây", "Pickup requested"),
          type: "start",
          column: 0,
          row: 0,
        },
        {
          id: "lookup",
          label: label("Tra đơn", "Look up order"),
          type: "task",
          column: 1,
          row: 0,
        },
        {
          id: "match",
          label: label("Đối chiếu chậu, thẻ", "Match plant and tag"),
          type: "task",
          column: 2,
          row: 0,
        },
        {
          id: "handover",
          label: label("Giao cây và lưu giờ", "Hand over and log"),
          type: "task",
          column: 2,
          row: 1,
        },
        {
          id: "end",
          label: label("Đã ghi nhận giao", "Handover recorded"),
          type: "end",
          column: 3,
          row: 1,
        },
      ],
      edges: [
        { from: "start", to: "lookup", label: "" },
        { from: "lookup", to: "match", label: "" },
        { from: "match", to: "handover", label: "" },
        { from: "handover", to: "end", label: "" },
      ],
    };
  }
  return {
    nodes: [
      {
        id: "start",
        label: english ? "Order arrives" : "Có yêu cầu đặt",
        type: "start",
        column: 1,
        row: 0,
      },
      {
        id: "check",
        label: english ? "Item available?" : "Còn món?",
        type: "decision",
        column: 1,
        row: 1,
      },
      {
        id: "prepare",
        label: english ? "Prepare the drink" : "Pha món đã chọn",
        type: "task",
        column: 0,
        row: 2,
      },
      {
        id: "suggest",
        label: english ? "Suggest another item" : "Gợi ý món khác",
        type: "task",
        column: 2,
        row: 2,
      },
      {
        id: "end",
        label: english ? "Respond to the guest" : "Báo kết quả cho khách",
        type: "end",
        column: 1,
        row: 3,
      },
    ],
    edges: [
      { from: "start", to: "check", label: "" },
      { from: "check", to: "prepare", label: english ? "Yes" : "Có" },
      { from: "check", to: "suggest", label: english ? "No" : "Không" },
      { from: "prepare", to: "end", label: "" },
      { from: "suggest", to: "end", label: "" },
    ],
  };
}

export function parseFlowchart(
  raw: string,
  mode: DiagramMode = "flowchart",
): Flowchart | undefined {
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object") return;
    const chart = value as Flowchart;
    if (
      !Array.isArray(chart.nodes) ||
      !Array.isArray(chart.edges) ||
      chart.nodes.length > 24 ||
      chart.edges.length > 60
    )
      return;
    if (
      chart.pools !== undefined &&
      (!(mode === "bpmn" || mode === "activity") ||
        !validPools(chart.pools) ||
        (mode === "activity" && chart.pools.length !== 1))
    )
      return;
    const lanes = new Set(
      chart.pools?.flatMap((pool) => pool.lanes.map((lane) => lane.id)),
    );
    if (
      chart.nodes.some(
        (node) =>
          !node ||
          typeof node.id !== "string" ||
          !node.id ||
          typeof node.label !== "string" ||
          !diagramShapes[mode].some((shape) => shape === node.type) ||
          !Number.isInteger(node.column) ||
          node.column < 0 ||
          node.column > 3 ||
          !Number.isInteger(node.row) ||
          node.row < 0 ||
          node.row > 9 ||
          (chart.pools
            ? !node.laneId || !lanes.has(node.laneId)
            : node.laneId !== undefined),
      )
    )
      return;
    const ids = new Set(chart.nodes.map((node) => node.id));
    if (
      ids.size !== chart.nodes.length ||
      chart.edges.some(
        (edge) =>
          !edge ||
          !ids.has(edge.from) ||
          !ids.has(edge.to) ||
          typeof edge.label !== "string" ||
          (edge.kind !== undefined &&
            (mode !== "bpmn" ||
              (edge.kind !== "sequence" && edge.kind !== "message") ||
              (edge.kind === "message" && !chart.pools))),
      )
    )
      return;
    return chart;
  } catch {
    return undefined;
  }
}

export function validateFlowchart(
  chart: Flowchart,
  mode: DiagramMode = "flowchart",
) {
  const starts = chart.nodes.filter((node) => node.type === "start");
  const ends = chart.nodes.filter((node) => node.type === "end");
  const issues: {
    code:
      | "starts"
      | "ends"
      | "decision"
      | "inaccessible"
      | "deadend"
      | "direction"
      | "gateway"
      | "timer"
      | "activityControl"
      | "stateInitial"
      | "messageBoundary"
      | "messageEndpoint"
      | "sequenceBoundary"
      | "overlap";
    name?: string;
  }[] = [];
  const poolByLane = new Map(
    chart.pools?.flatMap((pool) =>
      pool.lanes.map((lane) => [lane.id, pool.id] as const),
    ),
  );
  const poolOf = (node: DiagramNode) => poolByLane.get(node.laneId ?? "");
  const boundaries = chart.pools ?? [{ id: undefined, label: undefined }];
  for (const pool of boundaries) {
    if (starts.filter((node) => poolOf(node) === pool.id).length !== 1)
      issues.push({ code: "starts", name: pool.label });
    if (!ends.some((node) => poolOf(node) === pool.id))
      issues.push({ code: "ends", name: pool.label });
  }
  const nodes = new Map(chart.nodes.map((node) => [node.id, node]));
  const sequence = chart.edges.filter((edge) => {
    const from = nodes.get(edge.from);
    const to = nodes.get(edge.to);
    if (!from || !to) return false;
    const samePool = poolOf(from) === poolOf(to);
    const name = from.label + " → " + to.label;
    if (edge.kind === "message") {
      if (samePool) issues.push({ code: "messageBoundary", name });
      if (
        ![from.type, to.type].every(
          (type) => type === "task" || type === "subprocess",
        )
      )
        issues.push({ code: "messageEndpoint", name });
      return false;
    }
    if (!samePool) issues.push({ code: "sequenceBoundary", name });
    return samePool;
  });
  function walk(starting: string[], reverse: boolean) {
    const visited = new Set<string>();
    const queue = [...starting];
    while (queue.length) {
      const current = queue.pop();
      if (!current || visited.has(current)) continue;
      visited.add(current);
      for (const edge of sequence) {
        if (reverse ? edge.to === current : edge.from === current)
          queue.push(reverse ? edge.from : edge.to);
      }
    }
    return visited;
  }
  const reached = walk(
    starts.map((node) => node.id),
    false,
  );
  const canFinish = walk(
    ends.map((node) => node.id),
    true,
  );
  const cells = new Set<string>();
  for (const node of chart.nodes) {
    const name = node.label || node.id;
    const outgoing = sequence.filter((edge) => edge.from === node.id);
    const incoming = sequence.filter((edge) => edge.to === node.id);
    if (!reached.has(node.id)) issues.push({ code: "inaccessible", name });
    if (!canFinish.has(node.id)) issues.push({ code: "deadend", name });
    if (
      (node.type === "start" && incoming.length) ||
      (node.type === "end" && outgoing.length)
    )
      issues.push({ code: "direction", name });
    if (node.type === "decision") {
      const labels = outgoing.map((edge) =>
        edge.label.toLocaleLowerCase().trim(),
      );
      if (
        labels.length < 2 ||
        labels.includes("") ||
        new Set(labels).size !== labels.length
      )
        issues.push({ code: "decision", name });
    }
    if (
      mode === "activity" &&
      ((node.type === "decision" && incoming.length !== 1) ||
        ((node.type === "merge" || node.type === "join") &&
          (incoming.length < 2 || outgoing.length !== 1)) ||
        (node.type === "fork" &&
          (incoming.length !== 1 || outgoing.length < 2)))
    ) {
      issues.push({ code: "activityControl", name });
    }
    if (
      mode === "state" &&
      node.type === "start" &&
      (outgoing.length !== 1 ||
        outgoing.some((edge) => /\[|\]/.test(edge.label)))
    ) {
      issues.push({ code: "stateInitial", name });
    }
    if (
      mode === "bpmn" &&
      node.type === "timer" &&
      (incoming.length !== 1 || outgoing.length !== 1)
    ) {
      issues.push({ code: "timer", name });
    }
    if (
      mode === "bpmn" &&
      (node.type === "exclusive" ||
        node.type === "inclusive" ||
        node.type === "parallel")
    ) {
      if (incoming.length < 2 && outgoing.length < 2)
        issues.push({ code: "gateway", name });
      if (node.type !== "parallel" && outgoing.length > 1) {
        const labels = outgoing.map((edge) =>
          edge.label.toLocaleLowerCase().trim(),
        );
        if (labels.includes("") || new Set(labels).size !== labels.length)
          issues.push({ code: "decision", name });
      }
    }
    const cell = [node.laneId, node.column, node.row].join(",");
    if (cells.has(cell)) issues.push({ code: "overlap", name });
    cells.add(cell);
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
function diagramLayout(chart: Flowchart) {
  const laneTop = new Map<string, number>();
  const poolHeaders: string[] = [];
  const width = chart.pools ? 967 : 0;
  let bottom = 12;
  for (const pool of chart.pools ?? []) {
    poolHeaders.push(
      `<g stroke="#568675"><rect x="12" y="${bottom}" width="${width - 24}" height="30" fill="#bce3ce"/><text x="22" y="${bottom + 20}" stroke="none" fill="#163c31" font-weight="700">${escape(pool.label.slice(0, 70))}</text></g>`,
    );
    bottom += 30;
    for (const lane of pool.lanes) {
      const lastRow = Math.max(
        0,
        ...chart.nodes
          .filter((node) => node.laneId === lane.id)
          .map((node) => node.row),
      );
      const height = 121 + lastRow * 100;
      laneTop.set(lane.id, bottom);
      poolHeaders.push(
        `<g stroke="#568675"><rect x="12" y="${bottom}" width="${width - 24}" height="${height}" fill="#e8f8ef"/><path d="M 135 ${bottom} v ${height}"/><text x="22" y="${bottom + 24}" stroke="none" fill="#163c31">${escape(lane.label.slice(0, 15))}${lane.label.length > 15 ? "…" : ""}</text></g>`,
      );
      bottom += height;
    }
    bottom += 18;
  }
  return {
    width,
    bottom,
    headers: poolHeaders.join(""),
    coordinate: (node: DiagramNode) => ({
      x: (chart.pools ? 235 : 100) + node.column * 205,
      y: (laneTop.get(node.laneId ?? "") ?? 0) + 52 + node.row * 100,
    }),
  };
}

const isEvent = (shape: Shape) =>
  shape === "start" || shape === "end" || shape === "timer";
const isGateway = (shape: Shape) =>
  shape === "exclusive" || shape === "parallel" || shape === "inclusive";

export function flowchartSvg(
  chart: Flowchart,
  title: string,
  mode: DiagramMode = "flowchart",
) {
  const uml = mode === "activity" || mode === "state";
  const {
    coordinate,
    headers,
    bottom,
    width: layoutWidth,
  } = diagramLayout(chart);
  const width = Math.max(
    420,
    layoutWidth,
    ...chart.nodes.map((node) => coordinate(node).x + 110),
  );
  const height = Math.max(
    165,
    bottom,
    ...chart.nodes.map(
      (node) => coordinate(node).y + (mode === "bpmn" ? 66 : 50),
    ),
  );
  const nodes = new Map(chart.nodes.map((node) => [node.id, node]));
  const arrows = chart.edges
    .map((edge) => {
      const a = nodes.get(edge.from);
      const b = nodes.get(edge.to);
      if (!a || !b) return "";
      const { x, y } = coordinate(a);
      const { x: nextX, y: nextY } = coordinate(b);
      const horizontal = y === nextY;
      const step = horizontal ? Math.sign(nextX - x) : Math.sign(nextY - y);
      if ((mode === "bpmn" || uml) && x === nextX && y === nextY) return "";
      const reach = (node: DiagramNode) =>
        uml && isEvent(node.type)
          ? 13
          : uml && (node.type === "fork" || node.type === "join")
            ? horizontal
              ? 43
              : 5
            : uml && (node.type === "decision" || node.type === "merge")
              ? 26
              : mode === "bpmn" && isEvent(node.type)
                ? 22
                : mode === "bpmn" && isGateway(node.type)
                  ? 29
                  : horizontal
                    ? 90
                    : 27;
      const sx = x + (horizontal ? step * reach(a) : 0);
      const sy = y + (horizontal ? 0 : step * reach(a));
      const ex = nextX - (horizontal ? step * (reach(b) + 1) : 0);
      const ey = nextY - (horizontal ? 0 : step * (reach(b) + 1));
      const message = edge.kind === "message";
      const stroke = message ? "#3d5599" : "#286c54";
      const text =
        mode === "activity" && a.type === "decision" && edge.label
          ? `[${edge.label}]`
          : edge.label;
      const lines =
        uml && text.length > 26
          ? [text.slice(0, 26), text.slice(26, 59)]
          : [text.slice(0, uml ? 32 : 20)];
      const lx = (sx + ex) / 2 + 6;
      return `<path d="M ${sx} ${sy} L ${ex} ${ey}" fill="none" stroke="${stroke}" stroke-width="2" ${message ? 'stroke-dasharray="6 4" marker-start="url(#message-source)" marker-end="url(#message-arrow)"' : 'marker-end="url(#arrow)"'}/><text x="${lx}" y="${(sy + ey) / 2 - 6}" paint-order="stroke" stroke="#dcf3e6" stroke-width="4" fill="${stroke}">${lines.map((line, index) => `<tspan x="${lx}" dy="${index * 14}">${escape(line)}</tspan>`).join("")}</text>`;
    })
    .join("");
  const boxes = chart.nodes
    .map((node) => {
      const { x, y } = coordinate(node);
      const label = node.label.trim().slice(0, 60);
      const words = label.split(/\s+/);
      const lines = [""];
      for (const word of words) {
        const n = lines.length - 1;
        if ((lines[n]?.length ?? 0) + word.length > 22 && lines[n])
          lines.push(word);
        else lines[n] = (lines[n] ? lines[n] + " " : "") + word;
      }
      const outside =
        (mode === "bpmn" && (isEvent(node.type) || isGateway(node.type))) ||
        (uml &&
          (isEvent(node.type) ||
            node.type === "decision" ||
            node.type === "merge" ||
            node.type === "fork" ||
            node.type === "join"));
      const shape =
        uml && (node.type === "start" || node.type === "end")
          ? `<circle cx="${x}" cy="${y}" r="7" fill="#163c31"/>${node.type === "end" ? `<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="#163c31"/>` : ""}`
          : uml && (node.type === "decision" || node.type === "merge")
            ? `<path d="M ${x} ${y - 25} l 25 25 l -25 25 l -25 -25 Z" fill="#eee7fa"/>`
            : uml && (node.type === "fork" || node.type === "join")
              ? `<rect x="${x - 42}" y="${y - 4}" width="84" height="8" fill="#163c31"/>`
              : mode === "bpmn" && isEvent(node.type)
                ? `<circle cx="${x}" cy="${y}" r="21" fill="#e8f8ef" stroke-width="${node.type === "end" ? 4 : 1.5}"/>${
                    node.type === "timer"
                      ? `<circle cx="${x}" cy="${y}" r="17" fill="none"/><circle cx="${x}" cy="${y}" r="10" fill="none"/><path d="M ${x} ${y - 7} V ${y} l 6 3" fill="none"/>`
                      : ""
                  }`
                : mode === "bpmn" && isGateway(node.type)
                  ? `<path d="M ${x} ${y - 28} l 28 28 l -28 28 l -28 -28 Z" fill="#efedc9"/>${
                      node.type === "inclusive"
                        ? `<circle cx="${x}" cy="${y}" r="11" fill="none" stroke-width="3"/>`
                        : node.type === "parallel"
                          ? `<path d="M ${x - 12} ${y} h 24 M ${x} ${y - 12} v 24" stroke-width="3"/>`
                          : `<path d="M ${x - 9} ${y - 9} l 18 18 m 0 -18 l -18 18" stroke-width="3"/>`
                    }`
                  : node.type === "decision"
                    ? `<path d="M ${x} ${y - 30} L ${x + 94} ${y} L ${x} ${y + 30} L ${x - 94} ${y} Z" fill="#efedc9"/>`
                    : `<rect x="${x - 90}" y="${y - 27}" width="180" height="54" rx="${node.type === "task" || node.type === "subprocess" || node.type === "state" ? 9 : 26}" fill="${node.type === "task" || node.type === "subprocess" || node.type === "state" ? "#c0ead4" : "#e8f8ef"}"/>${
                        node.type === "subprocess"
                          ? `<rect x="${x - 6}" y="${y + 13}" width="12" height="12" fill="none"/><path d="M ${x - 4} ${y + 19} h 8 M ${x} ${y + 15} v 8"/>`
                          : ""
                      }`;
      const yLabel = outside
        ? y + 43
        : y +
          (lines.length === 1 ? 5 : -2) -
          (node.type === "subprocess" ? 10 : 0);
      return `<g stroke="#568675" stroke-width="1.5">${shape}</g><text x="${x}" y="${yLabel}" text-anchor="middle" fill="#163c31">${lines
        .slice(0, 2)
        .map(
          (line, i) =>
            `<tspan x="${x}" dy="${i * 16}">${escape(line.slice(0, 22))}${i === 1 && lines.length > 2 ? "…" : ""}</tspan>`,
        )
        .join("")}</text>`;
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="system-ui,sans-serif" font-size="13"><title>${escape(title)}</title><rect width="100%" height="100%" rx="15" fill="#dcf3e6"/><defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M 0 0 L 7 4 L 0 8 Z" fill="#286c54"/></marker><marker id="message-source" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5"><circle cx="3.5" cy="3.5" r="2.5" fill="#e8f8ef" stroke="#3d5599"/></marker><marker id="message-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M 0 0 L 7 4 L 0 8" fill="none" stroke="#3d5599"/></marker></defs>${headers}${arrows}${boxes}</svg>`;
}
