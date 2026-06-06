import { BookOpen, Library, MessageSquare, PenTool, Smartphone } from "lucide-react";

const systemAreas = [
  {
    name: "Quill",
    description: "Writing, handwriting, page creation, rendering, Seals, and font tools.",
    icon: PenTool,
  },
  {
    name: "Journal Lab",
    description: "Integrated project assembly: organize imported Quill pages into Journal books.",
    icon: BookOpen,
  },
  {
    name: "Library",
    description: "Mostly-viewing collection for Journal projects, font assets, themes, and saved materials.",
    icon: Library,
  },
  {
    name: "Correspondence",
    description: "Future thoughtful sharing for selected pages or projects, not a chat-first surface.",
    icon: MessageSquare,
  },
  {
    name: "Capacitor Android",
    description: "Future wrapper path after the React app stabilizes.",
    icon: Smartphone,
  },
];

export function SettingsView() {
  return (
    <section className="view-stack">
      <div className="view-heading">
        <p className="eyebrow">Local-first setup</p>
        <h1>Settings</h1>
        <p>Early app preferences and module readiness for the Signet And Seal umbrella app.</p>
      </div>

      <div className="settings-panel">
        <div>
          <span className="setting-label">Storage</span>
          <strong>Local browser storage</strong>
        </div>
        <div>
          <span className="setting-label">Backend</span>
          <strong>None yet</strong>
        </div>
        <div>
          <span className="setting-label">Authentication</span>
          <strong>None yet</strong>
        </div>
      </div>

      <div className="section-title">
        <h2>System areas</h2>
        <span>ready</span>
      </div>

      <div className="module-list">
        {systemAreas.map((module) => {
          const Icon = module.icon;

          return (
            <article className="module-card" key={module.name}>
              <span className="module-icon">
                <Icon aria-hidden="true" size={20} />
              </span>
              <span>
                <strong>{module.name}</strong>
                <small>{module.description}</small>
              </span>
            </article>
          );
        })}
      </div>
    </section>
  );
}
