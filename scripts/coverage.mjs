import { readFileSync, writeFileSync } from "node:fs";
import { runInThisContext } from "node:vm";
import ts from "typescript";

const loadedContent = new Map();

function readContent(file) {
  if (loadedContent.has(file)) return loadedContent.get(file).exports;
  const text = readFileSync(
    new URL("../src/content/" + file + ".ts", import.meta.url),
    "utf8",
  );
  const { outputText, diagnostics } = ts.transpileModule(text, {
    fileName: file + ".ts",
    reportDiagnostics: true,
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  });
  if (diagnostics?.length) {
    const messages = diagnostics.map((entry) =>
      ts.flattenDiagnosticMessageText(entry.messageText, "\n"),
    );
    throw new Error(file + ": " + messages.join("\n"));
  }
  const module = { exports: {} };
  loadedContent.set(file, module);
  const loadLocal = (specifier) => {
    if (!/^\.\/[a-z0-9-]+$/.test(specifier))
      throw new Error("Unsupported content import: " + specifier);
    return readContent(specifier.slice(2));
  };
  const evaluate = runInThisContext(
    "(function (exports, require, module) {\n" + outputText + "\n})",
    { filename: file + ".ts" },
  );
  evaluate(module.exports, loadLocal, module);
  return module.exports;
}
const [
  { examForms },
  { foundationExamForms },
  { deliveryExamForms },
  { thinkingExamForms },
  { elicitationExamForms },
  { requirementsExamForms },
  { processExamForms },
  { systemExamForms },
  { documentationExamForms },
  { technicalExamForms },
  { productExamForms },
  { testingExamForms },
  { projectExamForms },
  { advancedExamForms },
  { careerExamForms },
  { finalExamForms },
  { caseStudies, interviewGroups, interviewScenarios },
  { companyWork },
  { requirementTasks },
  { templates },
  { toolPractice },
] = [
  readContent("level-zero-exam"),
  readContent("level-one-exam"),
  readContent("level-two-exam"),
  readContent("level-three-exam"),
  readContent("level-four-exam"),
  readContent("level-five-exam"),
  readContent("level-six-exam"),
  readContent("level-seven-exam"),
  readContent("level-eight-exam"),
  readContent("level-nine-exam"),
  readContent("level-ten-exam"),
  readContent("level-eleven-exam"),
  readContent("level-twelve-exam"),
  readContent("level-thirteen-exam"),
  readContent("level-fourteen-exam"),
  readContent("final-exam"),
  readContent("company"),
  readContent("company-work"),
  readContent("requirements"),
  readContent("templates"),
  readContent("tool-practice"),
];
export { interviewScenarios };
const read = (file) =>
  JSON.parse(
    readFileSync(new URL("../src/content/" + file, import.meta.url), "utf8"),
  );
export const lessons = read("lessons.vi.json");
export const sources = read("sources.json");
export const translations = read("lessons.en.json");
const uiEnglish = read("ui.en.json");
const uiVietnamese = read("ui.vi.json");

const examLevels = [
  examForms,
  foundationExamForms,
  deliveryExamForms,
  thinkingExamForms,
  elicitationExamForms,
  requirementsExamForms,
  processExamForms,
  systemExamForms,
  documentationExamForms,
  technicalExamForms,
  productExamForms,
  testingExamForms,
  projectExamForms,
  advancedExamForms,
  careerExamForms,
];
const levelForms = examLevels.flat();
const allForms = [...levelForms, ...finalExamForms];

