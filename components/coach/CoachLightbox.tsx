"use client";

import { useRef, useState } from "react";
import styles from "./coach.module.css";

type Frame = { src: string; alt: string; label: string };

export default function CoachLightbox({ frames, closeLabel, compareLabel }: { frames: [Frame, Frame]; closeLabel: string; compareLabel: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Frame | null>(null);
  const [split, setSplit] = useState(50);
  return <>
    <figure className={styles.beforeAfter}>
      {/* Published media must keep its revocable URL. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={frames[0].src} alt={frames[0].alt} loading="lazy" decoding="async" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={frames[1].src} alt={frames[1].alt} loading="lazy" decoding="async"
        style={{ clipPath: `inset(0 0 0 ${split}%)` }} />
      <span className={styles.beforeAfterHandle} aria-hidden="true" style={{ left: `${split}%` }}>↔</span>
      <input type="range" min={0} max={100} value={split} aria-label={compareLabel}
        onChange={(event) => setSplit(event.target.valueAsNumber)} />
    </figure>
    <div className={styles.comparison}>
      {frames.map((frame) => <figure key={frame.label}>
        <figcaption>
          <button type="button" aria-label={frame.alt} onClick={() => {
            setActive(frame);
            dialog.current?.showModal();
          }}>{frame.label} <span aria-hidden="true">↗︎</span></button>
        </figcaption>
      </figure>)}
    </div>
    <dialog ref={dialog} className={styles.lightbox} aria-label={active?.alt ?? closeLabel} onClose={() => setActive(null)}
      onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <button type="button" className={styles.close} aria-label={closeLabel} onClick={() => dialog.current?.close()} autoFocus>×</button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {active && <img src={active.src} alt={active.alt} />}
    </dialog>
  </>;
}
