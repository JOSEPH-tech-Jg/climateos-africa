"use client";

export type Moment = "now" | "rain" | "harvest" | "next";

export interface ScenePin {
  id: string;
  label: string;
  x: number;
  y: number;
  color?: string;
}

const HILL_BACK =
  "M0,560 C 220,470 400,520 650,500 C 900,480 1120,430 1440,505 L1440,900 L0,900 Z";
const HILL_MID =
  "M0,660 C 250,565 500,650 760,615 C 1010,582 1230,630 1440,600 L1440,900 L0,900 Z";
const HILL_FRONT =
  "M0,770 C 300,690 560,790 880,740 C 1120,702 1300,770 1440,742 L1440,900 L0,900 Z";

/**
 * The Living Land backdrop: layered sky, sun/moon, three hills, one acacia
 * and a data-driven pin layer. Purely decorative (aria-hidden) — all meaning
 * is repeated as text in the moment panel.
 */
export function LivingLand({
  moment = "now",
  pins,
  className,
}: {
  moment?: Moment;
  pins?: ScenePin[];
  className?: string;
}) {
  return (
    <div
      className={["relative h-full w-full overflow-hidden", className]
        .filter(Boolean)
        .join(" ")}
      data-moment={moment}
    >
      {/* Sky */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(160deg, var(--scene-sky-start) 0%, var(--scene-sky-mid) 52%, var(--scene-sky-end) 100%)",
          transition: "background 700ms ease",
        }}
      />

      {/* Sun / moon */}
      <div
        className="absolute z-[1] rounded-full"
        aria-hidden="true"
        style={{
          left: "var(--sun-x)",
          top: "var(--sun-y)",
          width: "var(--sun-size)",
          height: "var(--sun-size)",
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(circle at 32% 30%, #FFFFFF 0%, var(--scene-sun) 58%, var(--scene-sun) 100%)",
          boxShadow: "0 0 90px 24px rgba(255, 226, 168, 0.28)",
          opacity: 0.95,
          transition: "all 700ms ease",
        }}
      >
        {moment === "next" && (
          <span
            className="absolute rounded-full"
            style={{
              width: "18%",
              height: "18%",
              left: "26%",
              top: "22%",
              background: "rgba(27, 16, 48, 0.18)",
            }}
          />
        )}
      </div>

      {/* Hills, tree and rain */}
      <svg
        className="absolute inset-0 z-[2] h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
        focusable="false"
      >
        <path d={HILL_BACK} fill="var(--scene-hill-3)" opacity="0.9" />
        <path d={HILL_MID} fill="var(--scene-hill-2)" opacity="0.94" />
        <path d={HILL_FRONT} fill="var(--scene-hill-1)" />

        {/* Acacia tree on the middle hill */}
        <g fill="var(--scene-tree)" opacity="0.96">
          <path d="M1032 642 L1039 548 L1047 548 L1054 642 Z" />
          <path d="M975 556 C 995 522 1020 508 1048 508 C 1076 508 1102 522 1120 556 C 1092 566 1068 561 1048 552 C 1026 561 1002 566 975 556 Z" />
          <path d="M998 528 C 1014 500 1030 490 1048 490 C 1066 490 1084 500 1098 528 C 1076 536 1060 530 1048 524 C 1034 530 1016 536 998 528 Z" />
          <path d="M920 648 C 930 618 944 606 960 606 C 976 606 992 618 1000 648 C 982 652 970 648 960 642 C 948 648 934 652 920 648 Z" opacity="0.75" />
          <path d="M956 648 L959 616 L963 616 L966 648 Z" opacity="0.75" />
        </g>

        {/* Rain streaks for the rain moment */}
        {moment === "rain" && (
          <g stroke="rgba(255,255,255,0.35)" strokeWidth="1.4" strokeLinecap="round">
            {Array.from({ length: 26 }).map((_, i) => {
              const x = 40 + ((i * 137) % 1380);
              const y = 40 + ((i * 83) % 420);
              return <line key={i} x1={x} y1={y} x2={x - 8} y2={y + 26} />;
            })}
          </g>
        )}
      </svg>

      {/* Scrims keep white text readable over every palette */}
      <div className="scene-scrim" aria-hidden="true" />

      {/* Contextual pins */}
      {pins && pins.length > 0 && <PinLayer pins={pins} />}
    </div>
  );
}

export function PinLayer({ pins }: { pins: ScenePin[] }) {
  return (
    <div className="pin-layer" aria-label="Map markers">
      {pins.map((pin) => (
        <button
          key={pin.id}
          type="button"
          className="pin"
          style={{
            left: `${pin.x}%`,
            top: `${pin.y}%`,
            background: pin.color || "#FFE2A8",
          }}
          aria-label={pin.label}
        >
          <span className="pin-label">{pin.label}</span>
        </button>
      ))}
    </div>
  );
}
