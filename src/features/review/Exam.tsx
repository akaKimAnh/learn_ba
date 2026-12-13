import { finalExamForms } from "../../content/final-exam";
import { careerExamForms } from "../../content/level-fourteen-exam";
import { advancedExamForms } from "../../content/level-thirteen-exam";
import { projectExamForms } from "../../content/level-twelve-exam";
import { testingExamForms } from "../../content/level-eleven-exam";
import { productExamForms } from "../../content/level-ten-exam";
import { technicalExamForms } from "../../content/level-nine-exam";
import { documentationExamForms } from "../../content/level-eight-exam";
import { systemExamForms } from "../../content/level-seven-exam";
import { processExamForms } from "../../content/level-six-exam";
import { requirementsExamForms } from "../../content/level-five-exam";
import { elicitationExamForms } from "../../content/level-four-exam";
import { thinkingExamForms } from "../../content/level-three-exam";
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useLanguage } from "../../app/language";
import { useLearner } from "../../app/store";
import { lessons } from "../../core/content";
import { masteryThreshold, score } from "../../core/learning.mjs";
import { deliveryExamForms } from "../../content/level-two-exam";
import { foundationExamForms } from "../../content/level-one-exam";
import {
  examForms as itExamForms,
  examQuestions,
} from "../../content/level-zero-exam";
import { Quiz } from "../classroom/Classroom";

interface Result {
  form: number;
  selections: Record<string, number>;
}
const exams = [
  { id: 0, forms: itExamForms, vi: "IT từ số 0", en: "Introduction to IT" },
  {
    id: 1,
    forms: foundationExamForms,
    vi: "Nền tảng BA",
    en: "BA Foundations",
  },
  {
    id: 2,
    forms: deliveryExamForms,
    vi: "Phương pháp phát triển",
    en: "Delivery Methods",
  },
  {
    id: 3,
    forms: thinkingExamForms,
    vi: "Tư duy kinh doanh",
    en: "Business Thinking",
  },
  {
    id: 4,
    forms: elicitationExamForms,
    vi: "Khai thác yêu cầu",
    en: "Elicitation and Collaboration",
  },
  {
    id: 5,
    forms: requirementsExamForms,
    vi: "Phân tích yêu cầu",
    en: "Requirements Analysis",
  },
  {
    id: 6,
    forms: processExamForms,
    vi: "Mô hình hóa quy trình",
    en: "Business Process Modeling",
  },
  {
    id: 7,
    forms: systemExamForms,
    vi: "Mô hình hóa hệ thống",
    en: "System Modeling",
  },
  {
    id: 8,
    forms: documentationExamForms,
    vi: "Tài liệu BA",
    en: "BA documentation",
  },
  {
    id: 9,
    forms: technicalExamForms,
    vi: "Kỹ thuật cho BA",
    en: "Technical BA",
  },
  {
    id: 10,
    forms: productExamForms,
    vi: "Sản phẩm và UX",
    en: "Product and UX",
  },
  {
    id: 11,
    forms: testingExamForms,
    vi: "Kiểm thử và nghiệm thu",
    en: "Testing and Acceptance",
  },
  {
    id: 12,
    forms: projectExamForms,
    vi: "BA trong dự án",
    en: "BA in Projects",
  },
  {
    id: 13,
    forms: advancedExamForms,
    vi: "Phân tích nâng cao",
    en: "Advanced Business Analysis",
  },
  {
    id: 14,
    forms: careerExamForms,
    vi: "Nghề nghiệp và dự án cuối khóa",
    en: "Career and Capstone",
  },
  {
    id: "final",
    forms: finalExamForms,
    vi: "Thi tổng hợp cuối khóa",
    en: "Comprehensive final exam",
  },
];

export function Exam() {
  const { t, english } = useLanguage();
  const [params, setParams] = useSearchParams();
  const requested = params.get("exam");
  const exam = exams.find((item) => String(item.id) === requested) ?? exams[0];
  if (!exam) return null;
  return (
    <>
      <section className="panel">
        <label>
          {t("choose-an-exam")}
          <select
            value={exam.id}
            onChange={(event) =>
              setParams({ exam: event.target.value }, { replace: true })
            }
          >
            {exams.map((item) => (
              <option key={item.id} value={item.id}>
                {english ? item.en : item.vi}
              </option>
            ))}
          </select>
        </label>
      </section>
      <LevelExam key={exam.id} exam={exam} />
    </>
  );
}

function LevelExam({ exam }: { exam: (typeof exams)[number] }) {
  const { t, english } = useLanguage();
  const examForms = exam.forms;
  const isFinal = exam.id === "final";
  const gradeKey = `exam-${exam.id}-best`;
  const { state, update } = useLearner();
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<Result>();
  const form = attempt % examForms.length;
  const questions = examQuestions(examForms[form] ?? [], english);
  const mastery = lessons
    .filter((lesson) => isFinal || lesson.level === exam.id)
    .every(
      (lesson) => (state.progress[lesson.id]?.best ?? 0) >= masteryThreshold,
    );
  const best = Number(state.drafts[gradeKey] ?? 0);
  return (
    <section className="panel">
      <h1>
        {isFinal
          ? t("comprehensive-final-exam")
          : t("level-review-exam") + " · " + (english ? exam.en : exam.vi)}
      </h1>
      <p>
        {t(
          isFinal
            ? "final-exam-instructions"
            : "two-scenario-based-forms-passing-threshold-80-practice",
        )}
      </p>
      {isFinal && (
        <p>
          <Link to="/cases?project=den-giay">
            {t("open-the-capstone-project")}
          </Link>
        </p>
      )}
      {best > 0 && (
        <p>
          {t("best-verified-score")} · {best}%
        </p>
      )}
      {result ? (
        <>
          <h2>
            {score(questions, result.selections)}% ·{" "}
            {score(questions, result.selections) >= masteryThreshold
              ? t("threshold-met")
              : t("review-recommended")}
          </h2>
          {questions.map((question, i) => {
            const selected = result.selections[question.id];
            const correct = selected === question.answer;
            const lesson = lessons.find(
              (item) => item.id === examForms[result.form]?.[i]?.lesson,
            );
            return (
              <div className="inset" key={question.id}>
                <h3>{question.prompt}</h3>
                <p>
                  {t("answer")} · {question.options[question.answer]}
                </p>
                <p>{question.explanations[selected ?? question.answer]}</p>
                {!correct && (
                  <>
                    <p>{question.explanations[question.answer]}</p>
                    {lesson && (
                      <Link to={`/classroom/${lesson.id}?preview=1`}>
                        {t("review")} · {english ? lesson.en : lesson.vi}
                      </Link>
                    )}
                  </>
                )}
              </div>
            );
          })}
          <button
            className="primary"
            onClick={() => {
              setAttempt(attempt + 1);
              setResult(undefined);
            }}
          >
            {t("try-the-other-form")}
          </button>
        </>
      ) : (
        <>
          <p className="muted">
            {t("form")} {form === 0 ? "A" : "B"} · {questions.length}{" "}
            {t("questions")}
          </p>
          <Quiz
            key={attempt}
            questions={questions}
            submit={(selections) => {
              const percentage = score(questions, selections);
              setResult({ form, selections });
              if (mastery)
                void update((current) => ({
                  ...current,
                  drafts: {
                    ...current.drafts,
                    [gradeKey]: String(
                      Math.max(
                        Number(current.drafts[gradeKey]) || 0,
                        percentage,
                      ),
                    ),
                  },
                }));
            }}
          />
        </>
      )}
    </section>
  );
}
