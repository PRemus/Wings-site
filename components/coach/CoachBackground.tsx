"use client";

import { useEffect, useRef, useState } from "react";
import catalog from "@/lib/coach-website-backgrounds.json";
import {
  backgroundAssetPath, backgroundAssetUrl, COACH_BACKGROUND_WIDTHS, DEFAULT_GRADIENT,
  hexLuminance, heroGradient, readableInk, rgbLuminance, validHex,
  type BackgroundPhoto, type WebsiteBackground,
} from "@/lib/coach-website-presentation";
import styles from "./coach.module.css";

const photos = catalog as BackgroundPhoto[];

function photoBrightness(image: HTMLImageElement, root: HTMLElement, x: number, y: number) {
  const copy = root.querySelector("[data-hero-copy]");
  const frame = root.getBoundingClientRect();
  const text = copy?.getBoundingClientRect();
  if (!text || !frame.width || !frame.height || !image.naturalWidth) return undefined;
  const scale = Math.max(frame.width / image.naturalWidth, frame.height / image.naturalHeight);
  const left = (text.left - frame.left + (image.naturalWidth * scale - frame.width) * x / 100) / scale;
  const top = (text.top - frame.top + (image.naturalHeight * scale - frame.height) * y / 100) / scale;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 16;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return undefined;
  try {
    context.drawImage(image, left, top, text.width / scale, text.height / scale, 0, 0, 16, 16);
    const data = context.getImageData(0, 0, 16, 16).data;
    const values: number[] = [];
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] > 127) values.push(rgbLuminance(data[i], data[i + 1], data[i + 2]));
    }
    return values.sort((a, b) => a - b)[Math.floor(values.length / 2)];
  } catch {
    return undefined;
  }
}

export default function CoachBackground({ background = DEFAULT_GRADIENT, cover, base, accent, priority }: {
  background?: WebsiteBackground; cover?: string | null; base: string; accent: string; priority?: boolean;
}) {
  const layer = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const [unavailable, setUnavailable] = useState("");
  const selected = background.kind === "library" ? photos.find(({ id }) => id === background.photo) : undefined;
  const isLibrary = Boolean(selected);
  const useHosted = !!(isLibrary && process.env.NEXT_PUBLIC_SUPABASE_URL && unavailable !== selected?.id);
  const libraryUrl = (width: (typeof COACH_BACKGROUND_WIDTHS)[number]) => selected
    ? (useHosted && backgroundAssetUrl(process.env.NEXT_PUBLIC_SUPABASE_URL, selected.id, width)) ||
      "/coach-backgrounds/" + backgroundAssetPath(selected.id, width)
    : undefined;
  const source = libraryUrl(1440) ?? (background.kind === "cover" ? cover : undefined);
  const overlay = background.kind === "library" || background.kind === "cover" ? background : undefined;
  const overlayColor = overlay?.overlay === "dark" ? "#000000" : overlay?.overlay === "light" ? "#ffffff" : accent;
  const strength = overlay?.overlay === "none" ? 0 : (overlay?.strength ?? 0) / 100;
  const x = background.kind === "cover" ? background.x : 50;
  const y = background.kind === "cover" ? background.y : 50;
  const solid = background.kind === "solid" && validHex(background.color) ? background.color : undefined;
  const gradient = background.kind === "gradient" ? background : { kind: "gradient" as const, preset: 0 };
  const fallbackBrightness = solid ? hexLuminance(solid) : selected
    ? selected.luminance.reduce((total, point) => total + point, 0) / selected.luminance.length
    : gradient.preset === -1 && gradient.from && gradient.to
      ? (hexLuminance(gradient.from) + hexLuminance(gradient.to)) / 2 : hexLuminance(base);
  const sampleInk = (level: number) => readableInk(level * (1 - strength) + hexLuminance(overlayColor) * strength);

  useEffect(() => {
    const root = layer.current?.parentElement;
    const photo = image.current;
    if (!root || !photo || !source) return;
    const refresh = () => {
      const sample = photoBrightness(photo, root, x, y);
      if (sample === undefined) return;
      const ink = readableInk(sample * (1 - strength) + hexLuminance(overlayColor) * strength);
      root.style.setProperty("--coach-background-ink", ink);
      root.style.setProperty("--coach-background-panel", ink === "#ffffff" ? "rgb(0 0 0 / .74)" : "rgb(255 255 255 / .82)");
    };
    const observer = new ResizeObserver(refresh);
    observer.observe(root);
    photo.addEventListener("load", refresh);
    if (photo.complete) refresh();
    return () => {
      observer.disconnect();
      photo.removeEventListener("load", refresh);
      root.style.removeProperty("--coach-background-ink");
      root.style.removeProperty("--coach-background-panel");
    };
  }, [source, x, y, strength, overlayColor]);

  return <div ref={layer} aria-hidden="true" className={styles.heroBackdrop}
    data-ink={sampleInk(fallbackBrightness) === "#000000" ? "dark" : "light"} data-solid={Boolean(solid)}
    style={{ background: solid ?? heroGradient(gradient, base, accent) }}>
    {selected && <div className={styles.heroPlaceholder} style={{ backgroundImage: `url("${selected.placeholder}")` }} />}
    {source && // eslint-disable-next-line @next/next/no-img-element
      <img ref={image} alt="" src={source} crossOrigin={useHosted ? "anonymous" : undefined}
        srcSet={isLibrary ? COACH_BACKGROUND_WIDTHS.map((width) => `${libraryUrl(width)} ${width}w`).join(", ") : undefined}
        sizes={isLibrary ? "(max-width: 760px) 100vw, min(96vw, 1232px)" : undefined}
        loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async"
        className={styles.heroBackdropImage}
        onError={() => { if (selected && useHosted) setUnavailable(selected.id); }}
        style={{ objectPosition: `${x}% ${y}%`, filter: overlay?.blur ? `blur(${overlay.blur}px)` : undefined }} />}
    {source && strength > 0 && <div className={styles.heroOverlay} style={{ backgroundColor: overlayColor, opacity: strength }} />}
    {source && overlay?.grain && <div className={styles.heroGrain} />}
  </div>;
}
