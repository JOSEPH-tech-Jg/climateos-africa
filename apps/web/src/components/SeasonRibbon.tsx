"use client";

import type { Moment } from "@/components/LivingLand";
import { MOMENT_META, MOMENTS } from "@/lib/use-season-moment";

export type { Moment } from "@/components/LivingLand";

/**
 * Bottom season ribbon — the primary navigation. Four radio stops that drive
 * the scene palette, the moment panel and the URL (?moment=rain).
 */
export function SeasonRibbon({
  moment = "now",
  onChange,
}: {
  moment?: Moment;
  onChange?: (m: Moment) => void;
}) {
  return (
    <nav className="season-ribbon" aria-label="Season navigation">
      {MOMENTS.map((m) => {
        const info = MOMENT_META[m];
        return (
          <label key={m} className="season-stop">
            <input
              type="radio"
              name="season-moment"
              value={m}
              checked={m === moment}
              onChange={() => onChange?.(m)}
            />
            <span className="label">{info.label}</span>
            <span className="sub">{info.subtitle}</span>
          </label>
        );
      })}
    </nav>
  );
}
