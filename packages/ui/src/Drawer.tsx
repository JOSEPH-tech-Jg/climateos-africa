"use client";

import type { ReactNode } from "react";
import { Button } from "./Button";

export function Drawer({
  open,
  title,
  children,
  onClose,
}: {
  open: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <div className="cos-drawer-back" role="presentation" onClick={onClose}>
      <aside className="cos-drawer" onClick={(event) => event.stopPropagation()}>
        <div className="cos-row" style={{ justifyContent: "space-between" }}>
          <h2 style={{ margin: 0 }}>{title}</h2>
          <Button variant="ghost" onClick={onClose}>Close</Button>
        </div>
        <div style={{ marginTop: 16 }}>{children}</div>
      </aside>
    </div>
  );
}
