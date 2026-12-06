"use client";

import { useEffect } from "react";
import { toast } from "sonner";
import { flushQueue } from "@/lib/offline-queue";

export function PwaRegister() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    let cancelled = false;

    const sync = async () => {
      const flushed = await flushQueue();
      if (!cancelled && flushed > 0) {
        toast.success(
          `${flushed} saved ${flushed === 1 ? "change" : "changes"} synced.`,
        );
      }
    };

    void sync();
    window.addEventListener("online", sync);

    let removeLoad: (() => void) | undefined;
    if (
      "serviceWorker" in navigator &&
      process.env.NODE_ENV === "production"
    ) {
      const register = () => {
        navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => undefined);
      };
      if (document.readyState === "complete") register();
      else {
        window.addEventListener("load", register, { once: true });
        removeLoad = () => window.removeEventListener("load", register);
      }
    }

    return () => {
      cancelled = true;
      window.removeEventListener("online", sync);
      removeLoad?.();
    };
  }, []);

  return null;
}
