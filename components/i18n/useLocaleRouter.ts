"use client";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { languagePath } from "@/lib/i18n/routing";
import { useLocale } from "./LocaleProvider";

export function useLocaleRouter() {
  const router = useRouter();
  const { locale } = useLocale();
  return useMemo(
    () => ({
      ...router,
      push: (href: string, options?: Parameters<typeof router.push>[1]) =>
        router.push(languagePath(href, locale), options),
      replace: (href: string, options?: Parameters<typeof router.replace>[1]) =>
        router.replace(languagePath(href, locale), options),
    }),
    [router, locale],
  );
}
