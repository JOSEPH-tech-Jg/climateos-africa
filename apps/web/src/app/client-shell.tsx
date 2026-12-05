"use client";

export function ClientShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Skip to main content — WCAG 2.4.1 */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      {children}
    </>
  );
}
