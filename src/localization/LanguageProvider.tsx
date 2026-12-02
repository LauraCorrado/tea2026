import { useEffect, useState, type ReactNode } from "react";
import { LanguageContext, type LanguageCode } from "./LanguageContext";

interface LanguageProviderProps {
  children: ReactNode;
}

const STORAGE_KEY = "tea-language";

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguage] = useState<LanguageCode>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored === "it" || stored === "en") {
      return stored;
    }

    return "it";
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, language);

    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}