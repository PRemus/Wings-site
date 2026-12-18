"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { SiteLanguage } from "@/lib/site-language";
import type { Dictionary } from "@/lib/i18n/routing";

const LocaleContext = createContext<{
  locale: SiteLanguage;
  dictionary: Dictionary;
}>({ locale: "en", dictionary: {} });
export const useLocale = () => useContext(LocaleContext);
export default function LocaleProvider({
  locale,
  dictionary,
  children,
}: {
  locale: SiteLanguage;
  dictionary: Dictionary;
  children: ReactNode;
}) {
  return (
    <LocaleContext.Provider value={{ locale, dictionary }}>
      {children}
    </LocaleContext.Provider>
  );
}
