export const messageKinds = ["call", "signal", "reply"] as const;
export type MessageKind = (typeof messageKinds)[number];

export interface Lifeline {
  id: string;
  label: string;
}
export interface SequenceMessage {
  id: string;
  from: string;
  to: string;
  label: string;
  kind: MessageKind;
}
export interface SequenceDiagram {
  title: string;
  lifelines: Lifeline[];
  messages: SequenceMessage[];
}

export const maxLifelines = 8;
export const maxMessages = 32;

export function sampleSequence(
  english: boolean,
  correction = false,
): SequenceDiagram {
  const name = (vi: string, en: string) => (english ? en : vi);
  const submit: SequenceMessage = {
    id: "checkout",
    from: "guest",
    to: "booking",
    label: name("Thanh toán H07", "Check out H07"),
    kind: "call",
  };
  const payment: SequenceMessage = {
    id: "payment",
    from: "booking",
    to: "wallet",
    label: name(
      "Yêu cầu thu (H07, 90.000đ)",
      "Request payment (H07, 90,000 VND)",
    ),
    kind: "call",
  };
  const result: SequenceMessage = {
    id: "payment-result",
    from: "wallet",
    to: "booking",
    label: name("Thành công (H07, GD84)", "Success (H07, TX84)"),
    kind: "reply",
  };
  const ticket: SequenceMessage = {
    id: "issue-ticket",
    from: "booking",
    to: "guest",
    label: name("Vé M24 (ghế G5)", "Ticket M24 (seat G5)"),
    kind: "reply",
  };
  return {
    title: name(
      "Thanh toán xong và nhận vé",
      "Complete payment and receive ticket",
    ),
    lifelines: [
      { id: "guest", label: name("Khách", "Guest") },
      { id: "booking", label: name("Đặt vé", "Booking") },
      { id: "wallet", label: name("Bên thanh toán", "Payment provider") },
    ],
    messages: correction
      ? [submit, payment, ticket, result]
      : [submit, payment, result, ticket],
  };
}

export function parseSequence(raw: string): SequenceDiagram | undefined {
  try {
    const diagram = JSON.parse(raw) as SequenceDiagram | null;
    if (
      !diagram ||
      typeof diagram.title !== "string" ||
      !Array.isArray(diagram.lifelines) ||
      !Array.isArray(diagram.messages) ||
      diagram.lifelines.length > maxLifelines ||
      diagram.messages.length > maxMessages
    )
      return;
    const allIds = new Set<string>();
    for (const element of [...diagram.lifelines, ...diagram.messages]) {
      if (
        !element ||
        typeof element.id !== "string" ||
        !element.id ||
        allIds.has(element.id) ||
        typeof element.label !== "string"
      )
        return;
      allIds.add(element.id);
    }
    const lifelines = new Set(diagram.lifelines.map((line) => line.id));
    if (
      !diagram.messages.every(
        (message) =>
          messageKinds.includes(message.kind) &&
          lifelines.has(message.from) &&
          lifelines.has(message.to),
      )
    )
      return;
    return diagram;
  } catch {
    return undefined;
  }
}

export function moveSequenceMessage(
  diagram: SequenceDiagram,
  id: string,
  offset: -1 | 1,
): SequenceDiagram {
  const index = diagram.messages.findIndex((message) => message.id === id);
  const target = index + offset;
  if (index < 0 || target < 0 || target >= diagram.messages.length)
    return diagram;
  const messages = [...diagram.messages];
  const first = messages[index];
  const second = messages[target];
  if (!first || !second) return diagram;
  messages[index] = second;
  messages[target] = first;
  return { ...diagram, messages };
}

export function validateSequence(diagram: SequenceDiagram) {
  const issues: {
    code:
      | "title"
      | "participants"
      | "label"
      | "empty"
      | "reply"
      | "checkout-order";
    label?: string;
  }[] = [];
  if (!diagram.title.trim()) issues.push({ code: "title" });
  if (diagram.lifelines.length < 2) issues.push({ code: "participants" });
  if (diagram.messages.length === 0) issues.push({ code: "empty" });
  const outstanding: SequenceMessage[] = [];
  for (const element of [...diagram.lifelines, ...diagram.messages]) {
    if (!element.label.trim()) issues.push({ code: "label" });
  }
  for (const message of diagram.messages) {
    if (message.kind === "call") outstanding.push(message);
    if (message.kind === "reply") {
      let match = outstanding.length - 1;
      while (match >= 0) {
        const call = outstanding[match];
        if (call?.from === message.to && call.to === message.from) break;
        match--;
      }
      if (match < 0) issues.push({ code: "reply", label: message.label });
      else outstanding.splice(match, 1);
    }
  }
  const result = diagram.messages.findIndex(
    (message) => message.id === "payment-result",
  );
  const issuance = diagram.messages.findIndex(
    (message) => message.id === "issue-ticket",
  );
  if (issuance !== -1 && (result === -1 || issuance < result))
    issues.push({ code: "checkout-order" });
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

export function sequenceSvg(diagram: SequenceDiagram) {
  const participantX = new Map(
    diagram.lifelines.map((line, i) => [line.id, 114 + i * 226]),
  );
  const width = Math.max(450, diagram.lifelines.length * 226);
  const height = Math.max(210, 130 + diagram.messages.length * 55);
  const lifelines = diagram.lifelines
    .map((line) => {
      const x = participantX.get(line.id);
      if (x === undefined) return "";
      return `<path d="M ${x} 84 V ${height - 16}" stroke="#628478" stroke-dasharray="5 5"/><rect x="${x - 93}" y="47" width="186" height="36" rx="6" fill="#d7e9f7" stroke="#526f84"/><text x="${x}" y="70" text-anchor="middle" fill="#17352c">${escape(line.label.slice(0, 25))}</text>`;
    })
    .join("");
  const arrows = diagram.messages
    .map((message, index) => {
      const from = participantX.get(message.from);
      const to = participantX.get(message.to);
      if (from === undefined || to === undefined) return "";
      const y = 120 + index * 55;
      const self = from === to;
      const arrow = self
        ? `M ${from} ${y} h 46 v 15 h -46`
        : `M ${from} ${y} H ${to}`;
      const x = self ? from + 12 : (from + to) / 2;
      return `<path d="${arrow}" fill="none" stroke="#315b4c" stroke-width="2" ${message.kind === "reply" ? 'stroke-dasharray="5 3"' : ""} marker-end="url(#${message.kind === "call" ? "filled" : "open"})"/><text x="${x}" y="${y - 9}" text-anchor="${self ? "start" : "middle"}" fill="#17352c" stroke="#f4faf7" stroke-width="4" paint-order="stroke">${escape(message.label.slice(0, self ? 10 : 32))}</text>`;
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="system-ui,sans-serif" font-size="14"><title>${escape(diagram.title)}</title><defs><marker id="filled" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M 0 0 L 8 4 L 0 8 Z" fill="#315b4c"/></marker><marker id="open" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M 0 0 L 7 4 L 0 8" fill="none" stroke="#315b4c"/></marker></defs><rect width="100%" height="100%" fill="#f4faf7"/><text x="18" y="27" fill="#17352c" font-weight="700">${escape(diagram.title.slice(0, 70))}</text>${lifelines}${arrows}</svg>`;
}