export function validateContent() {
  const errors = [];
  const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]));
  const questionIds = new Set();
  const prompts = new Set();
  const text = (value) => typeof value === "string" && value.trim().length > 0;
  const list = (value, minimum = 1) =>
    Array.isArray(value) && value.length >= minimum && value.every(text);
  const exercise = (entry) =>
    entry &&
    text(entry.prompt) &&
    text(entry.solution) &&
    list(entry.hints, 2) &&
    list(entry.rubric, 2);
  if (byId.size !== lessons.length) errors.push("Duplicate lesson identifier");
  function visit(id, chain = new Set()) {
    const item = byId.get(id);
    if (!item) {
      errors.push("Missing prerequisite: " + id);
      return;
    }
    if (chain.has(id)) {
      errors.push("Circular prerequisites: " + [...chain, id].join(" → "));
      return;
    }
    if (Array.isArray(item.prerequisites))
      for (const parent of item.prerequisites)
        visit(parent, new Set([...chain, id]));
  }
  for (const lesson of lessons) {
    const tag = (field) => errors.push(lesson.id + " · invalid " + field);
    visit(lesson.id);
    for (const field of [
      "id",
      "module",
      "vi",
      "en",
      "difficulty",
      "scenario",
      "everyday",
      "professional",
      "correct",
      "incorrect",
    ])
      if (!text(lesson[field])) tag(field);
    if (
      !Number.isInteger(lesson.level) ||
      lesson.level < 0 ||
      lesson.level > 14 ||
      !Number.isInteger(lesson.minutes) ||
      lesson.minutes < 1 ||
      !["introductory", "foundation", "applied", "advanced"].includes(
        lesson.difficulty,
      ) ||
      !Array.isArray(lesson.prerequisites)
    )
      tag("metadata");
    for (const field of [
      "objectives",
      "worked",
      "mistakes",
      "takeaways",
      "completion",
      "references",
    ])
      if (!list(lesson[field])) tag(field);
    if (
      !list(lesson.lecture, 3) ||
      lesson.lecture.join(" ").split(/\s+/).length < 220
    )
      tag("substantive lecture");
    for (const refs of lesson.references ?? [])
      if (!sources[refs]) tag("reference " + refs);
    for (const name of ["guided", "independent"])
      if (!exercise(lesson[name])) tag(name);
    for (const [name, fields] of [
      ["visual", ["label", "detail"]],
      ["terms", ["en", "vi", "pronunciation", "sentence"]],
      ["cards", ["front", "back"]],
      ["interviews", ["prompt", "answer"]],
    ]) {
      if (
        !Array.isArray(lesson[name]) ||
        !lesson[name].length ||
        !lesson[name].every((entry) =>
          fields.every((field) => text(entry[field])),
        )
      )
        tag(name);
    }
    if (
      !lesson.questions?.some((q) => q.kind === "scenario") ||
      !lesson.questions?.some((q) => q.kind === "knowledge")
    )
      tag("question kinds");
    for (const q of lesson.questions ?? []) {
      const normalized = q.prompt?.toLocaleLowerCase().trim();
      if (
        !text(q.id) ||
        questionIds.has(q.id) ||
        !normalized ||
        prompts.has(normalized) ||
        !list(q.options, 2) ||
        new Set(q.options).size !== q.options.length ||
        !list(q.explanations, q.options.length) ||
        q.explanations.length !== q.options.length ||
        !Number.isInteger(q.answer) ||
        q.answer < 0 ||
        q.answer >= q.options.length
      )
        tag("question " + q.id);
      questionIds.add(q.id);
      prompts.add(normalized);
    }
    const english = translations[lesson.id];
    if (!english) {
      tag("missing English lesson");
      continue;
    }
    for (const field of [
      "module",
      "scenario",
      "everyday",
      "professional",
      "correct",
      "incorrect",
    ])
      if (!text(english[field])) tag("English " + field);
    for (const field of [
      "objectives",
      "lecture",
      "worked",
      "mistakes",
      "takeaways",
      "completion",
    ])
      if (!list(english[field])) tag("English " + field);
    for (const [field, keys] of [
      ["visual", ["label", "detail"]],
      ["interviews", ["prompt", "answer"]],
    ]) {
      if (
        !Array.isArray(english[field]) ||
        english[field].length !== lesson[field].length ||
        !english[field].every((value) =>
          keys.every((key) => text(value?.[key])),
        )
      )
        tag("English " + field);
    }
    if (
      Object.keys(english.termDefinitions ?? {}).length !==
        new Set(lesson.terms.map((term) => term.en)).size ||
      lesson.terms.some((term) => !text(english.termDefinitions?.[term.en]))
    )
      tag("English terminology");
    if (
      !exercise(english.guided) ||
      !exercise(english.independent) ||
      Object.keys(english.questions ?? {}).length !== lesson.questions.length ||
      !lesson.questions.every((question) => {
        const translation = english.questions?.[question.id];
        return (
          translation &&
          text(translation.prompt) &&
          list(translation.options, question.options.length) &&
          translation.options.length === question.options.length &&
          list(translation.explanations, question.options.length) &&
          translation.explanations.length === question.options.length
        );
      })
    )
      tag("English assessments");
  }
  for (const id of Object.keys(translations))
    if (!byId.has(id)) errors.push("Unknown translated lesson: " + id);
  for (const item of Object.values(sources)) {
    if (!text(item.title) || !/^https:\/\/[^\s]+$/.test(item.url))
      errors.push("Invalid source registry entry");
  }
  const uiKeys = new Set([
    ...Object.keys(uiEnglish),
    ...Object.keys(uiVietnamese),
  ]);
  for (const key of uiKeys)
    if (!text(uiEnglish[key]) || !text(uiVietnamese[key]))
      errors.push("Missing UI translation: " + key);
  const pair = (value) => list(value, 2) && value.length === 2;
  if (finalExamForms.length !== 2)
    errors.push("The final exam requires two distinct forms");
  for (const form of finalExamForms) {
    const covered = new Set(form.map((item) => byId.get(item.lesson)?.level));
    if (examLevels.some((_, level) => !covered.has(level)))
      errors.push("Final form does not cover every level: " + form[0]?.id);
  }
  for (const form of allForms) {
    for (const item of form) {
      const prompt = item.prompt[0]?.trim().toLocaleLowerCase();
      if (
        !byId.has(item.lesson) ||
        !text(item.id) ||
        questionIds.has(item.id) ||
        !pair(item.prompt) ||
        prompts.has(prompt) ||
        item.options.length < 2 ||
        !item.options.every(pair) ||
        !item.explanations.every(pair) ||
        item.explanations.length !== item.options.length ||
        !Number.isInteger(item.answer) ||
        item.answer < 0 ||
        item.answer >= item.options.length
      ) {
        errors.push("Invalid exam question: " + item.id);
      }
      questionIds.add(item.id);
      prompts.add(prompt);
    }
  }
  for (const task of requirementTasks) {
    if (
      !pair(task.prompt) ||
      !pair(task.model) ||
      !pair(task.hint) ||
      !pair(task.check) ||
      (task.options &&
        (!task.options.every(pair) ||
          !Number.isInteger(task.answer) ||
          task.answer < 0 ||
          task.answer >= task.options.length))
    )
      errors.push("Invalid practice task: " + task.id);
  }
  const templateIds = new Set();
  for (const template of templates) {
    const table = template.exampleTable;
    if (
      !text(template.id) ||
      templateIds.has(template.id) ||
      !pair(template.title) ||
      !pair(template.example) ||
      !template.fields.length ||
      !template.fields.every(pair) ||
      !template.review.length ||
      !template.review.every(pair) ||
      (table &&
        (!table.columns.length ||
          !table.columns.every(pair) ||
          !table.rows.length ||
          !table.rows.every(
            (row) => row.length === table.columns.length && row.every(pair),
          )))
    ) {
      errors.push("Invalid document template: " + template.id);
    }
    templateIds.add(template.id);
  }
  const scenarioIds = new Set(interviewScenarios.map(({ id }) => id));
  const caseIds = new Set();
  const draftKeys = new Set();
  for (const project of caseStudies) {
    const projectScenarios = project.scenarioIds ?? [project.id];
    const records = project.sections.flatMap(
      (section) => section.records ?? [],
    );
    if (
      caseIds.has(project.id) ||
      new Set(projectScenarios).size !== projectScenarios.length ||
      !projectScenarios.length ||
      !projectScenarios.every((id) => scenarioIds.has(id)) ||
      (project.references && !project.references.every((id) => sources[id])) ||
      new Set(records.map(({ id }) => id)).size !== records.length ||
      !records.every(({ id, detail }) => text(id) && pair(detail)) ||
      !pair(project.title) ||
      !text(project.draftPrefix) ||
      !project.sections.length ||
      !project.sections.every(({ name, text }) => pair(name) && pair(text)) ||
      !project.assignments.length
    )
      errors.push("Invalid project: " + project.id);
    caseIds.add(project.id);
    for (const task of project.assignments) {
      const key = project.draftPrefix + task.id;
      if (
        draftKeys.has(key) ||
        !text(task.id) ||
        !pair(task.title) ||
        !pair(task.prompt) ||
        !pair(task.solution) ||
        !pair(task.rubric) ||
        (task.lessonIds && !task.lessonIds.every((id) => byId.has(id)))
      )
        errors.push("Invalid project assignment: " + key);
      draftKeys.add(key);
    }
  }
  const workIds = new Set();
  for (const item of companyWork) {
    const route = new URL(item.link.to, "https://example.invalid");
    const linkedProject = caseStudies.find(
      ({ id }) => id === route.searchParams.get("project"),
    );
    const validTarget =
      (route.pathname === "/cases" &&
        linkedProject?.assignments.some(
          ({ id }) => id === route.searchParams.get("assignment"),
        )) ||
      (route.pathname === "/company" &&
        scenarioIds.has(route.searchParams.get("scenario"))) ||
      (route.pathname === "/documents" &&
        templateIds.has(route.searchParams.get("template"))) ||
      (route.pathname === "/bpmn" && !route.search);
    if (
      !text(item.id) ||
      workIds.has(item.id) ||
      !validTarget ||
      ![
        item.sender,
        item.subject,
        item.message,
        item.task,
        item.deliverable,
        item.link.text,
      ].every(pair)
    )
      errors.push("Invalid company task or link: " + item.id);
    workIds.add(item.id);
  }
  if (scenarioIds.size !== interviewScenarios.length)
    errors.push("Duplicate interview scenario ID");
  for (const scenario of interviewScenarios) {
    if (
      !text(scenario.id) ||
      !pair(scenario.title) ||
      !pair(scenario.exit.label)
    )
      errors.push("Invalid scenario title or exit: " + scenario.id);
    if (scenario.group && !interviewGroups.includes(scenario.group))
      errors.push("Invalid scenario group: " + scenario.id);
    if (
      scenario.references &&
      (!scenario.references.length ||
        !scenario.references.every((id) => sources[id]))
    )
      errors.push("Invalid scenario references: " + scenario.id);
    if (scenario.exit.route.startsWith("/classroom/")) {
      const id = scenario.exit.route.slice("/classroom/".length).split("?")[0];
      if (!byId.has(id))
        errors.push("Invalid scenario exit lesson: " + scenario.id);
    }
    if (
      scenario.exit.route.startsWith("/company?task=") &&
      !workIds.has(scenario.exit.route.slice("/company?task=".length))
    )
      errors.push("Invalid company task destination: " + scenario.id);
  }
  for (const [lessonId, practices] of Object.entries(toolPractice)) {
    if (!byId.has(lessonId))
      errors.push("Unknown lesson in tool practice: " + lessonId);
    for (const practice of practices) {
      const route = practice.alternative?.route;
      const projectParams = route?.startsWith("/cases?")
        ? new URLSearchParams(route.slice("/cases?".length))
        : null;
      const project = projectParams
        ? caseStudies.find(({ id }) => id === projectParams.get("project"))
        : undefined;
      const assignment = projectParams?.get("assignment");
      const documentPrefix = "/documents?template=";
      const scenarioPrefix = "/company?scenario=";
      const interviewPrefix = "/interview?lesson=";
      if (
        !text(practice.tool) ||
        !pair(practice.title) ||
        !pair(practice.setup) ||
        practice.steps?.length < 2 ||
        !practice.steps?.every(pair) ||
        !pair(practice.check) ||
        !list(practice.references) ||
        !practice.references.every((id) => sources[id]) ||
        (practice.alternative && !pair(practice.alternative.label)) ||
        (projectParams &&
          (!project ||
            (assignment !== null &&
              !project.assignments.some(({ id }) => id === assignment)))) ||
        (route?.startsWith(documentPrefix) &&
          !templateIds.has(route.slice(documentPrefix.length))) ||
        (route?.startsWith(scenarioPrefix) &&
          !scenarioIds.has(route.slice(scenarioPrefix.length))) ||
        (route?.startsWith(interviewPrefix) &&
          !byId.get(route.slice(interviewPrefix.length))?.interviews.length)
      )
        errors.push("Invalid tool practice: " + lessonId);
    }
  }
  return errors;
}

