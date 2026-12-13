import assert from "node:assert/strict";

const checks = [];
function test(name, run) {
  checks.push([name, run]);
}
import { readFile } from "node:fs/promises";
import ts from "typescript";
import {
  recommend,
  scheduleReview,
  score,
  totalXp,
} from "../src/core/learning.mjs";
import {
  interviewScenarios,
  lessons,
  translations,
  validateContent,
} from "../scripts/coverage.mjs";

async function loadTs(name) {
  const source = await readFile(
    new URL("../src/core/" + name + ".ts", import.meta.url),
    "utf8",
  );
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2020,
    },
  });
  return import(
    "data:text/javascript;base64," + Buffer.from(outputText).toString("base64")
  );
}

test("lessons have unique identifiers, valid prerequisites and exercises with solutions", () => {
  assert.deepEqual(validateContent(), []);
});

test("assessment score ignores missing answers and gives the actual percentage", () => {
  const questions = lessons[0].questions;
  const answers = Object.fromEntries(questions.map((q) => [q.id, q.answer]));
  assert.equal(score(questions, answers), 100);
  delete answers[questions[0].id];
  assert.equal(score(questions, answers), 75);
  assert.equal(score([], answers), 0);
});

test("recommendation respects prerequisite mastery and prefers the first eligible lesson", () => {
  assert.equal(recommend(lessons, {})?.id, "it-01");
  assert.equal(recommend(lessons, { "it-01": { best: 79 } })?.id, "it-01");
  assert.equal(recommend(lessons, { "it-01": { best: 80 } })?.id, "it-02");
});

test("review intervals increase, cap at 30 days and reset after a failed recall", () => {
  const day = 86_400_000;
  let review;
  for (const days of [1, 3, 7, 14, 30, 30]) {
    review = scheduleReview(review, "good", 0);
    assert.equal(review.due, days * day);
  }
  assert.deepEqual(scheduleReview(review, "again", 0), {
    stage: 0,
    due: day,
    misses: 1,
  });
});

test("reading XP and assessment XP are independent", () => {
  assert.equal(
    totalXp({
      lesson: { visited: Array.from({ length: 10 }, (_, i) => i), best: 75 },
    }),
    10,
  );
  assert.equal(totalXp({ lesson: { visited: [7, 8], best: 80 } }), 25);
});

test("backup schema accepts valid snapshots and rejects malformed nested records", async () => {
  const { initial, emptyProgress, validBackup, migrateBackup } =
    await loadTs("state");
  const snapshot = { ...initial(), progress: { "it-01": emptyProgress() } };
  assert.equal(validBackup(JSON.parse(JSON.stringify(snapshot))), true);
  const { language, companyWork, ...legacy } = snapshot;
  const previous = {
    ...legacy,
    version: 2,
    language: "en",
    drafts: { case: "saved" },
  };
  assert.deepEqual(migrateBackup(previous), {
    ...previous,
    version: 3,
    companyWork,
  });
  assert.equal(
    validBackup({
      ...snapshot,
      companyWork: {
        read: { mail: true },
        tasks: { work: { status: "done", note: " " } },
      },
    }),
    false,
  );
  assert.equal(language, "vi");
  assert.deepEqual(migrateBackup({ ...legacy, version: 1 }, "en"), {
    ...snapshot,
    language: "en",
  });
  assert.equal(
    migrateBackup({ ...legacy, version: 1, activity: null }),
    undefined,
  );
  assert.equal(validBackup({ ...snapshot, version: 99 }), false);
  assert.equal(
    validBackup({
      ...snapshot,
      progress: { "it-01": { ...emptyProgress(), step: 999 } },
    }),
    false,
  );
  assert.equal(
    validBackup({
      ...snapshot,
      reviews: { key: { stage: -1, misses: 0, due: 0 } },
    }),
    false,
  );
});

test("mock API separates authorization, malformed data and successful creation", async () => {
  const { mockRequest } = await loadTs("mockApi");
  const request = { method: "POST", path: "/orders", token: "", body: "" };
  assert.equal(mockRequest(request, []).status, 401);
  request.token = "Bearer demo-tea";
  assert.equal(mockRequest(request, []).status, 400);
  request.body = '{"itemId":"tea-01","quantity":0}';
  assert.equal(mockRequest(request, []).status, 422);
  request.body = '{"itemId":"tea-01","quantity":2}';
  const result = mockRequest(request, []);
  assert.equal(result.status, 201);
  assert.equal(result.orders[0].id, "MOCK-1");
  assert.equal(
    mockRequest({ ...request, method: "GET" }, result.orders).data.length,
    1,
  );
});

