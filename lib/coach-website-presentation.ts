export const HERO_LAYOUTS = ['split', 'full_bleed', 'centered', 'editorial'] as const;
export const BACKGROUND_CATEGORIES = ['dark_gym', 'bright_gym', 'outdoor', 'studio', 'textures'] as const;
export const BACKGROUND_KINDS = ['library', 'cover', 'gradient', 'solid'] as const;
export const PHOTO_OVERLAYS = ['none', 'dark', 'light', 'tint'] as const;
export const WEBSITE_FONTS = ['editorial', 'modern', 'sporty', 'rounded'] as const;
export const WEBSITE_CORNERS = ['sharp', 'soft', 'round'] as const;
export const WEBSITE_DENSITIES = ['compact', 'airy'] as const;
export const PUBLIC_SECTIONS = ['results', 'about', 'offers', 'testimonials', 'coaching', 'services', 'gallery', 'questions'] as const;

export type HeroLayout = (typeof HERO_LAYOUTS)[number];
export type PublicSection = (typeof PUBLIC_SECTIONS)[number];
export type PhotoOverlay = (typeof PHOTO_OVERLAYS)[number];
export type PhotoEffects = { overlay: PhotoOverlay; strength: number; blur: number; grain: boolean };
export type WebsiteBackground =
  | ({ kind: 'library'; photo: string } & PhotoEffects)
  | ({ kind: 'cover'; x: number; y: number } & PhotoEffects)
  | { kind: 'gradient'; preset: number; from?: string; to?: string }
  | { kind: 'solid'; color: string };

export type WebsitePresentation = {
  layout?: HeroLayout;
  background?: WebsiteBackground;
  final_background?: WebsiteBackground;
  promise?: string;
  rating?: string;
  accent?: string;
  font?: (typeof WEBSITE_FONTS)[number];
  corner?: (typeof WEBSITE_CORNERS)[number];
  density?: (typeof WEBSITE_DENSITIES)[number];
  sections?: { id: PublicSection; visible: boolean }[];
  about_photo?: string;
  gallery?: string[];
  faq?: { question: string; answer: string }[];
};

export type BackgroundPhoto = {
  id: string;
  category: (typeof BACKGROUND_CATEGORIES)[number];
  photographer: string;
  source: string;
  alt: string;
  placeholder: string;
  luminance: number[];
};

export const COACH_BACKGROUND_BUCKET = 'coach-website-backgrounds';
export const COACH_BACKGROUND_WIDTHS = [828, 1440, 2560] as const;
export const DEFAULT_PHOTO_EFFECTS: PhotoEffects = { overlay: 'dark', strength: 25, blur: 0, grain: false };
export const DEFAULT_GRADIENT: WebsiteBackground = { kind: 'gradient', preset: 0 };
export const GRADIENT_PRESETS = [0, 1, 2, 3, 4, 5, 6, 7, 8] as const;
export const DEFAULT_SECTION_ORDER = PUBLIC_SECTIONS.map((id) => ({ id, visible: true }));

export function validHex(value?: string) {
  return /^#[a-f\d]{6}$/i.test(value ?? '');
}

export function backgroundAssetPath(id: string, width: (typeof COACH_BACKGROUND_WIDTHS)[number]) {
  return /^[a-z0-9-]+$/.test(id) ? `${id}/${width}.webp` : '';
}

export function backgroundAssetUrl(origin: string | undefined, id: string, width: (typeof COACH_BACKGROUND_WIDTHS)[number]) {
  const path = backgroundAssetPath(id, width);
  return origin && path ? `${origin.replace(/\/+$/, '')}/storage/v1/object/public/${COACH_BACKGROUND_BUCKET}/${path}` : '';
}

export function orderedSections(preferences: WebsitePresentation['sections']) {
  const saved = new Map((preferences ?? []).filter(({ id }) => PUBLIC_SECTIONS.includes(id)).map((item) => [item.id, item]));
  for (const section of DEFAULT_SECTION_ORDER) if (!saved.has(section.id)) saved.set(section.id, section);
  return [...saved.values()];
}

export function initials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  return [words[0], words.length > 1 ? words.at(-1) : ''].map((word) => Array.from(word ?? '')[0] ?? '').join('').toLocaleUpperCase() || 'W';
}

function linear(value: number) {
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

export function rgbLuminance(r: number, g: number, b: number) {
  return 0.2126 * linear(r / 255) + 0.7152 * linear(g / 255) + 0.0722 * linear(b / 255);
}

export function hexLuminance(hex: string) {
  const value = validHex(hex) ? hex : '#000000';
  return rgbLuminance(...([1, 3, 5].map((offset) => Number.parseInt(value.slice(offset, offset + 2), 16)) as [number, number, number]));
}

export function readableInk(luminance: number) {
  return luminance > 0.179 ? '#000000' : '#ffffff';
}

export function contrastRatio(a: string, b: string) {
  const x = hexLuminance(a);
  const y = hexLuminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

export function heroGradient(background: Extract<WebsiteBackground, { kind: 'gradient' }>, base: string, accent: string) {
  if (background.preset === -1 && validHex(background.from) && validHex(background.to)) {
    return `linear-gradient(125deg, ${background.from}, ${background.to})`;
  }
  const tint = `color-mix(in srgb, ${base} 60%, ${accent})`;
  return [
    `radial-gradient(ellipse at 86% 20%, ${tint}, transparent 67%), ${base}`,
    `linear-gradient(125deg, ${base}, ${tint})`,
    `radial-gradient(ellipse at 15% 16%, ${tint}, transparent 66%), ${base}`,
    `linear-gradient(155deg, ${tint}, ${base} 68%)`,
    `radial-gradient(ellipse at 79% 74%, ${tint}, transparent 77%), ${base}`,
    `linear-gradient(32deg, ${base} 28%, ${tint})`,
    `radial-gradient(ellipse at 93% 7%, ${tint}, transparent 55%), radial-gradient(ellipse at 9% 92%, ${tint}, ${base} 70%)`,
    `linear-gradient(90deg, ${base}, ${tint}, ${base})`,
    `radial-gradient(ellipse at 50% 0%, ${tint}, transparent 75%), ${base}`,
  ][background.preset] ?? `linear-gradient(125deg, ${base}, ${tint})`;
}
