"use client";

import { Children, cloneElement, isValidElement, type ReactNode } from "react";
import { languagePath, translateText } from "@/lib/i18n/routing";
import { useLocale } from "./LocaleProvider";

const textProps = new Set([
  "alt",
  "title",
  "description",
  "eyebrow",
  "label",
  "placeholder",
  "aria-label",
  "aria-description",
]);
const untouched = new Set(["script", "style", "code", "pre"]);

// Render catalogued UI copy as ordinary semantic HTML on the server and client.
// Values, IDs, names, API payloads, handlers and non-page URLs are never changed.
export default function Localized({ children }: { children: ReactNode }) {
  const { locale, dictionary } = useLocale();
  function walk(node: ReactNode): ReactNode {
    if (typeof node === "string") return translateText(node, dictionary);
    if (Array.isArray(node)) return Children.map(node, walk);
    if (!isValidElement<Record<string, unknown>>(node)) return node;
    if (
      node.props.translate === "no" ||
      node.props["data-no-translate"] ||
      (typeof node.type === "string" && untouched.has(node.type))
    )
      return node;
    const props: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(node.props)) {
      if (typeof value === "string" && textProps.has(key))
        props[key] = translateText(value, dictionary);
      else if (key === "href" && typeof value === "string")
        props.href = languagePath(value, locale);
      else if (key === "children" && node.type !== "textarea")
        props.children = walk(value as ReactNode);
      else if (
        (key === "title" || key === "description") &&
        isValidElement(value)
      )
        props[key] = walk(value);
    }
    return cloneElement(node, props);
  }
  return <>{walk(children)}</>;
}
