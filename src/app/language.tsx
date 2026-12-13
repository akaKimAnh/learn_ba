import { useEffect, type ReactNode } from "react";
import uiEnglish from "../content/ui.en.json";
import uiVietnamese from "../content/ui.vi.json";
import type { Locale } from "../core/state";
import { useLearner } from "./store";

export type UiKey = keyof typeof uiEnglish;
const messages: Record<Locale, Record<UiKey, string>> = {
  vi: uiVietnamese,
  en: uiEnglish,
};

interface Translate {
  (key: UiKey): string;
  (vi: string, en: string): string;
}

export function Language({ children }: { children: ReactNode }) {
  const { state } = useLearner();
  useEffect(() => {
    document.documentElement.lang = state.language;
  }, [state.language]);
  return <>{children}</>;
}

export function useLanguage() {
  const { state, update } = useLearner();
  const locale = state.language;
  const english = locale === "en";
  const t: Translate = (keyOrVi: string, en?: string) =>
    en === undefined
      ? messages[locale][keyOrVi as UiKey]
      : english
        ? en
        : keyOrVi;
  return {
    locale,
    english,
    setLanguage: (language: Locale) =>
      void update((current) => ({ ...current, language })),
    toggle: () =>
      void update((current) => ({
        ...current,
        language: current.language === "en" ? "vi" : "en",
      })),
    t,
  };
}