function writeSourceAppendix() {
  const levels = [
    "IT từ số 0",
    "Nền tảng BA",
    "Cách phát triển phần mềm",
    "Tư duy kinh doanh",
    "Khai thác yêu cầu",
    "Phân tích yêu cầu",
    "Mô hình hóa quy trình",
    "Mô hình hóa hệ thống",
    "Tài liệu BA",
    "Kỹ thuật cho BA",
    "UX và sản phẩm",
    "Kiểm thử và UAT",
    "BA trong dự án",
    "Phân tích nâng cao",
    "Nghề nghiệp và dự án cuối khóa",
  ];
  const lines = [
    "# Nguồn tài liệu theo bài",
    "",
    "Các link dẫn đến tài liệu gốc dùng để đối chiếu khái niệm và hướng dẫn thao tác. Lời giảng, tình huống và bài tập được viết riêng cho BA With Love.",
    "",
    "Trong web, link nguồn hiển thị ngay dưới nội dung của mỗi phần bài học.",
  ];
  for (const [level, title] of levels.entries()) {
    const entries = lessons.filter((lesson) => lesson.level === level);
    if (!entries.length) continue;
    lines.push(
      "",
      `## Chặng ${level} · ${title}`,
      "",
      "| Bài học | Nguồn |",
      "| --- | --- |",
    );
    for (const lesson of entries) {
      const practices = toolPractice[lesson.id] ?? [];
      const ids = new Set([
        ...lesson.references,
        ...practices.flatMap((practice) => practice.references),
      ]);
      const links = [...ids].map((id) => {
        const { title, url } = sources[id];
        return `[${title}](${url})`;
      });
      lines.push(
        `| ${lesson.vi.replaceAll("|", "\\|")} | ${links.join(", ")} |`,
      );
    }
  }
  writeFileSync(
    new URL("../docs/NGUON_BAI_HOC.md", import.meta.url),
    lines.join("\n") + "\n",
  );
}

