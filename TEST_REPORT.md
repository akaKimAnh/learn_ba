# Test report

| Check | Result |
| --- | --- |
| `npm run content:check` | Passed. 11 lessons, 11 English translations, 62 objective questions, 32 practical exercises, two Level 0 exam forms and zero structural violations. |
| `npm run lint` | Passed after the final code and Playwright specs were added. |
| `npm run format:check` | Passed. All checked files use Prettier format. |
| `npm run typecheck` | Passed with strict TypeScript for the application. |
| `npm run test` | 9 checks passed. Covers content integrity, scoring, recommendations, spaced review, XP, nested backup validation and migration, mock API, flowchart validation, and simulation branching. |
| `npm run build` | Passed. Vite produced `dist/` with a manifest, both install icons, JS/CSS assets, and the generated service worker. |
| `npm run test:artifact` | Passed. Tested asset URL resolution under `/ba-with-love/` and a navigation from the generated worker using simulated Cache Storage with network access disabled. |
| `npm run test:e2e` | Blocked. The command returned `sh: playwright: command not found`. Five browser specs exist. |
| Browser visual inspection, live offline installation, IndexedDB in a browser, and real responsive checks | Unverified. Attempted local HTTP startup returned `PermissionError: [Errno 1] Operation not permitted`. Chrome headless exited 134. |
| GitHub Pages | Unverified. GitHub CLI reported an invalid token. Public-publication confirmation is required. |

The machine provided Node 16.13.2. Its initial `node --test` command was unavailable, so the checked-in runner executes domain assertions directly. A subset of dependencies was recovered from locally cached npm tarballs after npm offline install reported `ENOTCACHED` and registry DNS resolution failed. CI and ordinary installation use Node 22. There is no lockfile yet.

## Mint theme update

Lint, formatting, all nine domain checks, the final build with strict type checking, and the artifact check passed. The checked text and action color pairs have minimum contrast of 4.98:1 in light mint and 4.84:1 in dark mint after darkening the dark hero background. The browser rendering remains unverified in this environment.

## Source links, guide and curriculum continuation

Content validation passed with 23 Vietnamese lessons and English translations, 111 objective questions, 56 practical exercises, 24 registry entries and no structural violations. Lint, Prettier, strict typecheck, nine domain checks and the production artifact check passed. The production build succeeded. Vite warned that the current synchronous JavaScript bundle exceeds 500 kB before compression. The two new browser specs for the guide and source links could not run because the Playwright command is unavailable.

## Direct lesson sources and curriculum expansion

Content validation passed with 39 Vietnamese lessons, 39 English translations, 183 objective questions, 88 exercises, eight level-exam forms and 36 source entries. All nine domain checks, lint, formatting, strict typecheck, the production build and the artifact check passed. The production bundle is 777.70 kB minified and Vite warns about its size. Source visibility in the lesson, section changes, locked lesson view and language switch have browser specs. Playwright remains unavailable locally.

## Elicitation, requirements and tool practice

| Check | Result |
| --- | --- |
| `npm run content:check` | Passed for 50 bilingual lessons, 230 objective questions, 110 core practical exercises, 8 tool exercises, 10 level-exam forms, and 54 sources with zero structural violations. |
| `npm run lint`, `npm run format:check`, `npm run typecheck` | Passed on the final source. |
| `npm run test` | All 9 domain checks passed. |
| `npm run build` | Passed. Vite reports 922.72 kB minified JavaScript and warns about the chunk size. |
| `npm run test:artifact` | Passed for mounted assets and simulated offline service-worker navigation. |
| `npm run test:e2e` | Blocked with `sh: playwright: command not found`. Added browser assertions for bilingual tool steps, official Figma links and the Jira practice alternative. |
| Source appendix | Verified that all 50 current lesson titles have exactly one source row. |
| Existing standalone preview | Repacked the final JS and CSS into the existing temporary HTML and checked that it includes the new lesson and tool practice. Browser rendering of the preview remains unverified. |
| Localhost probe | No server was reachable at `127.0.0.1:5173` from this session. |

## Level 5 requirements module

| Check | Result |
| --- | --- |
| `npm run content:check -- --write-sources` | Passed. 58 bilingual lessons, 282 objective questions, 126 core exercises, 10 tool exercises, 6 exams in 12 forms, 59 sources and zero structural violations. Earlier incremental content checks also passed as each of the eight lessons was saved. |
| Curriculum and source appendix | Verified that the allocation sums to 160, all ten Level 5 IDs were planned and all 58 authored lessons have exactly one source row. |
| `npm run lint`, `npm run format:check`, `npm run typecheck` | Passed on the final source. |
| `npm run test` | All 9 domain checks passed. |
| `npm run build`, `npm run test:artifact` | Passed. Mounted-path assets and simulated offline navigation from the generated worker work. Vite warns about the 1,040.01 kB minified JS bundle. |
| `npm run test:e2e` | Blocked with `sh: playwright: command not found`. Browser visuals, IndexedDB behavior and live installation remain unverified in this session. |
| Existing standalone preview | Repacked the final build and checked for the last Level 5 lesson and second exam form. Browser rendering remains unverified. |

## Process modeling and single-process BPMN practice

| Check | Result |
| --- | --- |
| Incremental curriculum checks and `npm run content:check -- --write-sources` | Passed. 65 bilingual lessons, 317 objective questions, 140 core exercises plus 12 tool exercises, 12 exam forms, and 61 registered sources. The source appendix has one row for every lesson. |
| `npm run lint`, `npm run format:check`, `npm run typecheck` | Passed on the final source. |
| `npm run test` | All 10 domain checks passed. The new BPMN check covers gateway branches, intermediate timer placement, round-trip parsing, profile isolation and SVG escaping. |
| `npm run build`, `npm run test:artifact` | Passed. The artifact test checks mounted assets and simulated offline service-worker navigation. Vite warns about the 1,129.31 kB minified JavaScript asset. |
| `npm run test:e2e` | Blocked with `sh: playwright: command not found`. Added a browser test for separate drafts, reload and SVG download. |
| Package availability | npm cache had no entries for bpmn-js, Mermaid, sql.js or Playwright. Registry probes for bpmn-js and Playwright both returned `getaddrinfo ENOTFOUND registry.npmjs.org`. |
| Existing standalone preview | Repacked the final build and found process-07 and the BPMN lab in the assembly. Browser rendering remains unverified. |

## BPMN collaboration and Level 6 completion

