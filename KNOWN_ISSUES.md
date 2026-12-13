# Known issues and remaining work

- All 160 planned lessons are authored across Levels 0–14. Targets for interview questions and flashcards remain open, along with independent editorial review.
- Placement and adaptive review use a small bank. Lesson retries revisit missed questions. Levels 0–14 and the comprehensive final exam each have two independent forms, with results stored as a best score after eligible mastery. Full attempt history and persistent placement history remain to be built.
- The native diagram lab handles flowcharts and BPMN with pools, lanes, sequence flows and task-to-task messages. Native editors support use case, activity, sequence and state diagrams. The sequence editor supports ordered message examples and replies; combined fragments require a written or separate scenario view. Broader BPMN conformance and endpoint types, and dedicated class and DFD editors remain open. The offline SQL Lab has one read-only SQLite dataset and three guided result-checking exercises. bpmn-js was unavailable because npm registry DNS resolution failed. The virtual company currently contains fifty scripted workplace scenarios and ten standalone projects with assignments. The interview starts at the first branch when the page reloads.
- The implementation uses native IndexedDB with a version 3 schema and migrations from versions 1 and 2, a React context, a custom service worker build script, and Node unit checks. Dexie, Vite PWA plugin, Vitest/RTL, Lucide, and Recharts are pending. A lockfile is now available from the successful dependency installation.
- Local Chromium runs through Playwright. Installed PWA behavior, Safari and Firefox, and accessibility with assistive technology remain to be checked. The production bundle still emits a size warning.
- The full platform Pages release needs the deployment and live-browser checks recorded in TEST_REPORT.md.

- 123 tool exercises are available with an in-app alternative. Using the external services may require internet access, an account and editing permission. The app does not sync external work.

- The ERD editor covers primary-key references, including composite keys and mandatory child-side references. Its checks validate the model and cinema exercise. Active-ticket uniqueness still needs a separate business rule and implementation test.
