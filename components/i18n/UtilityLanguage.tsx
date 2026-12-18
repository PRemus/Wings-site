"use client";
import { usePathname } from "next/navigation";
import { splitLocale } from "@/lib/i18n/routing";
import LanguageSwitcher from "./LanguageSwitcher";

const pages = new Set([
  "/reset-password",
  "/confirm",
  "/waitlist",
  "/billing/success",
  "/billing/cancel",
  "/trainer/connect/return",
  "/trainer/connect/refresh",
]);
export default function UtilityLanguage() {
  if (!pages.has(splitLocale(usePathname()).pathname)) return null;
  return (
    <div className="utility-language">
      <LanguageSwitcher />
    </div>
  );
}