test("an omitted branch or a disconnected node fails flowchart validation", async () => {
  const { sampleFlowchart, parseFlowchart, validateFlowchart, flowchartSvg } =
    await loadTs("flowchart");
  const chart = sampleFlowchart(false);
  assert.deepEqual(validateFlowchart(chart), []);
  assert.deepEqual(parseFlowchart(JSON.stringify(chart)), chart);
  const broken = {
    ...chart,
    edges: chart.edges.filter((edge) => edge.to !== "suggest"),
  };
  assert.ok(
    validateFlowchart(broken).some((issue) => issue.code === "decision"),
  );
  assert.ok(
    validateFlowchart(broken).some((issue) => issue.code === "inaccessible"),
  );
  assert.match(flowchartSvg(chart, "Title <script>"), /Title &lt;script&gt;/);
});

test("BPMN distinguishes split types, timer placement and saved notation", async () => {
  const { sampleFlowchart, parseFlowchart, validateFlowchart, flowchartSvg } =
    await loadTs("flowchart");
  const chart = sampleFlowchart(false, "bpmn");
  assert.deepEqual(validateFlowchart(chart, "bpmn"), []);
  chart.nodes.find((node) => node.id === "match").type = "exclusive";
  const encoded = JSON.stringify(chart);
  assert.deepEqual(parseFlowchart(encoded, "bpmn"), chart);
  assert.equal(parseFlowchart(encoded), undefined);
  assert.ok(
    validateFlowchart(chart, "bpmn").some((issue) => issue.code === "gateway"),
  );
  chart.nodes.push({
    id: "tag-wait",
    type: "timer",
    label: "Sau 5 phút",
    column: 3,
    row: 0,
  });
  chart.edges.push(
    { from: "match", to: "tag-wait", label: "" },
    { from: "tag-wait", to: "end", label: "" },
  );
  assert.ok(
    validateFlowchart(chart, "bpmn").some((issue) => issue.code === "decision"),
  );
  chart.edges.find((edge) => edge.to === "handover").label = "Có";
  chart.edges.find((edge) => edge.to === "tag-wait").label = "Không";
  assert.deepEqual(validateFlowchart(chart, "bpmn"), []);
  chart.nodes.find((node) => node.id === "match").type = "parallel";
  chart.edges
    .filter((edge) => edge.from === "match")
    .forEach((edge) => {
      edge.label = "";
    });
  assert.deepEqual(validateFlowchart(chart, "bpmn"), []);
  chart.edges.pop();
  assert.ok(
    validateFlowchart(chart, "bpmn").some((issue) => issue.code === "timer"),
  );
  assert.match(
    flowchartSvg(chart, "Quy trình <cây>", "bpmn"),
    /Quy trình &lt;cây&gt;/,
  );
  assert.match(flowchartSvg(chart, "BPMN", "bpmn"), /stroke-width="4"/);
});

test("BPMN collaborations preserve old drafts and enforce participant boundaries", async () => {
  const {
    sampleFlowchart,
    sampleCollaboration,
    withDiagramPools,
    parseFlowchart,
    validateFlowchart,
    flowchartSvg,
  } = await loadTs("flowchart");
  const original = sampleFlowchart(false, "bpmn");
  const converted = withDiagramPools(original, {
    id: "nursery",
    label: "Nhà vườn",
    lanes: [{ id: "counter", label: "Quầy" }],
  });
  assert.equal(original.pools, undefined);
  assert.ok(converted.nodes.every((node) => node.laneId === "counter"));
  assert.deepEqual(converted.edges, original.edges);
  assert.deepEqual(parseFlowchart(JSON.stringify(original), "bpmn"), original);
  assert.deepEqual(
    parseFlowchart(JSON.stringify(converted), "bpmn"),
    converted,
  );

  const chart = sampleCollaboration(false);
  assert.deepEqual(parseFlowchart(JSON.stringify(chart), "bpmn"), chart);
  assert.equal(parseFlowchart(JSON.stringify(chart)), undefined);
  assert.deepEqual(validateFlowchart(chart, "bpmn"), []);
  const svg = flowchartSvg(chart, "Nhà vườn và bên giao", "bpmn");
  assert.match(svg, /Nhà lưới/);
  assert.match(svg, /marker-start="url\(#message-source\)"/);
  assert.match(svg, /stroke-dasharray="6 4"/);
  const crossPool = chart.edges.find((edge) => edge.kind === "message");
  crossPool.kind = "sequence";
  assert.ok(
    validateFlowchart(chart, "bpmn").some(
      (issue) => issue.code === "sequenceBoundary",
    ),
  );
  crossPool.kind = "message";
  crossPool.to = "match";
  assert.ok(
    validateFlowchart(chart, "bpmn").some(
      (issue) => issue.code === "messageBoundary",
    ),
  );
  crossPool.to = "carrier-start";
  assert.ok(
    validateFlowchart(chart, "bpmn").some(
      (issue) => issue.code === "messageEndpoint",
    ),
  );
  chart.nodes[0].laneId = "missing-lane";
  assert.equal(parseFlowchart(JSON.stringify(chart), "bpmn"), undefined);
});

