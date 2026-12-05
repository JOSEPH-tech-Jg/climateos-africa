"use client";

import { useCallback, useEffect, useState } from "react";
import type { Moment } from "@/components/LivingLand";

export const MOMENTS: Moment[] = ["now", "rain", "harvest", "next"];

export const MOMENT_META: Record<
  Moment,
  { label: string; subtitle: string; announcement: string }
> = {
  now: {
    label: "Now",
    subtitle: "5 Dec · dry",
    announcement: "Dry season. Rain is holding.",
  },
  rain: {
    label: "In 2 weeks",
    subtitle: "19 Dec · rain",
    announcement: "Rain is coming in two weeks.",
  },
  harvest: {
    label: "Harvest",
    subtitle: "Jan · yield",
    announcement: "Harvest season. Buyers are active.",
  },
  next: {
    label: "Next season",
    subtitle: "Mar · plan",
    announcement: "Next season. Time to plan and renew.",
  },
};

/**
 * Keeps the selected season in React state and in the URL (?moment=rain),
 * without needing a Suspense boundary around useSearchParams.
 */
export function useSeasonMoment(initial: Moment = "now") {
  const [moment, setMoment] = useState<Moment>(initial);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      const value = url.searchParams.get("moment") as Moment | null;
      if (value && MOMENTS.includes(value)) {
        setMoment(value);
      }
    } catch {
      /* ignore malformed URLs */
    }
  }, []);

  const select = useCallback((next: Moment) => {
    setMoment(next);
    setAnnouncement(
      `Season changed to ${MOMENT_META[next].label}. ${MOMENT_META[next].announcement}`,
    );
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("moment", next);
      window.history.replaceState({}, "", url);
    } catch {
      /* ignore */
    }
  }, []);

  return { moment, select, announcement, meta: MOMENT_META[moment] };
}
