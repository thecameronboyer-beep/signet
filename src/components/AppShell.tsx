import type { ReactNode } from "react";
import { SignetNav } from "./SignetNav";

interface AppShellProps {
  children: ReactNode;
  onHome: () => void;
}

export function AppShell({ children, onHome }: AppShellProps) {
  return (
    <main className="app-background">
      <section className="phone-frame" aria-label="Signet And Seal app">
        <SignetNav activeItem="signet" onSignetClick={onHome} variant="frame" />
        <div className="app-scroll">{children}</div>
      </section>
    </main>
  );
}
