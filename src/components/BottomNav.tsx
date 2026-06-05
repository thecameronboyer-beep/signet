import type { LucideIcon } from "lucide-react";
import type { AppView } from "../types";

interface BottomNavItem {
  view: AppView;
  label: string;
  icon: LucideIcon;
}

interface BottomNavProps {
  items: BottomNavItem[];
  activeView: AppView;
  onChange: (view: AppView) => void;
}

export function BottomNav({ items, activeView, onChange }: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="Primary views">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeView === item.view;

        return (
          <button
            className={isActive ? "nav-item active" : "nav-item"}
            key={item.view}
            type="button"
            onClick={() => onChange(item.view)}
          >
            <Icon aria-hidden="true" size={20} strokeWidth={2.2} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
