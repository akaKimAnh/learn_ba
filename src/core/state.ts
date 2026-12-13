export interface Attempt {
  selections: Record<string, number>;
  score: number;
  date: string;
}
export interface Progress {
  step: number;
  visited: number[];
  note: string;
  bookmark: boolean;
  highlight: boolean;
  best: number;
  drafts: Record<string, string>;
  answers: Attempt[];
}
export interface Review {
  stage: number;
  misses: number;
  due: number;
}
export type Locale = "vi" | "en";

export interface CompanyTaskRecord {
  status: "in-progress" | "done";
  note: string;
}

export interface State {
  version: 3;
  language: Locale;
  name: string;
  welcome: string;
  theme: "light" | "dark";
  textSize: number;
  last: string;
  browse: boolean;
  progress: Record<string, Progress>;
  reviews: Record<string, Review>;
  customCards: { id: string; front: string; back: string }[];
  favorites: string[];
  drafts: Record<string, string>;
  activity: string[];
  companyWork: {
    read: Record<string, true>;
    tasks: Record<string, CompanyTaskRecord>;
  };
}

export function initial(language: Locale = "vi"): State {
  return {
    version: 3,
    language,
    name: "",
    welcome: "",
    theme: "light",
    textSize: 16,
    last: "",
    browse: false,
    progress: {},
    reviews: {},
    customCards: [],
    favorites: [],
    drafts: {},
    activity: [],
    companyWork: { read: {}, tasks: {} },
  };
}
export function emptyProgress(): Progress {
  return {
    step: 0,
    visited: [],
    note: "",
    bookmark: false,
    highlight: false,
    best: 0,
    drafts: {},
    answers: [],
  };
}

const object = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" &&
  value !== null &&
  !Array.isArray(value) &&
  Object.keys(value).every(
    (key) => !["__proto__", "constructor", "prototype"].includes(key),
  );
const text = (value: unknown): value is string => typeof value === "string";
const boolean = (value: unknown) => typeof value === "boolean";
const whole = (value: unknown, min: number, max: number) =>
  typeof value === "number" &&
  Number.isInteger(value) &&
  value >= min &&
  value <= max;
const array = (value: unknown, valid: (member: unknown) => boolean) =>
  Array.isArray(value) && value.every(valid);
const map = (value: unknown, valid: (member: unknown) => boolean) =>
  object(value) && Object.values(value).every(valid);
const percent = (value: unknown) => whole(value, 0, 100);
const step = (value: unknown) => whole(value, 0, 9);

export function validBackup(value: unknown): value is State {
  return (
    object(value) &&
    value.version === 3 &&
    (value.language === "vi" || value.language === "en") &&
    text(value.name) &&
    text(value.welcome) &&
    text(value.last) &&
    boolean(value.browse) &&
    (value.theme === "light" || value.theme === "dark") &&
    whole(value.textSize, 14, 24) &&
    map(
      value.progress,
      (item) =>
        object(item) &&
        step(item.step) &&
        array(item.visited, step) &&
        new Set(item.visited as number[]).size ===
          (item.visited as number[]).length &&
        text(item.note) &&
        boolean(item.bookmark) &&
        boolean(item.highlight) &&
        percent(item.best) &&
        map(item.drafts, text) &&
        array(
          item.answers,
          (attempt) =>
            object(attempt) &&
            percent(attempt.score) &&
            text(attempt.date) &&
            map(attempt.selections, (selection) => whole(selection, 0, 100)),
        ),
    ) &&
    map(
      value.reviews,
      (item) =>
        object(item) &&
        whole(item.stage, 0, 4) &&
        whole(item.due, 0, Number.MAX_SAFE_INTEGER) &&
        whole(item.misses, 0, Number.MAX_SAFE_INTEGER),
    ) &&
    array(
      value.customCards,
      (item) =>
        object(item) && text(item.id) && text(item.front) && text(item.back),
    ) &&
    array(value.favorites, text) &&
    map(value.drafts, text) &&
    array(value.activity, text) &&
    object(value.companyWork) &&
    map(value.companyWork.read, (read) => read === true) &&
    map(
      value.companyWork.tasks,
      (task) =>
        object(task) &&
        text(task.note) &&
        (task.status === "in-progress" ||
          (task.status === "done" && Boolean(task.note.trim()))),
    )
  );
}

export function migrateBackup(
  value: unknown,
  fallback: Locale = "vi",
): State | undefined {
  if (validBackup(value)) return value;
  if (!object(value) || (value.version !== 1 && value.version !== 2)) return;
  const migrated = {
    ...value,
    version: 3,
    language: value.version === 1 ? fallback : value.language,
    companyWork: { read: {}, tasks: {} },
  };
  return validBackup(migrated) ? migrated : undefined;
}

export function localDay(now = new Date()) {
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 10);
}