| Check | Result |
| --- | --- |
| Incremental curriculum checks and `npm run content:check -- --write-sources` | Passed. 69 bilingual lessons, 353 questions, 148 core exercises, 13 tool exercises, 7 level exams in 14 forms and 61 sources with zero structural violations. |
| Source appendix and allocation | Verified 69 unique source rows, 11 Level 6 lessons and an allocation of 160 lessons. |
| `npm run lint`, `npm run format:check`, `npm run typecheck` | Passed on the final source. |
| `npm run test` | All 11 domain checks passed. BPMN coverage includes legacy drafts, pool and lane persistence, cross-pool sequence errors, same-pool message errors and SVG message markers. |
| `npm run build`, `npm run test:artifact` | Passed. Verified mounted-path assets and simulated offline navigation from the production worker. Vite warns about the 1,201.51 kB minified JavaScript asset. |
| `npm run test:e2e` | Blocked with `sh: playwright: command not found`. Added a browser test for the collaboration sample, a boundary warning and reload persistence. |
| Existing standalone preview | Repacked the final build and checked for process-11, both Level 6 forms and the collaboration sample. Browser rendering remains unverified. |

## System modeling, use-case lab and localization split

| Check | Result |
| --- | --- |
| Incremental curriculum checks and `npm run content:check -- --write-sources` | Passed. 74 bilingual lessons, 378 questions, 158 core exercises, 16 tool exercises, 11 templates, 14 exam forms and 68 sources. Checks cover matching UI keys, terminology, and English question IDs. |
| Source appendix and catalogs | Verified every authored lesson has exactly one source row, both UI catalogs have matching keys, and every English question is mapped to its original ID. Verified 223 localized terminology entries. |
| `npm run lint`, `npm run format:check`, `npm run typecheck` | Passed on final source. An earlier typecheck rejected the diagram point map’s inferred literal type; an explicit coordinate type resolved it. |
| `npm run test` | All 13 domain checks passed. Added localization checks for reordered questions, English definitions, and missing translations; and use-case checks for draft round trips, invalid endpoints, include cycles and SVG escaping. |
| `npm run build`, `npm run test:artifact` | Passed. Vite reports 1,329.88 kB minified JavaScript and warns about the chunk size. The artifact test verified mounted paths and simulated offline navigation. |
| `npm run test:e2e` | Blocked with `sh: playwright: command not found`. Added a language-switch and reload browser test. |
| Existing standalone preview | Repacked the production build and checked for system-05, the use-case lab and English terminology. Browser rendering remains unverified. |

## UML behavior editors and data modeling lessons

| Check | Result |
| --- | --- |
| Incremental authoring checks and `npm run content:check -- --write-sources` | Passed. 79 bilingual lessons, 403 questions, 168 core exercises, 19 tool exercises and 78 sources. Verified every lesson's source row and English term mapping, and all ten stable Level 7 lesson IDs. |
| `npm run lint`, `npm run format:check`, `npm run typecheck` | Passed on final source. |
| `npm run test` | All 15 domain checks passed. New checks cover activity merges, state initialization, notation-specific drafts, message ordering, reply direction and the premature issuance exercise. |
| SVG samples | Generated activity, state machine and sequence SVG and parsed each as XML. |
| `npm run build`, `npm run test:artifact` | Passed. Simulated offline navigation and mounted-path assets are covered. Vite warned about the 1,413.92 kB minified JS asset. |
| `npm run test:e2e` | Blocked with `sh: playwright: command not found`. A sequence correction and reload browser spec was added. |
| Existing standalone preview | Repacked the production assets and verified the draft contains system-10 and all three new editor routes. Browser rendering remains unverified. |

## Level 7 completion, ERD lab and first BRD lesson

| Check | Result |
| --- | --- |
| Incremental authoring checks and `npm run content:check -- --write-sources` | Passed on the final curriculum. 82 bilingual lessons, 434 objective questions, 174 core exercises, 21 tool exercises, 8 level exams in 16 forms and 82 sources with zero structural violations. Verified all 82 source rows and stable question IDs. The initial BRD authoring command found a quotation mismatch in the draft; it was corrected before the lesson was written and checked. |
| `npm run lint`, `npm run format:check`, `npm run typecheck` | Passed on final source. |
| `npm run test` | All 16 domain checks passed. New coverage includes the composite ticket reference, required and optional cardinality, screening-seat parent references and SVG escaping. |
| ERD export | Generated a sample SVG and parsed it as XML; confirmed PK/FK marks and cardinality labels. |
| `npm run build`, `npm run test:artifact` | Passed. The artifact check verifies mounted assets and simulated offline navigation. Vite warns about the 1,485.01 kB minified JavaScript asset. |
| `npm run test:e2e` | Blocked with `sh: playwright: command not found`. Added a browser spec for fixing the two-column foreign key and restoring the draft after reload. |
| Existing standalone preview | Repacked the production build and checked for the Level 7 material, both exam forms, ERD Lab and BRD lesson. Browser rendering remains unverified. |

## Level 8 checkpoint after SRS, FRD, PRD and decision tables

| Check | Result |
| --- | --- |
| Preliminary `npm run content:check` | Passed on 84 bilingual lessons and no violations. The doc-04 scratch authoring script initially failed to parse an English apostrophe and wrote nothing. Corrected the draft and reran successfully. |
| `npm run content:check -- --write-sources` | Passed for 85 bilingual lessons, 449 questions, 180 core exercises, 21 optional tool exercises and 85 sources. The source appendix was regenerated. |
| Git metadata | `git status --short` returned `fatal: not a git repository (or any of the parent directories): .git`. |
| Other checks | Lint, format, typecheck, unit tests, build, artifact and browser checks have no new results for this checkpoint. |

## Level 8 stories, acceptance criteria, traceability and data dictionary

| Check | Result |
| --- | --- |
| Dependency installation | The existing Node 16 emitted engine warnings during `npm install` but produced a lockfile. Installed Node 22.24.0 for the actual checks. A clean `npm ci --no-audit --no-fund` in a temporary directory succeeded with 220 packages. The GitHub Actions YAML parses and its build job now uses the lockfile and checks formatting before deployment. |
| Chromium setup | `npx playwright install chromium` succeeded. The first download mirror timed out, then the fallback completed on macOS. |
| Incremental content checks and `npm run content:check -- --write-sources` | Passed on final content with 89 bilingual lessons, 469 questions, 188 core exercises, 28 optional tool exercises, 14 templates and 90 sources. The checker validates template IDs and lesson links to templates. An initial scratch authoring run rejected an unpaired translation and wrote no content. The corrected lesson passed. |
| `npm run lint`, `npm run format:check`, `npm run typecheck` | Passed on final source. An earlier format check identified the two JSON catalogs; formatted both and reran. |
| `npm run test` | All 16 checks passed. |
| `npm run build` and `npm run test:artifact` | Passed. The production JavaScript is 1,592.88 kB minified, 535.51 kB gzip, with Vite's chunk size warning. The artifact check exercised mounted assets and offline navigation with a simulated cache and network. |
| `npm run test:e2e` | All 14 passed on the final production build in Chromium. Includes reload and language switching, Level 8 template navigation and table rendering, draft persistence offline, older backup restoration and responsive roadmap. |
| Browser smoke and visual review | Verified the USGS lesson source and the data dictionary template link in the local app, including English after language switching. Reviewed desktop roadmap and document lab screenshots and a mobile classroom and decision table at 390 px. The tested pages matched their viewport on the horizontal axis. |
| Local server and Git metadata | Starting another server on 5173 returned a port conflict. Confirmed the existing listener serves this workspace, including the new content. `git status` and `git rev-parse` confirmed there is no Git checkout. No public deployment was attempted. |

