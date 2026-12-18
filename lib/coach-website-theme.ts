import type { CSSProperties } from "react";
import manifest from "./coach-website-palettes.generated.json";
import { contrastRatio, hexLuminance, readableInk, validHex, type WebsitePresentation } from "./coach-website-presentation";

type ThemeId = keyof typeof manifest.palettes;
export type CoachWebsiteDesign = { theme_id: ThemeId; theme_mode: "light" | "dark" };

export function readCoachWebsiteDesign(id: unknown, mode: unknown): CoachWebsiteDesign | undefined {
  if (typeof id !== "string" || !Object.hasOwn(manifest.palettes, id) || (mode !== "light" && mode !== "dark")) return;
  return { theme_id: id as ThemeId, theme_mode: mode };
}

export function coachWebsiteThemeVariables(design: CoachWebsiteDesign | undefined, previousAccent: { color: string; ink: string }, presentation?: WebsitePresentation) {
  const validated = readCoachWebsiteDesign(design?.theme_id, design?.theme_mode);
  const selected = validated && manifest.palettes[validated.theme_id][validated.theme_mode];
  const legacy = manifest.legacy;
  const theme = selected ?? legacy;
  const customized = presentation?.accent && validHex(presentation.accent) ? presentation.accent : undefined;
  const accent = customized ?? selected?.accent ?? previousAccent.color;
  const primary = customized ?? selected?.primary ?? previousAccent.color;
  const safeAccent = contrastRatio(primary, theme.background) >= 4.5 ? primary : theme.text;
  const mix = (base: string, percent: number) => `color-mix(in srgb, ${base} ${percent}%, ${accent})`;
  const fonts = {
    editorial: { heading: "Georgia, serif", body: "var(--font-geist-sans), Arial, sans-serif", weight: "400" },
    modern: { heading: "var(--font-geist-sans), Arial, sans-serif", body: "var(--font-geist-sans), Arial, sans-serif", weight: "680" },
    sporty: { heading: "Wings Condensed, Impact, Arial Narrow, sans-serif", body: "var(--font-geist-sans), Arial, sans-serif", weight: "700" },
    rounded: { heading: "Wings Rounded, ui-rounded, Trebuchet MS, sans-serif", body: "Wings Rounded, ui-rounded, Trebuchet MS, sans-serif", weight: "760" },
  };
  const font = fonts[presentation?.font ?? "editorial"] ?? fonts.editorial;
  const radius = { sharp: ".15rem", soft: "1.25rem", round: "2.3rem" };
  const controlRadius = { sharp: ".15rem", soft: ".65rem", round: "100vw" };
  return {
    "--coach-paper": theme.background,
    "--coach-page": selected?.background ?? mix(legacy.background, 96),
    "--coach-surface": theme.surface,
    "--coach-black": theme.text,
    "--coach-muted": theme.textMuted,
    "--coach-line": theme.border,
    "--coach-primary": primary,
    "--coach-on-primary": customized ? readableInk(hexLuminance(customized)) : selected?.onPrimary ?? previousAccent.ink,
    "--coach-accent": accent,
    "--coach-hero": theme.heroBackground,
    "--coach-hero-fill": selected?.heroBackground ?? mix(legacy.heroBackground, 91),
    "--coach-on-hero": theme.onHero,
    "--coach-hero-muted": selected?.onHero ?? legacy.heroMuted,
    "--coach-hero-fact": selected?.onHero ?? legacy.heroFact,
    "--coach-hero-media": selected?.heroBackground ?? legacy.heroMedia,
    "--coach-hero-border": selected?.border ?? legacy.heroBorder,
    "--coach-tint-surface": selected ? mix(theme.surface, 88) : legacy.tintSurface,
    "--coach-step-fill": mix(selected?.surface ?? legacy.stepBase, 89),
    "--coach-photo-line": selected?.border ?? legacy.photoSeparator,
    "--coach-photo-surface": selected?.surface ?? legacy.photoSurface,
    "--coach-overlay": legacy.overlay,
    "--coach-overlay-text": legacy.overlayText,
    "--coach-overlay-button": legacy.overlayButton,
    "--coach-final-text": selected?.onHero ?? legacy.finalText,
    "--coach-final-muted": selected?.onHero ?? legacy.finalMuted,
    "--coach-final-line": selected?.border ?? legacy.finalLine,
    "--coach-contact-border": selected?.border ?? legacy.contactBorder,
    "--coach-preview": selected?.heroBackground ?? legacy.preview,
    "--coach-preview-text": selected?.onHero ?? legacy.previewText,
    "--coach-notice-link": customized ? safeAccent : selected?.primary ?? legacy.noticeLink,
    "--coach-sticky-shadow": legacy.stickyShadow,
    "--coach-heading": font.heading,
    "--coach-body": font.body,
    "--coach-heading-weight": font.weight,
    "--coach-radius": radius[presentation?.corner ?? "soft"] ?? radius.soft,
    "--coach-control-radius": controlRadius[presentation?.corner ?? "soft"] ?? controlRadius.soft,
    "--coach-section-space": presentation?.density === "compact" ? "clamp(1.7rem, 3.4vw, 2.8rem)" : "clamp(2.4rem, 6vw, 5rem)",
    colorScheme: validated?.theme_mode,
  } satisfies CSSProperties & Record<`--${string}`, string>;
}