if (process.argv[1]?.endsWith("coverage.mjs")) {
  const violations = validateContent();
  const count = (field) => lessons.flatMap((lesson) => lesson[field]).length;
  console.log(
    JSON.stringify(
      {
        lessons: lessons.length,
        translated: Object.keys(translations).length,
        questions:
          count("questions") +
          allForms.flat().length +
          requirementTasks.filter((task) => task.options).length,
        exercises:
          lessons.length * 2 +
          caseStudies.flatMap(({ assignments }) => assignments).length +
          requirementTasks.length,
        cases: caseStudies.length,
        capstones: caseStudies.filter(({ kind }) => kind === "capstone").length,
        companyTasks: companyWork.length,
        simulationScenarios: interviewScenarios.length,
        simulationNodes: interviewScenarios.reduce(
          (count, { nodes }) => count + Object.keys(nodes).length,
          0,
        ),
        templates: templates.length,
        levelExams: examLevels.filter((forms) => forms.length > 0).length,
        levelExamForms: levelForms.length,
        finalExams: finalExamForms.length ? 1 : 0,
        finalExamForms: finalExamForms.length,
        toolExercises: Object.values(toolPractice).flat().length,
        cards: count("cards"),
        interviews: count("interviews"),
        sources: Object.keys(sources).length,
        violations,
      },
      null,
      2,
    ),
  );
  if (violations.length) process.exitCode = 1;
  else if (process.argv.includes("--write-sources")) writeSourceAppendix();
}
