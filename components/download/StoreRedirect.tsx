"use client";

import { useEffect, useRef } from "react";
import { downloadStore, DOWNLOAD_IOS_URL } from "@/lib/download";

export default function StoreRedirect({ androidUrl }: { androidUrl: string }) {
  const attempted = useRef(false);
  useEffect(() => {
    if (attempted.current) return;
    attempted.current = true;
    const store = downloadStore(navigator);
    if (!store) return;
    try {
      window.location.replace(store === "ios" ? DOWNLOAD_IOS_URL : androidUrl);
    } catch {
      // Some in-app browsers block automatic navigation; the real links remain.
    }
  }, [androidUrl]);
  return null;
}
