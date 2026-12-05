"use client";

import { useState } from "react";
import { Button } from "@climateos/ui";
import { heatPoints } from "./geography";
import { mountMapbox, SchematicMap } from "./SchematicMap";

export function ClimateMap() {
  const [message, setMessage] = useState("Schematic operating picture. Satellite imagery loads when a Mapbox token is set.");

  return (
    <div>
      <SchematicMap points={heatPoints} caption="Climate situation — East Africa" />
      <div className="cos-row" style={{ marginTop: 10 }}>
        <Button
          onClick={async () => {
            const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN ?? "";
            const host = document.getElementById("mapbox-host");
            if (!host) return;
            try {
              await mountMapbox(host, token);
              setMessage("Mapbox satellite style mounted.");
            } catch (error) {
              setMessage(error instanceof Error ? error.message : "Mapbox unavailable");
            }
          }}
        >
          Load satellite imagery
        </Button>
        <span className="cos-muted" style={{ fontSize: 12 }}>{message}</span>
      </div>
      <div id="mapbox-host" style={{ height: message.startsWith("Mapbox satellite") ? 320 : 0 }} />
    </div>
  );
}
