"use client";

import type { Moment } from "@/components/LivingLand";
import { AdvicePlayer } from "@/components/OfflineStatus";

export interface MomentPanelCard {
  eyebrow: string;
  title: string;
  body: string;
  action?: { label: string; onClick: () => void };
}

export function MomentPanel({
  eyebrow,
  headline,
  explanation,
  cards,
}: {
  moment?: Moment;
  eyebrow: string;
  headline: string;
  explanation: string;
  cards: MomentPanelCard[];
}) {
  return (
    <div className="moment-panel">
      <div className="min-w-0">
        <span className="eyebrow">
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full bg-[#FFE2A8]"
          />
          {eyebrow}
        </span>
        <h1 className="headline-display">{headline}</h1>
        <p className="explanation">{explanation}</p>
      </div>

      <div className="card-stack">
        {cards.map((card) => (
          <article key={card.title} className="glass-card">
            <span className="eyebrow">{card.eyebrow}</span>
            <h2 className="title">{card.title}</h2>
            <p className="body">{card.body}</p>
            <div className="flex flex-wrap items-center gap-2">
              {card.action && (
                <button
                  type="button"
                  className="pill-btn primary"
                  onClick={card.action.onClick}
                >
                  {card.action.label}
                </button>
              )}
              <AdvicePlayer
                text={`${card.title}. ${card.body}`}
                lang="sw"
                label="Hear it in Kiswahili"
                compact
              />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