test("UML activity and state drafts use distinct shapes and validation rules", async () => {
  const { sampleFlowchart, parseFlowchart, validateFlowchart, flowchartSvg } =
    await loadTs("flowchart");
  const activity = sampleFlowchart(false, "activity");
  const state = sampleFlowchart(false, "state");
  assert.deepEqual(
    parseFlowchart(JSON.stringify(activity), "activity"),
    activity,
  );
  assert.deepEqual(parseFlowchart(JSON.stringify(state), "state"), state);
  assert.equal(parseFlowchart(JSON.stringify(activity), "bpmn"), undefined);
  assert.equal(parseFlowchart(JSON.stringify(state)), undefined);
  assert.deepEqual(validateFlowchart(activity, "activity"), []);
  assert.deepEqual(validateFlowchart(state, "state"), []);
  assert.match(
    flowchartSvg(activity, "Checkout", "activity"),
    /\[Có mã hợp lệ\]/,
  );
  assert.match(flowchartSvg(state, "H07", "state"), /r="13" fill="none"/);
  activity.nodes.find((node) => node.id === "merge").type = "decision";
  assert.ok(
    validateFlowchart(activity, "activity").some(
      (issue) => issue.code === "activityControl",
    ),
  );
  state.edges[0].label = "[invalid initial guard]";
  assert.ok(
    validateFlowchart(state, "state").some(
      (issue) => issue.code === "stateInitial",
    ),
  );
});

test("the sequence exercise fixes premature issuance and retains directed replies", async () => {
  const {
    sampleSequence,
    parseSequence,
    moveSequenceMessage,
    validateSequence,
    sequenceSvg,
  } = await loadTs("sequenceDiagram");
  const exercise = sampleSequence(true, true);
  assert.deepEqual(parseSequence(JSON.stringify(exercise)), exercise);
  assert.ok(
    validateSequence(exercise).some((issue) => issue.code === "checkout-order"),
  );
  const repaired = moveSequenceMessage(exercise, "issue-ticket", 1);
  assert.deepEqual(validateSequence(repaired), []);
  assert.equal(exercise.messages[2].id, "issue-ticket");
  assert.equal(repaired.messages[3].id, "issue-ticket");
  assert.equal(moveSequenceMessage(repaired, "unknown", 1), repaired);
  const svg = sequenceSvg({ ...repaired, title: "<Test>" });
  assert.match(svg, /&lt;Test&gt;/);
  assert.match(svg, /stroke-dasharray="5 3"/);
  repaired.messages[2] = { ...repaired.messages[2], from: "guest" };
  assert.ok(validateSequence(repaired).some((issue) => issue.code === "reply"));
  repaired.messages[2].from = "unknown";
  assert.equal(parseSequence(JSON.stringify(repaired)), undefined);
});

test("lesson language follows stable question IDs and localizes explanations", async () => {
  const { lessonInLanguage } = await loadTs("lessonLanguage");
  const lesson = lessons.find((item) => item.id === "it-01");
  const reversed = { ...lesson, questions: [...lesson.questions].reverse() };
  const vi = lessonInLanguage(reversed);
  const en = lessonInLanguage(reversed, translations[lesson.id]);
  assert.equal(vi.title, lesson.vi);
  assert.equal(en.title, lesson.en);
  assert.equal(vi.terms[0].definition, lesson.terms[0].vi);
  assert.equal(
    en.terms[0].definition,
    "Physical parts of a computing device that you can touch.",
  );
  assert.equal(
    en.questions[0].prompt,
    translations[lesson.id].questions[reversed.questions[0].id].prompt,
  );
  assert.equal(en.questions[0].answer, vi.questions[0].answer);
  assert.throws(
    () =>
      lessonInLanguage(lesson, { ...translations[lesson.id], questions: {} }),
    /Missing English question/,
  );
});

