import { createContext } from "react";

export type LanguageCode = "it" | "en";

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (language: LanguageCode) => void;
}

export const LanguageContext =
  createContext<LanguageContextValue | null>(null);