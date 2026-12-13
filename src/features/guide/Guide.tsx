import { Link } from "react-router-dom";
import { useLanguage } from "../../app/language";

export function Guide() {
  const { t } = useLanguage();
  return (
    <>
      <section className="panel">
        <h1>{t("user-guide")}</h1>
        <ol>
          <li>
            <Link to="/roadmap">{t("choose-a-lesson-from-the-roadmap")}</Link>
            {" · "}
            {t("start-with-introduction-to-it-if-you-are")}{" "}
            {t("roadmap-expand-a-stage")}
          </li>
          <li>{t("read-the-scenario-and-lesson-try-the-exercises")}</li>
          <li>{t("use-the-knowledge-check-to-verify-mastery-a")}</li>
          <li>
            {t("the-original-reference-links-appear-directly-below-every")}
          </li>
        </ol>
        <div className="actions">
          <Link className="button primary" to="/roadmap">
            {t("view-roadmap")}
          </Link>
        </div>
      </section>
      <section className="panel">
        <h2>{t("review-and-practice")}</h2>
        <ul>
          <li>
            <Link to="/review">{t("review-center")}</Link>
            {" · "}
            {t("revisit-missed-questions-and-review-due-cards")}
          </li>
          <li>
            <Link to="/exams">{t("level-exam")}</Link>
            {" · "}
            {t("choose-your-level-and-try-a-review-form")}
          </li>
          <li>
            <Link to="/exams?exam=final">{t("comprehensive-final-exam")}</Link>
          </li>
          <li>
            <Link to="/cases">{t("case-study")}</Link>
            {" · "}
            {t("analyze-the-tr-m-y-shop-then-try")}
          </li>
        </ul>
      </section>
      <section className="panel">
        <h2>{t("tool-practice")}</h2>
        <p>{t("where-this-section-appears-follow-the-steps-with")}</p>
        <ul>
          <li>
            <Link to="/classroom/thinking-04?preview=1">
              {t("sketch-two-screens-in-figma")}
            </Link>
          </li>
          <li>
            <Link to="/classroom/elicitation-08?preview=1">
              {t("track-an-open-action-in-jira")}
            </Link>
          </li>
          <li>
            <Link to="/classroom/it-07?preview=1">
              {t("send-a-request-in-postman")}
            </Link>
          </li>
        </ul>
      </section>
      <section className="panel">
        <h2>{t("keep-your-progress")}</h2>
        <p>{t("progress-is-stored-in-your-current-browser-before")}</p>
        <Link to="/backup">{t("backup-and-restore")}</Link>
      </section>
    </>
  );
}