test("use-case editing round-trips valid drafts and diagnoses incorrect relations", async () => {
  const { sampleUseCases, parseUseCaseDiagram, validateUseCases, useCaseSvg } =
    await loadTs("useCaseDiagram");
  const model = sampleUseCases(false);
  assert.deepEqual(parseUseCaseDiagram(JSON.stringify(model)), model);
  assert.deepEqual(validateUseCases(model), []);
  assert.deepEqual(
    model.relations.find((item) => item.kind === "extend"),
    {
      from: "discount",
      to: "book",
      id: "voucher",
      kind: "extend",
    },
  );
  const exercise = sampleUseCases(true, true);
  assert.ok(
    validateUseCases(exercise).some((issue) => issue.code === "endpoint"),
  );
  assert.deepEqual(parseUseCaseDiagram(JSON.stringify(exercise)), exercise);
  model.relations.push({
    id: "cycle",
    from: "total",
    to: "book",
    kind: "include",
  });
  assert.ok(
    validateUseCases(model).some((issue) => issue.code === "includeCycle"),
  );
  model.subject = '<model "new">';
  const svg = useCaseSvg(model, "<title>");
  assert.match(svg, /&lt;model &quot;new&quot;&gt;/);
  assert.match(svg, /&lt;title&gt;/);
  assert.match(svg, /«extend»/);
});

test("the ERD repair maps both parts of the screening-seat key and preserves history", async () => {
  const { sampleErd, parseErd, validateErd, erdCardinality, erdSvg } =
    await loadTs("erd");
  const correct = sampleErd(false);
  const draft = sampleErd(false, true);
  assert.deepEqual(parseErd(JSON.stringify(draft)), draft);
  assert.deepEqual(validateErd(correct), []);
  assert.ok(
    validateErd({ ...correct, references: correct.references.slice(1) }).some(
      (issue) => issue.code === "cinemaPair",
    ),
  );
  assert.ok(validateErd(draft).some((issue) => issue.code === "cinemaTicket"));
  const validRef = correct.references.find((item) => item.id === "ticket-ref");
  draft.references = draft.references.filter(
    (item) => item.id !== "ticket-ref",
  );
  draft.references.push(validRef);
  assert.deepEqual(validateErd(draft), []);
  const ticket = draft.tables.find((table) => table.id === "ticket");
  assert.deepEqual(erdCardinality(validRef, ticket), {
    child: "0..*",
    parent: "1",
  });
  ticket.fields.find((field) => field.id === "ticket-screening").required =
    false;
  assert.equal(erdCardinality(validRef, ticket).parent, "0..1");
  assert.ok(validateErd(draft).some((issue) => issue.code === "cinemaTicket"));
  assert.match(erdSvg({ ...correct, title: "<test>" }), /&lt;test&gt;/);
  assert.match(erdSvg(correct), /PK, FK/);
  validRef.columns[0].child = "removed-field";
  assert.ok(validateErd(correct).some((issue) => issue.code === "reference"));
});

test("the simulated interview offers distinct consequences and has reachable terminal outcomes", () => {
  assert.ok(interviewScenarios.length > 0);
  assert.equal(
    new Set(interviewScenarios.map(({ id }) => id)).size,
    interviewScenarios.length,
  );
  for (const { nodes } of interviewScenarios) {
    const visited = new Set();
    let terminals = 0;
    function visit(id, path = []) {
      assert.ok(!path.includes(id));
      const node = nodes[id];
      assert.ok(node?.message?.[0] && node?.message?.[1]);
      visited.add(id);
      assert.ok(node.choices.length >= 2);
      for (const option of node.choices) {
        assert.ok(option.label[0] && option.label[1]);
        assert.ok(option.consequence[0] && option.consequence[1]);
        if (option.next) visit(option.next, [...path, id]);
        else terminals++;
      }
      assert.equal(
        new Set(node.choices.map((option) => option.consequence[0])).size,
        node.choices.length,
      );
    }
    visit("request");
    assert.ok(terminals > 0);
    assert.equal(visited.size, Object.keys(nodes).length);
  }
});

for (const [name, run] of checks) {
  try {
    await run();
    console.log("PASS · " + name);
  } catch (cause) {
    console.error("FAIL · " + name, cause);
    process.exitCode = 1;
  }
}
console.log(checks.length + " checks executed.");