## Level 8 completion and Level 9 opening

| Check | Result |
| --- | --- |
| Learner storage extraction | Formatting, lint, typecheck, 16 domain checks, build, offline artifact and all 14 existing Chromium tests passed after extracting the IndexedDB adapter. The schema stayed at version 2. |
| Incremental curriculum checks and `npm run content:check -- --write-sources` | Final check passed with 93 bilingual lessons, 503 questions, 196 core exercises, 32 tool exercises, 9 level exams in 18 forms and 92 source entries. |
| `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test` | Passed on the final application and curriculum. All 16 domain checks passed. |
| `npm run build` and `npm run test:artifact` | Passed. Main JavaScript is 1,666.21 kB minified and 560.15 kB gzip. Vite still reports the chunk size warning. |
| `npm run test:e2e` | First run passed 14 tests and failed the new exam test because the test expected rounded 43% instead of the assessment engine's floored 42% for 3/7. Fixed the assertion. Final production run passed all 15 tests, including feedback and Form A to Form B retry. |
| Additional Chromium smoke | Confirmed same-origin name changes propagate between tabs after the storage refactor. Opened the mock API lab from the new Level 9 lesson and verified GET /menu returned 200 and GET /menus returned 404. |
| Rabbit asset | Inspected the existing 192 px favicon and confirmed it contains the rabbit illustration. The map redesign is scheduled after the 160 lessons. |

## Level 9 API, data and SQL lessons

| Check | Result |
| --- | --- |
| Incremental `npm run content:check` and `npm run content:check -- --write-sources` | Passed from the 93-lesson starting checkpoint through 103 bilingual lessons. Final inventory has 553 objective questions, 216 core exercises, 42 tool exercises, 309 cards and 102 source entries with zero structural violations. |
| `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test` | Passed on the final source. All 16 domain checks passed. |
| `npm run build` and `npm run test:artifact` | Passed. Production includes the 60.71 kB SQL worker and 688.28 kB SQLite WASM. The main JavaScript is 1,815.58 kB minified and 609.81 kB gzip. The main chunk warning remains. |
| `npm run test:e2e` | Passed on final production build. All 17 Chromium tests ran. The API test downloaded the OpenAPI sample and checked 201 for quantity 10 and 422 for 11. The SQL test exercised all three tasks offline, including wrong sort order, a missing LEFT JOIN row, rejected writes and reset. |
| Local dev smoke and visual check | An initial SQL screenshot run timed out waiting for the success message. Rechecked the dev request path and ran the query successfully. Retried at 390 px and 1280 px with no horizontal page overflow, and visually reviewed the mobile result. |
| Dependency and source checks | Installed pinned sql.js 1.17.0 and @types/sql.js 1.16.1 using Node 22. Confirmed official SQL SELECT at the canonical sqlite.org address after the first search URL failed. Reviewed the API contract, Swagger UI and Postman directions against their published sources. |

## Level 9 completion and Level 10 research opening

| Check | Result |
| --- | --- |
| Incremental `npm run content:check` and final `npm run content:check -- --write-sources` | Passed from 103 through 110 bilingual lessons. Inventory shows 604 questions, 230 core and 49 tool exercises, 15 templates, 10 level exams in 20 forms and 111 source entries. The source appendix contains 110 lesson rows. |
| `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test` | Passed. All 16 domain checks executed successfully. |
| `npm run build` and `npm run test:artifact` | Passed. Main JavaScript is 1,922.65 kB minified and 645.82 kB gzip. The existing Vite size warning remains. |
| `npm run test:e2e` | All 17 Chromium tests passed on successive builds, including offline SQL and draft restoration. |
| Targeted browser smoke | Opened Level 9 exam Form A, submitted selections, verified scoring and switched to different Form B. Opened both Level 10 lesson practice links, verified the selected BRD or research plan template and switched locales. |
| Responsive visual check | Research template fit 390 px and 1280 px without horizontal overflow. Reviewed the 390 px rendering. |

## Level 10 personas and customer journeys

| Check | Result |
| --- | --- |
| `npm run content:check -- --write-sources` | Passed for 112 bilingual lessons, 614 questions, 234 core and 51 tool exercises, 16 templates and 114 registered sources. Source appendix contains 112 lesson rows. |
| `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test` | Passed. All 16 domain checks ran. |
| `npm run build`, `npm run test:artifact`, `npm run test:e2e` | Passed. Main JavaScript is 1,951.81 kB minified and 655.30 kB gzip with the existing size warning. All 17 Chromium checks passed. |
| Targeted browser smoke | Verified the journey lesson’s GOV.UK link, direct template selection, bilingual table and page width at 390 px. |

## Level 10 authoring checkpoint

- Incremental `npm run content:check` passed after each lesson from 113 through 118.
- `npm run content:check -- --write-sources` passed after adding the Level 10 exam forms. Final counts at pause were 118 bilingual lessons, 656 objective questions, 246 core and 51 tool exercises, 11 level exams in 22 forms, and 120 source entries.
- Prettier ran successfully on the Level 10 exam integration files. Formatting the two lesson catalogs and running lint, typecheck, domain, build, offline artifact and browser checks on this increment remain pending.

## Level 10 lab links and Level 11 opening

| Check | Result |
| --- | --- |
| Incremental content checks and final `npm run content:check -- --write-sources` | Passed on the final 120 bilingual lessons, 666 questions, 250 core and 59 tool exercises, 17 templates, and 11 level exams in 22 forms. Source appendix contains 120 lesson rows. |
| Curriculum ID audit | The ten planned Level 11 IDs are distinct. The first two lesson IDs and corresponding English questions match the plan and their Vietnamese versions. |
| `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm test` | Passed. All 16 domain checks ran. |
| `npm run build`, `npm run test:artifact` | Passed. Main JavaScript is 2,067.68 kB minified and 694.30 kB gzip with the existing size warning. |
| `npm run test:e2e` | All 18 Chromium tests passed. New coverage verifies the Figma source and offline alternative route, two Level 10 exam forms and recorded scoring behavior. |
| Additional Chromium smoke | Opened the Level 11 test-case practice link, verified the selected template and fictional example in both languages, and verified no page overflow at 390 px. |
| Runtime setup and workspace | Node 22.24.0 installed into a temporary runtime for checks. Git metadata remains absent in this workspace. |

