import { RabbitMascot } from "../components/RabbitMascot";
import { Roadmap } from "../features/roadmap/Roadmap";
import { Guide } from "../features/guide/Guide";
import { Analytics } from "../features/review/Analytics";
import { Exam } from "../features/review/Exam";
import { createRoot } from "react-dom/client";
import {
  HashRouter,
  Link,
  Navigate,
  NavLink,
  Route,
  Routes,
} from "react-router-dom";
import { Language, useLanguage } from "./language";
import { Store } from "./store";
import { indexedDbLearnerRepository } from "../infrastructure/indexedDbLearnerRepository";
import {
  Backup,
  Dashboard,
  Notebook,
  Placement,
  Settings,
  Welcome,
} from "./pages";
import { Classroom } from "../features/classroom/Classroom";
import { CaseStudy, Company } from "../features/labs/Company";
import { Interview } from "../features/review/Interview";
import { RequirementLab } from "../features/labs/RequirementLab";
import { DocumentLab } from "../features/labs/DocumentLab";
import { SequenceLab } from "../features/labs/SequenceLab";
import { UseCaseLab } from "../features/labs/UseCaseLab";
import { ErdLab } from "../features/labs/ErdLab";
import { DiagramLab } from "../features/labs/DiagramLab";
import { ApiLab } from "../features/labs/ApiLab";
import { SqlLab } from "../features/sql/SqlLab";
import { Flashcards, Review, Vocabulary } from "../features/review/Review";
import "../styles/app.css";

const navigation = [
  ["/", "⌂", "nav-dashboard"],
  ["/roadmap", "◇", "nav-roadmap"],
  ["/guide", "?", "nav-guide"],
  ["/placement", "◎", "nav-placement"],
  ["/company", "☆", "nav-company"],
  ["/cases", "▣", "nav-case-study"],
  ["/requirements", "✓", "nav-requirements"],
  ["/interview", "❞", "nav-interview"],
  ["/diagram", "⌁", "nav-flowchart"],
  ["/documents", "▧", "nav-documents"],
  ["/api", "⌘", "nav-api"],
  ["/sql", "▦", "sql-lab"],
  ["/flashcards", "▤", "nav-flashcards"],
  ["/exams", "◈", "nav-exams"],
  ["/review", "◷", "nav-review"],
  ["/glossary", "Aa", "nav-glossary"],
  ["/notebook", "✎", "nav-notebook"],
  ["/progress", "◒", "nav-progress"],
  ["/settings", "⚙", "nav-settings"],
] as const;
function App() {
  const { t, english, toggle } = useLanguage();
  return (
    <div className="shell">
      <a
        className="skip-focus sr-only focus:not-sr-only button"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("main-content")?.focus();
        }}
      >
        {t("skip-navigation")}
      </a>
      <header className="header">
        <Link to="/" className="brand">
          <RabbitMascot className="brand-rabbit" />
          BA With Love
        </Link>
        <button
          className="lang"
          onClick={toggle}
          aria-label={english ? "Chuyển sang Tiếng Việt" : "Switch to English"}
        >
          {english ? "Tiếng Việt" : "English"}
        </button>
      </header>
      <aside className="sidebar">
        <nav aria-label={t("main-navigation")}>
          {navigation.map(([url, icon, label]) => (
            <NavLink key={url} to={url} end>
              <span aria-hidden="true">{icon}</span>
              {t(label)}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/placement" element={<Placement />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/guide" element={<Guide />} />
          <Route path="/sources" element={<Navigate to="/roadmap" replace />} />
          <Route path="/classroom/:id" element={<Classroom />} />
          <Route path="/company" element={<Company />} />
          <Route path="/cases" element={<CaseStudy />} />
          <Route path="/requirements" element={<RequirementLab />} />
          <Route path="/interview" element={<Interview />} />
          <Route path="/diagram" element={<DiagramLab />} />
          <Route path="/erd" element={<ErdLab />} />
          <Route path="/sequence" element={<SequenceLab />} />
          <Route path="/uml" element={<UseCaseLab />} />
          <Route
            path="/activity"
            element={<DiagramLab key="activity" mode="activity" />}
          />
          <Route
            path="/state-model"
            element={<DiagramLab key="state" mode="state" />}
          />
          <Route path="/bpmn" element={<DiagramLab key="bpmn" mode="bpmn" />} />
          <Route path="/documents" element={<DocumentLab />} />
          <Route path="/api" element={<ApiLab />} />
          <Route path="/sql" element={<SqlLab />} />
          <Route path="/flashcards" element={<Flashcards />} />
          <Route path="/exams" element={<Exam />} />
          <Route path="/review" element={<Review />} />
          <Route path="/glossary" element={<Vocabulary />} />
          <Route path="/notebook" element={<Notebook />} />
          <Route path="/progress" element={<Analytics />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/backup" element={<Backup />} />
          <Route
            path="*"
            element={
              <section className="panel">
                <h1>{t("page-not-found")}</h1>
                <Link to="/">{t("back-to-dashboard")}</Link>
              </section>
            }
          />
        </Routes>
      </main>
    </div>
  );
}
const root = document.getElementById("root");
if (root)
  createRoot(root).render(
    <Store repository={indexedDbLearnerRepository}>
      <Language>
        <HashRouter>
          <App />
        </HashRouter>
      </Language>
    </Store>,
  );
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  const scope = new URL(import.meta.env.BASE_URL, document.baseURI);
  void navigator.serviceWorker
    .register(new URL("sw.js", scope))
    .catch((cause) => console.error("Offline setup failed", cause));
}
