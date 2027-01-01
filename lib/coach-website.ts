import type { CoachWebsiteDesign } from "./coach-website-theme";
import type { IntakeForm } from "./coach-intake-schema";
import type { WebsitePresentation } from "./coach-website-presentation";

export const coachSlug = /^(?=.{3,48}$)[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const coachAsset = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/;
export const previewToken = /^[a-f0-9]{64}$/;
export const previewCookie = "wings_coach_preview";
export const noStore = "private, no-store, max-age=0, must-revalidate";

export const contactTypes = ["instagram", "tiktok", "youtube", "facebook", "website", "email", "whatsapp"] as const;
export type CoachContact = typeof contactTypes[number];
export const coachLocales = ["en", "ro", "it", "de", "fr", "es"] as const;
export type CoachLocale = typeof coachLocales[number];
export type CoachMedia = { before: string; after: string; title?: string; description?: string; duration?: string; results?: string };
export type CoachOffer = { id?: string; name: string; description?: string; services: string[]; period?: string; priceAmount?: number; currency?: string };
export type CoachPageData = {
  intake_form?: IntakeForm;
  branding: { name: string; headline: string; slug: string; color?: string; photo?: string; cover?: string; logo?: string };
  about: Partial<Record<"summary" | "story" | "motivation" | "philosophy" | "principles" | "difference" | "approach", string>>;
  experience: Partial<Record<"years" | "clients" | "certifications" | "qualifications" | "achievements" | "awards", string>>;
  specializations: string[];
  specializationLabels: Record<string, string>;
  coaching: { modes: string[]; country?: string; city?: string; languages: string[]; clients: string[]; services: string[]; availability?: string; gender?: string };
  transformations: CoachMedia[];
  testimonials: { name: string; text: string; photo?: string }[];
  packages: CoachOffer[];
  contact: Partial<Record<CoachContact, string>>;
  primaryContact: CoachContact | "";
  locale: CoachLocale;
  design?: CoachWebsiteDesign;
  presentation?: WebsitePresentation;
};
export type CoachSite = { slug: string; payload: CoachPageData; indexable: boolean; publishedAt: string; intakeRevision?: number };

const socialHosts: Partial<Record<CoachContact, string[]>> = {
  instagram: ["instagram.com"], tiktok: ["tiktok.com"], youtube: ["youtube.com", "youtu.be"], facebook: ["facebook.com", "fb.com"],
};
export function coachContactHref(kind: CoachContact, raw?: string) {
  const value = raw?.trim();
  if (!value || value.length > 300 || /[\s\\<>"']/.test(value)) return null;
  if (kind === "email") return /^[a-z0-9_.+\-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(value) ? "mailto:" + value : null;
  if (kind === "whatsapp") return /^\+[1-9][0-9]{6,14}$/.test(value) ? "https://wa.me/" + value.slice(1) : null;
  if (!/^https:\/\//i.test(value)) return null;
  try {
    const url = new URL(value);
    const hosts = socialHosts[kind];
    if (url.username || url.password || !/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(url.hostname)) return null;
    if (hosts && (url.port || !hosts.some((host) => url.hostname === host || url.hostname.endsWith("." + host)))) return null;
    if (kind === "instagram") {
      url.search = "";
      url.hash = "";
    }
    return url.href;
  } catch {
    return null;
  }
}

export function mediaHref(id?: string, preview = false) {
  return id && coachAsset.test(id) ? (preview ? "/coach/preview/media/" : "/coach/media/") + id : null;
}

export function coachAccent(value?: string) {
  const color = value && /^#[a-f0-9]{6}$/i.test(value) ? value : "#b9f5d0";
  const [r, g, b] = [1, 3, 5].map((index) => {
    const srgb = parseInt(color.slice(index, index + 2), 16) / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return { color, ink: luminance > 0.179 ? "#000000" : "#ffffff" };
}

export function displayCoachPrice(offer: CoachOffer, locale: CoachLocale) {
  if (!Number.isSafeInteger(offer.priceAmount) || offer.priceAmount == null || offer.priceAmount < 0 || !/^[A-Z]{3}$/.test(offer.currency ?? "")) return null;
  try {
    return new Intl.NumberFormat(locale, { style: "currency", currency: offer.currency }).format(offer.priceAmount / 100);
  } catch {
    return null;
  }
}