## Level 11 paths, boundary checks, decision rules and defect evidence

| Check | Result |
| --- | --- |
| Incremental content checks for `test-03` to `test-05` | Passed at 121, 122 and 123 bilingual lessons. The complete 123-lesson increment also passed lint, format, typecheck, 16 domain checks, build, artifact verification and all 18 existing Chromium scenarios. |
| Incremental content check for `test-06` | Initially failed because both lectures were encoded as a single string. Reworked them into four teaching paragraphs. `npm run content:check -- --write-sources` then passed for 124 lessons, 686 objective questions, 258 core and 63 tool exercises, 18 templates, 122 sources and zero violations. Verified the generated appendix includes `test-03` through `test-06`. |
| Curriculum and answer-key review | Confirmed the four stable IDs, prerequisite chain from `test-02`, four lecture sections per language and 20 correct-answer entries. Cross-checked test technique and defect-report material against ISTQB CTFL sections 1.4.4, 4.2 and 5.5. |
| Formatting | Prettier ran successfully. An interim `format:check` detected a concurrent edit to the browser test; formatting and the final check were rerun sequentially and passed. |
| Local view and responsive check | The Vite server returned HTTP 200. Chromium displayed the new lesson's source links and opened its defect report template at 390 px. Reviewed both screenshots and checked both pages for horizontal overflow. |
| Final lint, typecheck and domain tests | Passed. All 16 domain checks executed. |
| Final build and artifact check | Passed. Precached navigation and GitHub Pages asset paths passed artifact verification. Main JavaScript is 2,125.90 kB minified and 713.51 kB gzip. Vite still warns about chunk size. |
| Final Chromium suite | All 20 tests passed in 29.7 seconds, including previously cached offline classroom and SQLite tests. The two new checks followed the lesson links, verified quantities 0, 1, 10 and 11 and both saved orders, and confirmed the English editable defect template. |

## Level 11 completion and exams

| Check | Result |
| --- | --- |
| Incremental `npm run content:check` | Passed after each new bilingual lesson from 125 through 128. |
| Source and content audit | Verified the four new bilingual lesson IDs, their prerequisite chain, four lecture sections and five questions per lesson. Verified that the 16 distinct exam items reference all ten Level 11 lessons across both forms. Consulted ISTQB, Atlassian, Microsoft Learn and the GOV.UK Service Manual. Source appendix includes all four lesson rows. |
| Exam authoring helper | The first local scratch invocation stopped before writing because the installed Python did not support the optional `strict` argument to `zip`. It succeeded after removing that argument and keeping the explicit form-size check. |
| Final content totals | `npm run content:check -- --write-sources` passed with 128 lessons, 722 objective questions, 266 core and 67 tool exercises, 20 templates, 126 sources and 12 exams in 24 forms. |
| Browser flow and full suite | All 21 Chromium checks passed in 38.5 seconds. Level 11 opened the linked release template, scored eight correct answers at 100%, and displayed distinct Form B questions. Existing offline classroom and SQL cases passed. |
| Browser visual and responsive review | Followed the new UAT and post-release exercise links at 390 px and 1280 px. Verified the correct templates were selected, checked for horizontal overflow and visually reviewed the post-release report at both widths. |
| Initial full verification of the 128-lesson checkpoint | Prettier, lint, format check, typecheck, all 16 domain checks, production build and offline artifact check passed. Build retains a large-chunk warning. |
| Jira alternative and local server | Local Vite returned HTTP 200. Chromium verified the official Atlassian citation in `test-07` and followed the lesson's offline link to the selected defect report template. The external workspace exercise remains unverified. |
| Rerun after final editorial adjustments | Prettier, content validation, lint, format check, typecheck, all 16 domain checks, build and offline artifact verification passed. Final main JavaScript is 2,217.90 kB minified and 745.56 kB gzip. |
| Level 11 browser tests on the final build | `npm run test:e2e -- --grep 'Level 11'` passed all three selected Chromium tests in 8.1 seconds after the final editorial adjustments. |

## Level 12 kickoff, discovery and Mộc Miên interview

| Check | Result |
| --- | --- |
| Incremental content validation | Passed at 129, 130 and 131 lessons. The final `npm run content:check -- --write-sources` passed with 131 bilingual lessons, 737 objective questions, 272 core and 70 tool exercises, two scripted interviews, one standalone case, 21 templates and 128 sources. |
| Curriculum and source audit | Verified `project-01` through `project-03`, the prerequisite chain from `test-10`, four lectures per language and five questions per lesson. The appendix has a row for each new lesson. Reviewed IIBA current-state and elicitation resources, the Atlassian charter guide and Confluence kickoff guidance. |
| Strict type check | The initial run identified the missing scenario-route type and possibly empty scenario catalog. Added scenario route validation and a non-empty catalog type. The final strict check passed. |
| Browser visual and practice links | Chromium opened the charter, flowchart and Mộc Miên scenario from their lessons. Confirmed the scenario fit at 390 px and inspected the screenshot. The Confluence external workspace was not used. |
| Final lint, format and domain checks | Passed. All 16 domain checks ran. The existing simulation graph check now covers both scenario catalogs, reachable nodes, terminal choices and both language versions. |
| Production build and artifact | Passed. Main JavaScript is 2,279.84 kB minified and 767.38 kB gzip. Vite retains the large-chunk warning. |
| Offline Mộc Miên flow | A separate Chromium context waited for the production service worker to control the page, disabled networking, reloaded the Mộc Miên route and advanced from the shop owner to Hà successfully. |
| Final full Chromium suite | All 22 tests passed in 55.1 seconds. The new test followed the lesson link, reached a premature-confirmation consequence, restarted, switched to English during the interview, explored handoff and technician decisions, verified the return link, and switched back to the existing Trà Mây interview. |

## Level 12 booking rules, design, handoff and change assessment

