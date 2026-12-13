import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../app/language";
import { useLearner } from "../../app/store";
import { AutosaveField } from "../../components/AutosaveField";
import {
  flowchartSvg,
  diagramShapes,
  parseFlowchart,
  sampleCollaboration,
  sampleFlowchart,
  validateFlowchart,
  type Flowchart,
  type DiagramMode,
  type Shape,
} from "../../core/flowchart";
import { download } from "../../core/export";
import { BpmnParticipants } from "./BpmnParticipants";

export function DiagramLab({ mode = "flowchart" }: { mode?: DiagramMode }) {
  const { t, english } = useLanguage();
  const { state, update } = useLearner();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [edgeLabel, setEdgeLabel] = useState("");
  const [edgeKind, setEdgeKind] = useState<"sequence" | "message">("sequence");
  const [status, setStatus] = useState("");
  const isBpmn = mode === "bpmn";
  const isActivity = mode === "activity";
  const isState = mode === "state";
  const saved = state.drafts[mode];
  const palette = diagramShapes[mode];
  const chart =
    (saved ? parseFlowchart(saved, mode) : undefined) ??
    sampleFlowchart(english, mode);
  const page = {
    flowchart: [
      "flowchart-lab",
      "process-flowchart",
      "a-flowchart-shows-the-order-of-work-and",
    ],
    bpmn: [
      "bpmn-lab",
      "bpmn-process",
      "start-with-a-nursery-pickup-in-one-process",
    ],
    activity: ["activity-lab", "activity-diagram", "activity-lab-intro"],
    state: ["state-lab", "state-diagram", "state-lab-intro"],
  } as const;
  const [heading, diagramTitle, introduction] = page[mode];
  const title = t(diagramTitle);
  const svg = flowchartSvg(chart, title, mode);
  const source = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  const shapeNames: Record<Shape, string> = {
    start: t("start"),
    task: t("task"),
    decision: t("decision"),
    end: t("end"),
    timer: t("intermediate-timer-event"),
    subprocess: t("collapsed-subprocess"),
    exclusive: t("exclusive-gateway"),
    parallel: t("parallel-gateway"),
    inclusive: t("inclusive-gateway"),
    merge: t("activity-merge"),
    fork: t("activity-fork"),
    join: t("activity-join"),
    state: t("state-node"),
  };
  const messages = {
    starts: t("this-exercise-expects-one-start-per-process"),
    ends: t("add-at-least-one-end"),
    decision: t("a-decision-needs-at-least-two-distinctly-labeled"),
    inaccessible: t("cannot-be-reached-from-the-start"),
    deadend: t("no-route-leads-to-an-end"),
    direction: t("incoming-or-outgoing-connections-do-not-suit-this"),
    gateway: t("a-gateway-needs-multiple-incoming-or-outgoing-paths"),
    timer: t("in-this-exercise-place-the-timer-between-two"),
    messageBoundary: t("a-message-flow-must-connect-different-pools"),
    messageEndpoint: t("in-this-lab-connect-messages-between-tasks-or"),
    sequenceBoundary: t("a-sequence-flow-can-cross-lanes-but-must"),
    overlap: t("shares-its-grid-cell-with-another-step"),
    activityControl: t("activity-control-check"),
    stateInitial: t("state-initial-check"),
  };
  function save(change: (current: Flowchart) => Flowchart) {
    void update((current) => {
      const next = change(
        parseFlowchart(current.drafts[mode] ?? "", mode) ??
          sampleFlowchart(english, mode),
      );
      return {
        ...current,
        drafts: { ...current.drafts, [mode]: JSON.stringify(next) },
      };
    });
  }
  const errors = validateFlowchart(chart, mode);
  return (
    <section className="panel">
      <h1>{t(heading)}</h1>
      <div className="actions">
        {mode !== "flowchart" && (
          <Link to="/diagram">{t("open-the-flowchart-lab")}</Link>
        )}
        {!isBpmn && <Link to="/bpmn">{t("open-the-bpmn-lab")}</Link>}
        <Link to="/uml">{t("open-the-use-case-lab")}</Link>
        {!isActivity && <Link to="/activity">{t("activity-lab")}</Link>}
        <Link to="/sequence">{t("sequence-lab")}</Link>
        {!isState && <Link to="/state-model">{t("state-lab")}</Link>}
      </div>
      <p>{t(introduction)}</p>
      {chart.pools ? (
        <div
          className="diagram-scroll"
          tabIndex={0}
          aria-label={t("diagram-preview-scroll-to-explore")}
        >
          <img className="diagram-preview" src={source} alt={title} />
        </div>
      ) : (
        <img className="diagram-preview" src={source} alt={title} />
      )}
      <div className="actions">
        <button
          onClick={() =>
            download(mode + ".svg", svg, "image/svg+xml;charset=utf-8")
          }
        >
          {t("export-svg")}
        </button>
        <button
          onClick={() => {
            const image = new Image();
            image.onload = () => {
              setStatus("");
              const canvas = document.createElement("canvas");
              const scale = Math.min(
                2,
                8192 / Math.max(image.naturalWidth, image.naturalHeight),
              );
              canvas.width = Math.round(image.naturalWidth * scale);
              canvas.height = Math.round(image.naturalHeight * scale);
              const context = canvas.getContext("2d");
              if (!context) {
                setStatus(t("could-not-create-the-image"));
                return;
              }
              context.drawImage(image, 0, 0, canvas.width, canvas.height);
              const link = document.createElement("a");
              link.href = canvas.toDataURL("image/png");
              link.download = mode + ".png";
              link.click();
            };
            image.onerror = () => setStatus(t("could-not-read-the-diagram"));
            image.src = source;
          }}
        >
          {t("export-png")}
        </button>
        <button
          onClick={() => {
            if (
              window.confirm(t("replace-your-current-diagram-with-the-sample"))
            )
              save(() => sampleFlowchart(english, mode));
          }}
        >
          {t("restore-sample")}
        </button>
        {isBpmn && (
          <button
            onClick={() => {
              if (
                !saved ||
                window.confirm(
                  t(
                    "replace-your-current-draft-with-the-courier-collaboration",
                  ),
                )
              ) {
                setEdgeKind("sequence");
                setFrom("");
                setTo("");
                save(() => sampleCollaboration(english));
              }
            }}
          >
            {t("load-the-courier-collaboration-sample")}
          </button>
        )}
      </div>
      <p role="status">{status}</p>
      <div className="inset">
        <h2>{t("structure-check")}</h2>
        {errors.length ? (
          <ul>
            {errors.map((issue, i) => (
              <li key={i}>
                {issue.name && <strong>{issue.name} · </strong>}
                {messages[issue.code]}
              </li>
            ))}
          </ul>
        ) : (
          <p>
            {isActivity || isState
              ? t("diagram-structural-checks-pass")
              : isBpmn
                ? t("the-diagram-passes-the-structural-checks-for-this")
                : t("each-step-can-be-reached-from-the-start")}
          </p>
        )}
      </div>
      {(isBpmn || isActivity) && (
        <BpmnParticipants chart={chart} save={save} activity={isActivity} />
      )}
      <h2>{t("steps")}</h2>
      {chart.nodes.map((node) => (
        <details className="inset" key={node.id}>
          <summary>{node.label || shapeNames[node.type]}</summary>
          <AutosaveField
            label={t("step-label")}
            value={node.label}
            maxLength={60}
            save={(label) =>
              save((current) => ({
                ...current,
                nodes: current.nodes.map((item) =>
                  item.id === node.id ? { ...item, label } : item,
                ),
              }))
            }
          />
          {chart.pools && (
            <label>
              {t("step-lane")}
              <select
                value={node.laneId}
                onChange={(event) => {
                  const laneId = event.target.value;
                  save((current) => {
                    if (
                      !current.pools?.some((pool) =>
                        pool.lanes.some((lane) => lane.id === laneId),
                      )
                    )
                      return current;
                    return {
                      ...current,
                      nodes: current.nodes.map((item) =>
                        item.id === node.id ? { ...item, laneId } : item,
                      ),
                    };
                  });
                }}
              >
                {chart.pools.map((pool) => (
                  <optgroup key={pool.id} label={pool.label}>
                    {pool.lanes.map((lane) => (
                      <option key={lane.id} value={lane.id}>
                        {lane.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>
          )}
          <div className="split">
            <label>
              {t("shape")}
              <select
                value={node.type}
                onChange={(event) => {
                  const type = event.target.value as Shape;
                  save((current) => ({
                    ...current,
                    nodes: current.nodes.map((item) =>
                      item.id === node.id ? { ...item, type } : item,
                    ),
                  }));
                }}
              >
                {palette.map((key) => (
                  <option value={key} key={key}>
                    {shapeNames[key]}
                  </option>
                ))}
              </select>
            </label>
            <div className="split">
              {(["column", "row"] as const).map((axis) => (
                <label key={axis}>
                  {axis === "column" ? t("column") : t("row")}
                  <select
                    value={node[axis]}
                    onChange={(event) => {
                      const value = Number(event.target.value);
                      save((current) => ({
                        ...current,
                        nodes: current.nodes.map((item) =>
                          item.id === node.id
                            ? { ...item, [axis]: value }
                            : item,
                        ),
                      }));
                    }}
                  >
                    {Array.from(
                      { length: axis === "column" ? 4 : 10 },
                      (_, i) => (
                        <option value={i} key={i}>
                          {i + 1}
                        </option>
                      ),
                    )}
                  </select>
                </label>
              ))}
            </div>
          </div>
          <button
            onClick={() =>
              save((current) => ({
                nodes: current.nodes.filter((item) => item.id !== node.id),
                edges: current.edges.filter(
                  (edge) => edge.from !== node.id && edge.to !== node.id,
                ),
              }))
            }
          >
            {t("remove-step-and-connectors")}
          </button>
        </details>
      ))}
      <button
        disabled={chart.nodes.length >= 24}
        onClick={() =>
          save((current) => {
            const laneId = current.pools?.[0]?.lanes[0]?.id;
            const empty = Array.from({ length: 40 }, (_, n) => ({
              column: n % 4,
              row: Math.floor(n / 4),
            })).find(
              (cell) =>
                !current.nodes.some(
                  (node) =>
                    node.column === cell.column &&
                    node.row === cell.row &&
                    node.laneId === laneId,
                ),
            );
            if (!empty || current.nodes.length >= 24) return current;
            return {
              ...current,
              nodes: [
                ...current.nodes,
                {
                  ...empty,
                  id: crypto.randomUUID(),
                  label: t("new-step"),
                  type: isState ? "state" : "task",
                  laneId,
                },
              ],
            };
          })
        }
      >
        {t("add-step")}
      </button>
      <h2 className="mt-5">{t("connectors")}</h2>
      <ul>
        {chart.edges.map((edge, index) => (
          <li key={edge.from + ":" + edge.to}>
            {chart.nodes.find((node) => node.id === edge.from)?.label} →{" "}
            {chart.nodes.find((node) => node.id === edge.to)?.label}{" "}
            {edge.label && `(${edge.label})`}
            {edge.kind === "message" && t("message")}
            <button
              className="ml-2"
              onClick={() =>
                save((current) => ({
                  ...current,
                  edges: current.edges.filter(
                    (item) => item.from !== edge.from || item.to !== edge.to,
                  ),
                }))
              }
              aria-label={t(
                `Xóa đường nối ${index + 1}`,
                `Remove connector ${index + 1}`,
              )}
            >
              {t("remove")}
            </button>
          </li>
        ))}
      </ul>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          save((current) => {
            if (
              current.edges.length >= 60 ||
              current.edges.some(
                (edge) => edge.from === from && edge.to === to,
              ) ||
              !current.nodes.some((node) => node.id === from) ||
              !current.nodes.some((node) => node.id === to) ||
              from === to
            )
              return current;
            return {
              ...current,
              edges: [
                ...current.edges,
                {
                  from,
                  to,
                  label: edgeLabel.trim(),
                  kind:
                    isBpmn && current.pools && edgeKind === "message"
                      ? "message"
                      : undefined,
                },
              ],
            };
          });
          setEdgeLabel("");
        }}
      >
        {isBpmn && chart.pools && (
          <label>
            {t("flow-type")}
            <select
              value={edgeKind}
              onChange={(event) =>
                setEdgeKind(
                  event.target.value === "message" ? "message" : "sequence",
                )
              }
            >
              <option value="sequence">{t("sequence")}</option>
              <option value="message">{t("message-2")}</option>
            </select>
          </label>
        )}
        <div className="split">
          {(
            [
              [from, setFrom, t("from-step")],
              [to, setTo, t("to-step")],
            ] as const
          ).map(([value, set, label]) => (
            <label key={label}>
              {label}
              <select
                required
                value={value}
                onChange={(event) => set(event.target.value)}
              >
                <option value="">{t("select-step")}</option>
                {chart.nodes.map((node) => (
                  <option value={node.id} key={node.id}>
                    {node.label}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <label>
          {isState
            ? t("state-transition-label")
            : isBpmn && edgeKind === "message" && chart.pools
              ? t("message-name")
              : t("condition-label")}
          <input
            maxLength={isState ? 80 : 20}
            value={edgeLabel}
            onChange={(event) => setEdgeLabel(event.target.value)}
          />
        </label>
        <button
          className="primary"
          disabled={
            !from ||
            !to ||
            from === to ||
            chart.edges.length >= 60 ||
            chart.edges.some((edge) => edge.from === from && edge.to === to)
          }
        >
          {t("add-connector")}
        </button>
      </form>
    </section>
  );
}
