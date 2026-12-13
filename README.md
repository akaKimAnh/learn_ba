# BA With Love – From Zero to Hero

Every expert was once a beginner.

[Mở lộ trình học](https://akakimanh.github.io/learn_ba/#/roadmap) · [Hướng dẫn sử dụng bằng tiếng Việt](docs/HUONG_DAN_SU_DUNG.md)

BA With Love is a browser-local learning app for Vietnamese-speaking beginners. The current release is a partial implementation. It includes the IT, BA foundations, delivery, business thinking and elicitation levels, plus the requirements level, eleven process modeling lessons, twelve system modeling lessons, eleven BA documentation lessons, sixteen technical BA lessons, ten product and UX lessons, ten testing and delivery lessons, ten project-practice lessons, ten advanced BA lessons, twelve career and capstone lessons, 15 level exams and a comprehensive final exam in 32 forms, 123 guided tool exercises, and practice labs including collaborative BPMN, four UML views, ERD and offline SQLite, ten fictional projects (including Mạch Nước and the Đèn Giấy capstone), fifty scripted workplace scenarios, a seven-task intern workflow with saved inbox and evidence notes, and a review workflow. The mint journey map connects all fifteen stages, includes the original rabbit mascot and links directly to the next eligible lesson. [Current coverage](CONTENT_COVERAGE.md)

## Run locally

[Hướng dẫn sử dụng bằng tiếng Việt](docs/HUONG_DAN_SU_DUNG.md) · [Nguồn tài liệu theo bài](docs/NGUON_BAI_HOC.md)

Use Node.js 22. Install dependencies, then start Vite.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Switch between Vietnamese and English in the top bar. Go to **Settings → Backup and restore** to export your progress. The JSON includes notes and drafts. Store it privately. To move to another browser, open the app there and import the file after reviewing the restore confirmation.

## Check and build

```sh
npm run content:check
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run build
npm run test:artifact
npx playwright install chromium
npm run test:e2e
npm run preview
```

Build output is in `dist/`. Offline support requires the production build and an initial visit on HTTPS or localhost to install the worker and cache assets. Progress is scoped to a browser profile and site origin. Clearing site data can erase it.

## Authoring and deployment

Add a stable ID to the curriculum map before writing a lesson. Store Vietnamese teaching content in `src/content/lessons.vi.json` and English teaching content in `src/content/lessons.en.json`. Give every answer an explanation. In the English file, use each question’s stable ID, keep its option order, and provide an English definition for every term. Interface labels live in `src/content/ui.vi.json` and `src/content/ui.en.json`; edit the same key in each locale. Run `npm run content:check -- --write-sources` to validate content and refresh the lesson source appendix. Update coverage after reviewing both languages.

- [Implementation plan](IMPLEMENTATION_PLAN.md)
- [Progress and next task](PROGRESS.md)
- [Curriculum map](CURRICULUM_MAP.md)
- [Architecture](docs/ARCHITECTURE.md)
- [GitHub Pages deployment](DEPLOYMENT.md)
- [Test results](TEST_REPORT.md)