| Check | Result |
| --- | --- |
| Incremental content validation | Passed at 132, 133, 134 and 135 bilingual lessons. Final `npm run content:check -- --write-sources` reported zero violations with 135 lessons, 757 questions, 280 core plus 74 tool exercises, 22 templates and 130 registered sources. |
| Curriculum and source audit | Confirmed `project-04` through `project-07`, the prerequisite chain, four lecture paragraphs and five aligned questions per language per lesson. The regenerated appendix includes each new lesson with its sources. Reviewed the IIBA modeling and change assessment pages and official Figma and Jira guidance. |
| Formatting, lint, strict typecheck and domains | Passed. All 16 domain checks executed. |
| Local browser and visual check | Followed the three document links and Figma alternative from the new lessons at 390 px. Verified intended templates, Figma guide link and diagram heading, checked document widths, and reviewed the clarification template screenshot. No external Figma or Jira workspace was used. |
| Production build and static artifact | Passed. Main JavaScript is 2,349.79 kB minified and 790.42 kB gzip. Vite still warns about chunk size. |
| Offline clarification flow | Chromium waited for the production worker, disabled networking, reloaded the lesson, selected the linked template, inserted headings, saved a new draft and restored it after another offline reload. |
| Full Chromium suite | All 23 checks passed in 44.0 seconds. The new handoff check verified the original Jira source link, the English clarification template, and typed draft persistence after reload. |

## Level 12 completion, project library and exam

| Check | Result |
| --- | --- |
| Incremental and final content validation | Passed at 136, 137 and 138 lessons. Final `npm run content:check -- --write-sources` passed with 138 bilingual lessons, 788 questions, 291 core and 77 tool exercises, two standalone cases, 13 exams in 26 forms, and 130 sources. Added duplicate project and draft-key validation. |
| Curriculum and source review | Checked stable lesson IDs and links for UAT, rollout and evaluation. Reviewed ISTQB acceptance, Microsoft Learn rollout and GOV.UK measurement guidance. The standalone case includes seven brief sections and five assignment rubrics. Added ten planned Level 13 IDs. |
| Lint, format, strict typecheck and domain | Passed. All 16 domain checks executed. Separately verified final Playwright file formatting after extending the export assertion. |
| Production build and offline artifact | Passed. Main JavaScript is 2,419.85 kB minified and 815.43 kB gzip. The existing Vite chunk-size warning remains. |
| Local mobile route and visual review | At 390 px the standalone case fit without horizontal overflow. Reviewed the screenshot and verified the scripted interview link, UAT template, release record and closeout template. |
| Chromium with network disabled | The production service worker allowed reloading the Mộc Miên case, editing an assignment and retrieving that draft after another offline reload. |
| Full Chromium suite | All 25 tests passed in 42.3 seconds. The new cases verified separate drafts after switching projects, local reload, the export contents and filename, a 100% score on exam Form A and a distinct Form B. |

## Level 13 strategy, negotiation, facilitated decisions and risk

| Check | Result |
| --- | --- |
| Incremental and final content validation | Passed at 139, 140, 141 and 142 lessons. The final `npm run content:check -- --write-sources` passed with 142 bilingual lessons, 808 questions, 299 core and 81 tool exercises, 26 templates, 134 sources and zero violations. |
| Authoring and editorial review | A scratch command for `advanced-03` stopped at a Python delimiter error before saving. Fixed it and validated the lesson. Reviewed four stable IDs, prerequisite order, bilingual paragraphs and question alignment. Recalculated all six weighted results. Checked IIBA current/future state, Harvard Law School negotiation and HM Treasury risk guidance. |
| Lint, format, strict typecheck and domains | Passed. All 16 domain checks executed. |
| Build and offline artifact | Passed. Main JavaScript is 2,490.34 kB minified and 839.17 kB gzip. The existing Vite chunk-size warning remains. |
| Local mobile visual review | At 390 px each new lesson opened its intended editable template without horizontal overflow. Visually reviewed the risk register with the fictional MS-R01 example. The external FigJam workspace was not used. |
| Final Chromium suite | All 26 tests passed in 35.5 seconds. The new risk check verified the original HM Treasury link, took the preview offline, reopened the lesson and risk register, and restored a locally saved draft after another offline reload. |

## Level 13 investment, change impact, data authority and evaluation

| Check | Result |
| --- | --- |
| Incremental and final content validation | Passed at 143, 144, 145 and 146 lessons. The final `npm run content:check -- --write-sources` passed with 146 bilingual lessons, 828 objective questions, 307 core and 85 tool exercises, 29 templates, 137 sources and zero violations. |
| Curriculum, sources and arithmetic | Confirmed four stable IDs, the prerequisite chain, aligned lectures and question options, and four generated source rows. Recomputed the three payback and twelve-month net examples and the 17.5 percentage-point difference. Reviewed the Green Book, IIBA traceability and GOV.UK data ownership guidance. |
| Lint, formatting, strict type and domain checks | Passed. All 16 domain checks ran. |
| Production build and offline artifact | Passed. Main JavaScript is 2,556.15 kB minified and 861.44 kB gzip. The existing Vite size warning remains. |
| Mobile visual and route review | All four new lesson links selected the intended templates at 390 px with no page overflow. Visually inspected the investment example table. The external Jira workspace was not used. |
| Full Chromium suite | All 27 tests passed in 38.2 seconds. New coverage follows the Green Book source and investment template links, verifies the downside row, switches to Vietnamese and confirms the selected template still displays the correct values. The existing offline classroom, SQL, project and risk-register cases also passed. |

## Level 13 completion, bilingual difficulty and exams

| Check | Result |
| --- | --- |
| Incremental and final content validation | Passed at 147 and 148 lessons. Final source generation passed with 148 bilingual lessons, 854 objective questions, 311 core and 87 tool exercises, 30 templates, 139 cited sources and 14 exams in 28 forms. |
| Curriculum and editorial audit | Verified the two new IDs, prerequisite chain, four lecture paragraphs and five questions per language per lesson. Verified all 148 lesson difficulty values, 16 unique Level 13 exam IDs and coverage of all ten Level 13 lessons. Reviewed IIBA verification, change strategy and mentorship guidance. |
| Lint, format, strict typecheck and domain | Passed. All 16 domain checks ran. An initial patch for the difficulty UI was rejected before editing because of a mismatched translation anchor; the corrected patch compiled and formatted successfully. |
| Production build and offline artifact | Passed. Main JavaScript is 2,601.03 kB minified and 876.88 kB gzip. The existing Vite size warning remains. |
| Mobile testing and visual inspection | The first local smoke used an invalid Requirements lesson slug and timed out. The corrected run verified all four difficulty labels and the readiness template at 390 px with no page overflow. Reviewed the transition template screenshot. |
| Full Chromium suite | All 28 tests passed in 39.2 seconds. The new test confirmed the difficulty label in both languages, opened the readiness template, scored an eight-item Level 13 assessment at 100%, and switched to a distinct Form B. Existing offline tests also passed. |

