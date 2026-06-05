import { ArrowLeft, Check, Save } from "lucide-react";
import type { JournalProject, QuillPage } from "../types";

interface QuillViewProps {
  page?: QuillPage;
  projects: JournalProject[];
  onBack: () => void;
  onChange: (update: Partial<Pick<QuillPage, "title" | "body" | "status">>) => void;
}

export function QuillView({ page, projects, onBack, onChange }: QuillViewProps) {
  if (!page) {
    return (
      <section className="view-stack">
        <button className="text-button" type="button" onClick={onBack}>
          <ArrowLeft aria-hidden="true" size={18} />
          Journal
        </button>
        <div className="empty-state">No page selected.</div>
      </section>
    );
  }

  const project = projects.find((item) => item.id === page.projectId);

  return (
    <section className="view-stack editor-view">
      <button className="text-button" type="button" onClick={onBack}>
        <ArrowLeft aria-hidden="true" size={18} />
        Journal
      </button>

      <div className="editor-meta-card">
        <span className="seal-dot">Q</span>
        <span>
          <strong>Quill page</strong>
          <small>
            {project?.name ?? "Journal project"} - {page.updatedAt}
          </small>
        </span>
        <span className={page.status === "draft" ? "status-pill draft" : "status-pill"}>{page.status}</span>
      </div>

      <label className="field-label">
        Page title
        <input
          className="title-input"
          value={page.title}
          onChange={(event) => onChange({ title: event.target.value, status: "draft" })}
        />
      </label>

      <label className="field-label">
        Page writing
        <textarea
          className="body-input"
          value={page.body}
          onChange={(event) => onChange({ body: event.target.value, status: "draft" })}
          placeholder="Write the page here. Quill is where writing happens."
        />
      </label>

      <div className="editor-actions">
        <button className="text-button" type="button" onClick={() => onChange({ status: "draft" })}>
          <Save aria-hidden="true" size={18} />
          Keep draft
        </button>
        <button className="solid-button" type="button" onClick={() => onChange({ status: "saved" })}>
          <Check aria-hidden="true" size={18} />
          Save page
        </button>
      </div>

      <div className="tag-row editor-tags">
        {page.tags.map((tag) => (
          <span className="tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>
    </section>
  );
}
