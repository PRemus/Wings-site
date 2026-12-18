"use client";

import { useState } from "react";
import styles from "./join.module.css";

export function JoinCode({ code, label, copy, copied }: { code: string; label: string; copy: string; copied: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className={styles.code}>
      <code aria-label={label}>{code}</code>
      <button type="button" aria-live="polite" onClick={async () => {
        try {
          await navigator.clipboard.writeText(code);
          setDone(true);
        } catch {
          setDone(false);
          const range = document.createRange();
          const element = document.querySelector<HTMLElement>("." + styles.code + " code");
          if (element) {
            range.selectNodeContents(element);
            const selection = window.getSelection();
            selection?.removeAllRanges();
            selection?.addRange(range);
          }
        }
      }}>{done ? copied : copy}</button>
    </div>
  );
}