## Career foundations, CV, portfolio and STAR

| Check | Result |
| --- | --- |
| Incremental and final content validation | Passed at 149, 150, 151 and 152 lessons. Final validation and source generation reported 152 bilingual lessons, 874 objective questions, 319 core plus 91 tool exercises, 33 templates, 147 sources and zero violations. |
| Curriculum and references | Verified `career-01` through `career-04`, prerequisites, four paragraphs and five aligned questions per lesson with model answers and criteria. Reviewed sources from IIBA, SFIA, Harvard career services, University of Virginia and the National Careers Service. |
| Lint, format, strict typecheck and domains | Passed. All 16 domain checks ran. |
| Build and offline artifact | Passed. Main JavaScript is 2,665.71 kB minified and 899.37 kB gzip. Vite continues to warn about chunk size. |
| Mobile visual and navigation check | Followed all four practice links, confirmed selected CV, competency and portfolio templates, and opened the STAR question. All four fit at 390 px without horizontal page overflow. Reviewed the STAR rendering. |
| Full Chromium suite | All 29 tests passed in 39.1 seconds. The new STAR case verified the English topic, hid the model until a learner draft was entered, restored the draft after reload and revealed its model answer. |
| Offline manual check | The Vietnamese STAR deep link opened under service worker control. With networking disabled, a locally edited answer survived a reload and the model answer opened. |

## Technical and case interviews, English email and mock practice

| Check | Result |
| --- | --- |
| Incremental and final content validation | Passed at 154 and 156 lessons. The source appendix was regenerated. The final check counted 156 Vietnamese lessons, 156 English versions, 894 objective questions, 327 core exercises, 95 tool exercises, 468 cards, 156 interview questions, 150 sources and zero violations. |
| Curriculum and references | Confirmed the `career-05` to `career-08` prerequisite chain, five questions and a substantive lecture in each language. Reviewed HTTP 201 and 409 on MDN, the Harvard career interview guide and British Council email organization. |
| Lint, formatting, strict typecheck and unit checks | All passed, including 16 domain checks. |
| Build and offline artifact | Passed. Main JavaScript is 2,726.30 kB minified and 920.17 kB gzip. The Vite chunk-size warning remains. |
| Chromium suite | All 30 tests passed in 45.4 seconds. The new test checked the official source URL in both languages and opened the editable clarification log from the classroom. |
| Mobile and offline smoke | The first manual run timed out because it used a repository subpath for a local root-mounted build. The corrected production preview verified four practice links without page overflow at 390 px. Visually reviewed the email lesson with tool instructions and sources. It and the Sa Mộc interview prompt reloaded offline after the service worker took control. |

## Đèn Giấy capstone discovery and modeling

| Check | Result |
| --- | --- |
| Initial validation run | Failed with `ERR_UNSUPPORTED_RESOLVE_REQUEST` because the standalone data-URL content loader could not resolve the new local capstone import. Updated the loader to evaluate trusted local content modules with TypeScript and reused it in interview graph tests. |
| Content checks and sources | Passed at 157 and 158 lessons. Final coverage reported 158 bilingual lessons, 904 objective questions, 335 core and 98 guided tool exercises, three cases including one capstone, three scripted scenarios, 151 sources and zero violations. Two syntax errors in the temporary modeling authoring script were corrected before writing the lesson catalogs. The source appendix was regenerated. |
| Bilingual editorial and visual checks | Confirmed the discovery and modeling lesson references against IIBA pages, reviewed the expanded Vietnamese evidence on a 390 px viewport, and checked the direct modeling assignment at 390 and 1280 px. The deep link opens the correct draft, and the learner can collapse it. |
| Intermediate builds and Chromium reruns | The 157-lesson checkpoint passed two full suites of 31 tests. The 158-lesson version before the assignment deep link passed all 32 tests in 49.6 seconds. |
| Final lint, formatting, strict typecheck, unit and artifact checks | Passed all commands and all 16 domain checks. The final main JavaScript was 2,775.41 kB minified and 937.95 kB gzip. Vite continues to warn about chunk size. |
| Final Chromium suite | All 32 tests passed in 53.2 seconds. The capstone tests follow branching dialogue and return to the brief, check references in both lesson versions, open BPMN and the specified project assignment, and restore and export a draft offline. |

## 160 lessons, comprehensive exam and mint journey

| Check | Result |
| --- | --- |
| Curriculum IDs and source appendix | The first plan audit script read 149 rows because Level 0 has a two-column table. The corrected audit matched all 160 IDs and levels to both catalogs, with no extras. Lectures for `career-11` and `career-12` had at least 314 words each in both versions. Final content validation counted 960 objective questions, 339 core and 102 tool exercises, 30 level forms and two comprehensive forms across all 15 levels, with zero violations. |
| Intermediate Chromium suites | All 33 tests passed at the 160-lesson and Level 14 exam checkpoint. All 34 tests passed after adding the comprehensive exam. The first roadmap suite had 34 passes and one guide-navigation timeout because the test expected the lesson link before opening its stage. Updated that test and the guide for expandable stages. |
| Browser visuals | First manual attempt timed out on an exact theme-label selector. Retried using a combobox selector. The final original mint rabbit was visually reviewed on the light Vietnamese and dark English map at 375 and 1440 px. The mascot appears in the header, map and dashboard without remote assets. No horizontal page overflow was observed. |
| Roadmap navigation correction | After expanding the stage, the original broad link locator matched both the gated lesson and its explicit preview. The smoke test now chooses the exact preview link; the focused guide and journey rerun passed both checks. |
| Final content, lint, formatting, typecheck, unit, build and artifact | Passed, including 16 domain checks. The build includes the original rabbit as local markup and CSS. Main JavaScript is 2,851.27 kB minified and 964.70 kB gzip. The size warning remains. |
| Final Chromium rerun | All 35 tests passed in 1.1 minutes. The final exam checks both forms, remediation, the mastery gate and verified-score persistence offline. The journey checks fifteen stops, keyboard expansion, direct preview and the resume point. The corrected guide test confirms the original IIBA reference from the selected preview. |

## Bếp Mùa draft checkpoint

The learner-facing build stayed at the last verified checkpoint. The unpublished draft was saved outside the compiled content. `npm run content:check` reported 160 bilingual lessons, three published cases and zero violations. `npm run typecheck` passed. The new case and interview drafts still require assignments, integration and browser checks.

## Bếp Mùa case, assignments and interview integration

