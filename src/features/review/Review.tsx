import { useState } from "react";
import { Link } from "react-router-dom";
import { cards, lessons } from "../../core/content";
import { scheduleReview } from "../../core/learning.mjs";
import { useLearner } from "../../app/store";
import { useLanguage } from "../../app/language";

export function Flashcards() {
  const { state, update } = useLearner();
  const { t } = useLanguage();
  const [show, setShow] = useState(false);
  const [mode, setMode] = useState("due");
  const [index, setIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");
  const all = [...cards, ...state.customCards];
  const filtered = all.filter(
    (card) =>
      mode === "all" ||
      (mode === "favorites"
        ? state.favorites.includes(card.id)
        : (state.reviews[card.id]?.due ?? 0) <= Date.now()),
  );
  const card = filtered[index % filtered.length];
  return (
    <>
      <h1>{t("flashcards")}</h1>
      <div className="panel">
        <div className="actions">
          <label>
            {t("deck")}{" "}
            <select
              value={mode}
              onChange={(event) => {
                setMode(event.target.value);
                setIndex(0);
                setShow(false);
              }}
            >
              <option value="due">{t("due-today")}</option>
              <option value="all">{t("all-cards")}</option>
              <option value="favorites">{t("bookmarked-2")}</option>
            </select>
          </label>
          <button
            onClick={() => {
              setReverse(!reverse);
              setShow(false);
            }}
          >
            {t("reverse-card")}
          </button>
        </div>
        {card ? (
          <>
            <p className="muted">
              {filtered.length} {t("cards-in-deck")}
            </p>
            <button
              className="flash-card"
              aria-expanded={show}
              onClick={() => setShow(!show)}
            >
              <strong>{reverse ? card.back : card.front}</strong>
              {show && <span>{reverse ? card.front : card.back}</span>}
              <small>
                {show ? t("click-to-hide-answer") : t("click-to-reveal-answer")}
              </small>
            </button>
            <div className="actions">
              {show &&
                (["again", "good", "easy"] as const).map((rating, i) => (
                  <button
                    className={i === 1 ? "primary" : ""}
                    key={rating}
                    onClick={() => {
                      void update((current) => ({
                        ...current,
                        reviews: {
                          ...current.reviews,
                          [card.id]: scheduleReview(
                            current.reviews[card.id],
                            rating,
                          ),
                        },
                      })).then((saved) => {
                        if (saved) {
                          if (mode !== "due") setIndex(index + 1);
                          setShow(false);
                        }
                      });
                    }}
                  >
                    {[t("again"), t("good"), t("easy")][i]}
                  </button>
                ))}
              <button
                onClick={() => {
                  setIndex(index + 1);
                  setShow(false);
                }}
              >
                {t("next-card")}
              </button>
              <button
                aria-pressed={state.favorites.includes(card.id)}
                onClick={() =>
                  void update((current) => ({
                    ...current,
                    favorites: current.favorites.includes(card.id)
                      ? current.favorites.filter((id) => id !== card.id)
                      : [...current.favorites, card.id],
                  }))
                }
              >
                {t("bookmark-2")}
              </button>
            </div>
            <p className="muted">
              {t("missed-recalls")} · {state.reviews[card.id]?.misses ?? 0}
            </p>
          </>
        ) : (
          <p>{t("no-cards-to-review-in-this-deck")}</p>
        )}
      </div>
      <form
        className="panel"
        onSubmit={(event) => {
          event.preventDefault();
          if (!front.trim() || !back.trim()) return;
          const card = {
            id: `custom-${crypto.randomUUID()}`,
            front: front.trim(),
            back: back.trim(),
          };
          void update((current) => ({
            ...current,
            customCards: [...current.customCards, card],
          })).then((saved) => {
            if (saved) {
              setFront("");
              setBack("");
            }
          });
        }}
      >
        <h2>{t("create-a-card")}</h2>
        <label>
          {t("front")}
          <input
            required
            value={front}
            onChange={(event) => setFront(event.target.value)}
          />
        </label>
        <label>
          {t("back")}
          <input
            required
            value={back}
            onChange={(event) => setBack(event.target.value)}
          />
        </label>
        <button className="primary">{t("add-card")}</button>
      </form>
    </>
  );
}

export function Review() {
  const { state } = useLearner();
  const { t, english } = useLanguage();
  const relevant = lessons.filter((lesson) => {
    const attempts = state.progress[lesson.id]?.answers;
    const last = attempts?.[attempts.length - 1];
    return (
      last &&
      lesson.questions.some(
        (question) => last.selections[question.id] !== question.answer,
      )
    );
  });
  return (
    <div className="panel">
      <h1>{t("review-center")}</h1>
      <Link className="button primary" to="/flashcards">
        {t("review-todays-cards")}
      </Link>
      <h2>{t("topics-to-revisit")}</h2>
      {relevant.length ? (
        <ul>
          {relevant.map((lesson) => (
            <li key={lesson.id}>
              <Link to={`/classroom/${lesson.id}`}>
                {english ? lesson.en : lesson.vi}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p>{t("lessons-with-missed-questions-will-appear-here")}</p>
      )}
    </div>
  );
}

export function Vocabulary() {
  const [filter, setFilter] = useState("");
  const { t } = useLanguage();
  const terms = lessons
    .flatMap((lesson) =>
      lesson.terms.map((term) => ({ ...term, lessonId: lesson.id })),
    )
    .filter((term) =>
      `${term.en} ${term.vi}`
        .toLocaleLowerCase()
        .includes(filter.trim().toLocaleLowerCase()),
    );
  return (
    <section className="panel">
      <h1>{t("english-vietnamese-glossary")}</h1>
      <label>
        {t("find-a-term")}
        <input
          type="search"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        />
      </label>
      <dl>
        {terms.map((term) => (
          <div key={term.lessonId + ":" + term.en}>
            <dt lang="en">
              {term.en} <small>{term.pronunciation}</small>
            </dt>
            <dd>
              <span lang="vi">{term.vi}</span>
              <p lang="en">{term.sentence}</p>
              {"speechSynthesis" in window && (
                <button
                  onClick={() => {
                    const line = new SpeechSynthesisUtterance(term.en);
                    line.lang = "en-US";
                    const local = speechSynthesis
                      .getVoices()
                      .find(
                        (voice) =>
                          voice.localService && voice.lang.startsWith("en"),
                      );
                    if (local) line.voice = local;
                    speechSynthesis.cancel();
                    speechSynthesis.speak(line);
                  }}
                >
                  {t("hear-pronunciation")}
                </button>
              )}
            </dd>
          </div>
        ))}
      </dl>
      {!terms.length && <p>{t("no-matching-terms")}</p>}
    </section>
  );
}
