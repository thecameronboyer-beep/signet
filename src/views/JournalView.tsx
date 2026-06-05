import { BookOpen, Layers, Plus } from "lucide-react";
import type { JournalProject, QuillPage } from "../types";

interface JournalViewProps {
  projects: JournalProject[];
  pages: QuillPage[];
  selectedPageId?: string;
  onCreatePage: (projectId?: string) => void;
  onOpenPage: (pageId: string) => void;
}

export function JournalView({ projects, pages, selectedPageId, onCreatePage, onOpenPage }: JournalViewProps) {
  return (
    <section className="view-stack">
      <div className="view-heading">
        <p className="eyebrow">Project assembly</p>
        <h1>Journal</h1>
        <p>
          Build projects by arranging pages created in Quill. A Journal is where pages become a
          coherent project.
        </p>
      </div>

      <button className="wide-action" type="button" onClick={() => onCreatePage()}>
        <Plus aria-hidden="true" size={19} />
        Create page in Quill
      </button>

      <div className="project-stack">
        {projects.map((project) => {
          const projectPages = pages.filter((page) => page.projectId === project.id);

          return (
            <article className="project-card" key={project.id}>
              <div className="project-card-header">
                <span className="module-icon" style={{ color: project.accent }}>
                  <Layers aria-hidden="true" size={20} />
                </span>
                <span>
                  <strong>{project.name}</strong>
                  <small>
                    {projectPages.length} pages - {project.stage}
                  </small>
                </span>
                <button
                  className="icon-button small"
                  type="button"
                  onClick={() => onCreatePage(project.id)}
                  aria-label={`New page for ${project.name}`}
                >
                  <Plus aria-hidden="true" size={17} />
                </button>
              </div>

              <p>{project.description}</p>

              <div className="entry-list compact-list">
                {projectPages.map((page) => (
                  <button
                    className={page.id === selectedPageId ? "page-row selected" : "page-row"}
                    key={page.id}
                    type="button"
                    onClick={() => onOpenPage(page.id)}
                  >
                    <BookOpen aria-hidden="true" size={17} />
                    <span>
                      <strong>{page.title}</strong>
                      <small>{page.status} - {page.updatedAt}</small>
                    </span>
                  </button>
                ))}
                {projectPages.length === 0 && (
                  <div className="empty-state compact-empty">No pages have been added to this Journal yet.</div>
                )}
              </div>
            </article>
          );
        })}
        {projects.length === 0 && <div className="empty-state">No Journal projects yet.</div>}
      </div>
    </section>
  );
}
