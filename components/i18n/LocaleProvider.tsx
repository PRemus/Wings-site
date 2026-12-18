"use client";

import { createContext, useContext, useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import type { SiteLanguage } from "@/lib/site-language";
import { splitLocale, type Dictionary } from "@/lib/i18n/routing";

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
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.lang = splitLocale(pathname ?? "/").locale ?? locale;
  }, [pathname, locale]);

  return (
    <LocaleContext.Provider value={{ locale, dictionary }}>
      {children}
    </LocaleContext.Provider>
  );
}
