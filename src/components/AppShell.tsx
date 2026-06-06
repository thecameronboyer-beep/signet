import type { ReactNode } from "react";

interface AppShellProps {
  children: ReactNode;
  onHome: () => void;
}

export function AppShell({ children, onHome }: AppShellProps) {
  return (
    <main className="app-background">
      <section className="phone-frame" aria-label="Signet And Seal app">
        <header className="top-bar">
          <button className="brand-button" type="button" onClick={onHome} aria-label="Open Library">
            <span className="seal-mark">S</span>
            <span className="brand-copy">
              <span className="brand-name">Signet And Seal</span>
              <span className="brand-context">Library</span>
            </span>
          </button>
          <button className="top-action" type="button">
            Today
          </button>
        </header>
        <div className="app-scroll">{children}</div>
      </section>
    </main>
  );
}