| Check | Result |
| --- | --- |
| Content validation and source appendix | Passed. Four projects, six scenarios with 18 nodes, 343 core and 105 guided tool exercises, and zero content violations. The checks validated case scenario IDs, bilingual evidence records, lesson links and source registry references. Rebuilt the source appendix. |
| Lint, formatting, strict typecheck, domain tests and production build | Passed all checks, including 16 domain tests. Main JavaScript was 2,883.76 kB minified and 976.86 kB gzip. The Vite chunk-size warning remains. |
| Offline artifact | Passed. |
| Manual mobile visual check | The Bếp Mùa evidence opened in Chromium at 375 px with four labeled records, three simulation links and no horizontal document overflow. |
| Local access | No process was listening on port 5173 at the start. Vite was started on `127.0.0.1:5173` and the Bếp Mùa route rendered. |
| Chromium end-to-end suite | 36 tests passed in 59.9 seconds. The new test checked four visible records and three linked simulations across the visual smoke and automated suite, switched languages, followed a lesson and sources, restored and exported an assignment offline, and confirmed that it did not appear in Đèn Giấy. |

## Lụa Hè fashion e-commerce case

| Check | Result |
| --- | --- |
| Content, references and coverage | Passed at five projects and nine scripted scenarios before and after adding the lesson-linked exercises. Final validation counted 347 core exercises, 108 tool exercises, 24 scenario nodes and zero content violations. Regenerated the source appendix. |
| Lint, formatting, strict typecheck, unit, build and artifact | Passed, including all 16 domain tests. Main JavaScript was 2,908.50 kB minified and 986.26 kB gzip. The existing Vite size warning remains. |
| Mobile visual check | Reviewed the four Lụa Hè evidence records at 390 px in Chromium. The evidence opened and no horizontal document overflow was observed. |
| Chromium end-to-end suite | All 37 tests passed in 46.9 seconds. The Lụa Hè test opens the project from the ERD lesson, switches the evidence language, checks the return deadline in a scripted interview, and verifies that the offline draft and Markdown export remain separate from Bếp Mùa. |

## Mây Dốc hotel reservations case

| Check | Result |
| --- | --- |
| Curriculum validation and source appendix | Passed with six projects, twelve scripted scenarios, 30 dialogue nodes, 351 core exercises, 111 tool exercises and zero violations. Regenerated the lesson source appendix. |
| Lint, formatting, typecheck and unit tests | Passed, including 16 domain checks. |
| Build and offline artifact | Passed. Main JavaScript was 2,932.09 kB minified and 994.46 kB gzip. The Vite chunk-size warning remains. |
| Browser visual and manual scenario | At 390 and 1280 px, all four evidence records and three scenario links rendered without horizontal document overflow. The 390 px run opened the maintenance interview, completed the reconciliation branch and returned to the discovery assignment. |
| Chromium end-to-end suite | All 38 tests passed in 1.2 minutes. The new case test follows the linked lesson, switches evidence language, exercises the multi-night and late-arrival scenarios, restores the draft offline and verifies export isolation from Lụa Hè. |

## Xưởng Sơn Trà employee-management case

| Check | Result |
| --- | --- |
| Content and sources | Passed with seven projects, fifteen scripted scenarios, 36 dialogue nodes, 355 core exercises, 114 tool exercises, 152 source entries and zero content violations. Verified OWASP authorization and logging references and regenerated the lesson source appendix. |
| Lint, formatting, strict typecheck and units | Passed, including all 16 domain checks. |
| Build and offline artifact | Passed. Main JavaScript was 2,955.31 kB minified and 1,002.96 kB gzip. Vite continues to warn about chunk size. |
| Visual and manual scenario | Four evidence records and three linked simulations opened at 390 and 1280 px with no page overflow. In the mobile browser check, the offboarding simulation reached the cutover stop gate and returned to the handover assignment. |
| Chromium end-to-end suite | All 39 tests passed in 59.9 seconds. The new test followed the authorization lesson, switched evidence language, checked the OWASP reference and delegation outcome, restored the draft offline and verified that its export did not leak into Mây Dốc. |

## Gió Khơi travel planner case

| Check | Result |
| --- | --- |
| Content validation and source appendix | Passed with eight projects, 18 scripted scenarios, 42 dialogue nodes, 359 core exercises, 117 tool exercises, 153 sources and zero violations. The RFC 3339 timestamp and webhook references were consulted, and the lesson source appendix was regenerated. |
| Lint, formatting, typecheck and unit checks | Passed, including 16 domain checks. |
| Build and offline artifact | Passed. Main JavaScript was 2,975.57 kB minified and 1,010.63 kB gzip. The existing Vite size warning remains. |
| Arithmetic and browser smoke | UTC offset arithmetic verified 80, 25 and 130 minute buffers and the 95-minute ride arriving at 17:50. All four records and three scenario links fit at 390 and 1280 px. Manual browser paths for the wrong-date shuttle and expired hold returned to their intended assignments. |
| Chromium end-to-end suite | All 40 tests passed in 1.5 minutes. The new case test checks linked lesson navigation, both evidence languages, out-of-order and repeated supplier events, an exact hold expiry, and isolated draft restoration and Markdown export offline. |

## Hạt Dẻ digital wallet case

| Check | Result |
| --- | --- |
| Content validation and sources | Passed, including a rerun after clarifying the timing metric's start event. Nine cases, 21 scripted scenarios, 48 dialogue nodes, 363 core exercises, 120 tool exercises, 155 sources and zero content violations. Added the Stripe idempotency and webhook sources and regenerated the source appendix. |
| Lint, formatting, typecheck and units | Passed, including all 16 unit checks and a formatting check on the final case copy. |
| Arithmetic and manual browser checks | Verified synthetic available balance before and after posting, hold release and reversal. Four records and three scenario links fit at 390 and 1280 px. The verified-reversal path reached the delivery assignment. |
| Build and offline artifacts | Both production builds and artifact checks passed. The refreshed build contained the revised metric copy. Main JavaScript was 2,995.81 kB minified and 1,017.50 kB gzip, with the existing Vite size warning. |
| Chromium end-to-end | All 41 tests passed. After rebuilding with the clarification, the focused Hạt Dẻ test passed again. It verified bilingual evidence, the retry branch, offline draft and isolated Markdown export. |

## Mạch Nước interbank payments case

| Check | Result |
| --- | --- |
| Content and references | Passed with 10 cases, 24 scripted scenarios, 54 dialogue nodes, 367 core exercises, 123 tool exercises, 157 sources and zero violations. Consulted the BIS CPMI glossary and FedNow v3.2 payment return procedure. Regenerated lesson sources. |
| Lint, formatting, strict typecheck and units | Passed, including all 16 domain checks. |
| Build and offline artifact | Passed. The main JavaScript was 3,016.39 kB minified and 1,024.63 kB gzip. The size warning remains. |
| Visual and manual branch | Four evidence records and three scenario links fit at 390 and 1280 px. The mobile dual-control branch reached the rules assignment after the learner chose version-specific approval. |
| Chromium end-to-end | All 42 tests passed in 1.1 minutes. The Mạch Nước test followed the linked state-modeling lesson, checked bilingual evidence and the return replay decision, and verified offline draft restore and an export isolated from Hạt Dẻ. |

