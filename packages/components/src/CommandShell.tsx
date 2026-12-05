import type { ReactNode } from "react";
import { Navbar, Sidebar, type NavItem } from "@climateos/ui";

export function CommandShell({
  title,
  subtitle,
  nav,
  active,
  actions,
  children,
}: {
  title: string;
  subtitle: string;
  nav: NavItem[];
  active: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="cos-shell">
      <Sidebar title="ClimateOS" subtitle="Africa" items={nav} active={active} />
      <div className="cos-main">
        <Navbar title={title} subtitle={subtitle} actions={actions} />
        <div className="cos-content">{children}</div>
      </div>
    </div>
  );
}
