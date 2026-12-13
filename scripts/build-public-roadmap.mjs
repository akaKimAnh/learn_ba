import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { roadmapOutcomes } from "../src/content/roadmap-outcomes.ts";

const output = resolve(process.argv[2] ?? "dist/public-roadmap");
const readJson = async (file) =>
  JSON.parse(
    await readFile(new URL("../src/content/" + file, import.meta.url)),
  );
const [lessons, vi, en] = await Promise.all([
  readJson("lessons.vi.json"),
  readJson("ui.vi.json"),
  readJson("ui.en.json"),
]);
const stages = roadmapOutcomes.map((outcome, index) => ({
  index,
  outcome,
  title: [vi["level-" + index], en["level-" + index]],
  lessons: lessons.filter(({ level }) => level === index),
}));
if (
  stages.length !== 15 ||
  lessons.length !== 160 ||
  stages.some(
    ({ title, lessons }) => title.some((text) => !text) || !lessons.length,
  ) ||
  stages.flatMap(({ lessons }) => lessons).length !== lessons.length ||
  new Set(lessons.map(({ id }) => id)).size !== lessons.length ||
  lessons.some(
    ({ vi, en, minutes }) =>
      !vi || !en || !Number.isInteger(minutes) || minutes <= 0,
  )
) {
  throw new Error(
    "Expected a bilingual 15-stage catalog of 160 unique lessons.",
  );
}
const replacements = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};
const escape = (text) =>
  text.replace(/[&<>"']/g, (character) => replacements[character]);
const bilingual = (vi, en) =>
  `<span lang="vi" data-language="vi">${escape(vi)}</span><span lang="en" data-language="en" hidden>${escape(en)}</span>`;
const list = stages
  .map(
    ({ index, title, outcome, lessons }) => `
  <li class="journey-stage"${index === 0 ? ' data-status="current"' : ""}>
    <span class="journey-stop" aria-hidden="true">${index}</span>
    <details class="journey-card" id="stage-${index}">
      <summary>
        <span class="journey-stage-label">${bilingual("Chặng " + index, "Stage " + index)}</span>
        <span class="journey-stage-title">${bilingual(...title)}</span>
        <span class="journey-stage-progress">${bilingual(lessons.length + " bài học", lessons.length + " lessons")}</span>
      </summary>
      <div class="journey-stage-body">
        <p>${bilingual(...outcome)}</p>
        <ul class="journey-lessons">
          ${lessons.map(({ vi, en, minutes }) => `<li class="journey-lesson"><div class="journey-lesson-main"><strong>${bilingual(vi, en)}</strong><small>${bilingual(minutes + " phút", minutes + " min")}</small></div></li>`).join("\n")}
        </ul>
      </div>
    </details>
  </li>`,
  )
  .join("\n");

const page = `<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#d9f1e6">
  <meta name="description" content="Lộ trình Business Analyst song ngữ Anh–Việt với 15 chặng và 160 bài từ nhập môn đến dự án cuối khóa.">
  <title>Lộ trình BA · BA With Love</title>
  <link rel="stylesheet" href="./site.css">
  <link rel="stylesheet" href="./roadmap.css">
  <link rel="stylesheet" href="./rabbit.css">
  <script src="./language.js" defer></script>
</head>
<body>
  <header class="site-header">
    <strong>BA With Love</strong>
    <div role="group" aria-label="Language" id="language-picker" hidden>
      <button type="button" data-select-language="vi" lang="vi" aria-pressed="true">Tiếng Việt</button>
      <button type="button" data-select-language="en" lang="en" aria-pressed="false">English</button>
    </div>
  </header>
  <main class="journey">
    <section class="journey-intro" aria-labelledby="journey-heading">
      <div>
        <p class="slogan">${bilingual("Ai giỏi cũng từng bắt đầu từ số 0.", "Every expert was once a beginner.")}</p>
        <h1 id="journey-heading">${bilingual("Lộ trình học Business Analyst", "Business Analyst learning roadmap")}</h1>
        <p>${bilingual("Khám phá 15 chặng và 160 bài, từ làm quen với phần mềm đến hoàn thành dự án BA. Mở từng chặng để xem mục tiêu, tên bài và thời gian dự kiến.", "Explore 15 stages and 160 lessons, from your first look at software to a full business analysis project. Open a stage to see its goal, lesson titles, and study times.")}</p>
      </div>
      <span class="rabbit-mascot" aria-hidden="true"><span class="rabbit-head"><i class="rabbit-ear"></i><i class="rabbit-ear rabbit-ear-right"></i><span class="rabbit-face"><b></b><b></b><em></em></span><span class="rabbit-book"></span></span></span>
    </section>
    <ol class="journey-stages" start="0">${list}</ol>
  </main>
</body>
</html>
`;

await mkdir(output, { recursive: true });
await Promise.all([
  writeFile(resolve(output, "index.html"), page),
  ...[
    ["./public-roadmap/site.css", "site.css"],
    ["./public-roadmap/language.js", "language.js"],
    ["../src/features/roadmap/roadmap.css", "roadmap.css"],
    ["../src/components/rabbit.css", "rabbit.css"],
  ].map(([source, target]) =>
    copyFile(new URL(source, import.meta.url), resolve(output, target)),
  ),
]);
console.log(
  `Public roadmap generated at ${output} with ${stages.length} stages and ${lessons.length} lessons.`,
);