## Virtual BA Company inbox and task board

| Check | Result |
| --- | --- |
| Curriculum validation | Passed with seven company tasks, 25 scripted scenarios and 56 dialogue nodes. Checked unique task IDs, bilingual content and actual scenario, case assignment, template and diagram destinations. Regenerated the source appendix. |
| Lint, format, strict typecheck and units | Passed, including all 16 domain checks. The backup test covers v1 and v2 migration, preservation of drafts and rejection of a completed task without evidence text. |
| Build and offline artifact | Passed. Main JavaScript was 3,030.78 kB minified and 1,029.82 kB gzip. The existing Vite size warning remains. |
| Visual and interaction check | Reviewed the Vietnamese inbox at 390 px and the task board at 1280 px. Seven messages and seven task cards fit without document overflow. Started a task, saved its evidence and marked it done on both widths. |
| Chromium end-to-end suite | All 43 tests passed in 1.2 minutes. The new scenario and board flow verified v2-to-v3 IndexedDB migration with an existing draft and language, read-count and task persistence after offline reload, the evidence requirement, and v3 JSON export. The older v1 backup test also passed. |

## Workplace simulation drills and grouped scenario picker

| Check | Result |
| --- | --- |
| Content and methods | Passed with 37 scenarios and 80 dialogue nodes. Validated group IDs, reference IDs, unique scenario IDs and lesson exits. Consulted IIBA workshop and ISTQB acceptance sources. Regenerated the source appendix. |
| Lint, format, strict typecheck and units | Passed, including all 16 domain checks. The existing graph check covered reachable nodes and distinct terminal consequences for all scenarios. |
| Build and offline artifact | Passed. Main JavaScript is 3,055.28 kB minified and 1,038.84 kB gzip. The Vite size warning remains. |
| Browser smoke and visual check | Opened all twelve new deep links at 375 px, followed one branch in each and checked the review link and lack of horizontal document overflow. Visually reviewed the last scenario. Verified the final Vietnamese wording for Kho Sen was included in the production asset. |
| Chromium end-to-end | All 44 tests passed in 1.2 minutes. The new test verifies the grouped picker, bilingual feedback, source links, two lesson exits and an offline direct scenario route. |

## Fifty-scenario workplace library

| Check | Result |
| --- | --- |
| Content validation and source appendix | Passed. Found 160 bilingual lessons, 50 scenarios, 106 conversation nodes and 159 source entries. |
| Lint, format, strict typecheck and units | Passed, including all 16 domain checks. Lint and formatting also passed after the browser-test correction. |
| Build and offline artifact | Passed. Main JavaScript was 3,081.67 kB minified and 1,048.14 kB gzip. The Vite size warning remains. |
| Browser smoke and visual inspection | The initial smoke script assumed buttons had letter prefixes and timed out. The corrected script clicked the authored choices by label and passed all thirteen new routes at 375 px. Each tested branch reached its review link without horizontal document overflow. Visually checked the last scenario. |
| Chromium end-to-end | First full run passed 44 of 45 tests. The grouped picker test still expected exactly three discovery scenarios after expansion to five. Changed it to verify the original drill is in the correct group, while the separate test verifies the total of 50. Both workplace tests passed on rerun. The new test also verifies the keyboard scenario in both languages, the W3C link and the lesson exit offline. |
| Local and GitHub preflight | Local Vite returned HTTP 200. The authenticated GitHub API request succeeded. The proposed roadmap-only repository was not visible under the active account. No remote changes were made. |

## GitHub README bootstrap

Verified the existing public `akaKimAnh/learn_ba` repository was empty before pushing. The local `main` branch now tracks `origin/main`. Commit `71a79c9` was verified through the GitHub API and its remote tree contains only `README.md`. The Pages API returned HTTP 404.

## Public roadmap on GitHub Pages

| Check | Result |
| --- | --- |
| Catalog and build | Content validation and static roadmap generation passed. The generator checked 15 populated bilingual stages, 160 unique lessons and study times. Lint, Prettier and staged whitespace checks passed. |
| Local Chromium | The first run misclassified HTTP 304 cache responses as failures. After adjusting the check to flag HTTP errors, both 375 px and 1280 px runs passed. Verified the first and last stages, 160 titles, keyboard expansion, language switching, preference persistence on reload, asset responses and no horizontal overflow. Inspected the 375 px screenshot. |
| Published file scope | Queried the remote Git tree for commit `35a998d`; it contains the bootstrap README, the roadmap workflow and exactly five static release files. |
| GitHub Actions | Run `49091571977` passed deployment and the file/count checks. GitHub annotated the workflow with a Node 20 action runtime deprecation warning. |
| Published Chromium | Passed the same checks at 375 px and 1280 px over HTTPS at [BA With Love](https://akakimanh.github.io/learn_ba/). The Pages API confirmed the URL, workflow source and HTTPS enforcement. |

## Full application release preparation

- The local content validator, lint, formatting, strict typecheck, 16 domain checks, production build, offline artifact and all 45 Playwright tests passed. The full local run took 3.6 minutes for Playwright.
- The production build was served under `/learn_ba/`. Chromium succeeded at 375 px and 1280 px when clicking the first lesson, switching languages, reloading the saved section, and opening lessons offline. The manifest matched the subpath. Visual inspection covered the mobile classroom. Chromium reported no installability errors. A manual installation was not performed.
- The staged files were reviewed for release scope and scanned for common credentials, local machine paths and learner-backup files. The initial HTTPS push failed with HTTP 400. Retrying with a larger Git HTTP send buffer succeeded.
- The first GitHub Actions build, run `49091997262`, failed at `npm ci` because the lockfile omitted transitive packages and platform binaries needed by the runner. Regenerated the lockfile with npm 10 from a clean directory and verified it with an npm 10 clean-install dry run. Confirmed the Linux Rollup package and registry integrity records in the regenerated lockfile.
- A fresh macOS install of the new lockfile succeeded. GitHub run `49092360778` then passed `npm ci`, content validation, lint, formatting, strict type checking, domain tests, build and offline artifact checks on Linux. Its Chromium setup failed when the default runner selected Ubuntu 26.04, which Playwright 1.50.1 does not support. Pinned the build runner to Ubuntu 24.04, which is covered by the [Playwright release notes](https://playwright.dev/docs/release-notes#version-145).
