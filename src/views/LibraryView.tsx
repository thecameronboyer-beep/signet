import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { BookOpen, Palette, Search, Type } from "lucide-react";
import type { LibraryItem, JournalProject, QuillPage } from "../types";

type LibraryFilter = "all" | LibraryItem["kind"];
type ProjectCardStyle = CSSProperties & { "--journal-accent": string };

interface LibraryViewProps {
  items: LibraryItem[];
  projects: JournalProject[];
  pages: QuillPage[];
  selectedPageId?: string;
  onOpenJournal: () => void;
  onOpenPage: (pageId: string) => void;
}

const filterOptions: LibraryFilter[] = ["all", "journal project", "font asset", "theme"];

function itemIcon(kind: LibraryItem["kind"]) {
  if (kind === "font asset") return Type;
  if (kind === "theme") return Palette;
  return BookOpen;
}

export function LibraryView({
  items,
  projects,
  pages,
  selectedPageId,
  onOpenJournal,
  onOpenPage,
}: LibraryViewProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<LibraryFilter>("all");

  const visibleItems = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();

    return items.filter((item) => {
      const matchesQuery =
        !cleanQuery ||
        item.title.toLowerCase().includes(cleanQuery) ||
        item.description.toLowerCase().includes(cleanQuery) ||
        item.kind.toLowerCase().includes(cleanQuery);
      const matchesFilter = filter === "all" || item.kind === filter;

      return matchesQuery && matchesFilter;
    });
  }, [filter, items, query]);

  return (
    <section className="view-stack">
      <div className="view-heading">
        <p className="eyebrow">Collection</p>
        <h1>Library</h1>
        <p>
          View Journal projects, font assets, themes, and saved materials. The Library is mostly
          for browsing and returning to finished or preserved work.
        </p>
      </div>

      <div className="primary-actions">
        <label className="search-field">
          <Search aria-hidden="true" size={18} />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search Library"
          />
        </label>
        <button className="top-action compact" type="button" onClick={onOpenJournal}>
          Journal
        </button>
      </div>

      <div className="segmented-control library-filter" role="tablist" aria-label="Library filters">
        {filterOptions.map((item) => (
          <button
            key={item}
            className={filter === item ? "segment active" : "segment"}
            type="button"
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="journal-rail" aria-label="Journal projects">
        {projects.map((project) => {
          const projectPageCount = pages.filter((page) => page.projectId === project.id).length;

          return (
            <article
              className="journal-card"
              key={project.id}
              style={{ "--journal-accent": project.accent } as ProjectCardStyle}
            >
              <span className="journal-color" />
              <h2>{project.name}</h2>
              <p>{project.description}</p>
              <span>
                {projectPageCount} pages - {project.stage}
              </span>
            </article>
          );
        })}
        {projects.length === 0 && <div className="empty-state compact-empty">No Journal projects yet.</div>}
      </div>

      <div className="section-title">
        <h2>Library items</h2>
        <span>{visibleItems.length} shown</span>
      </div>

      <div className="entry-list">
        {visibleItems.map((item) => {
          const Icon = itemIcon(item.kind);

          return (
            <article className="module-card" key={item.id}>
              <span className="module-icon" style={{ color: item.accent }}>
                <Icon aria-hidden="true" size={20} />
              </span>
              <span>
                <strong>{item.title}</strong>
                <small>
                  {item.kind} - {item.updatedAt}
                </small>
                <small>{item.description}</small>
              </span>
            </article>
          );
        })}
        {visibleItems.length === 0 && (
          <div className="empty-state">
            {query.trim() || filter !== "all" ? "No Library items match this view." : "No Library items yet."}
          </div>
        )}
      </div>

      <div className="section-title">
        <h2>Recent pages</h2>
        <span>{pages.length} pages</span>
      </div>

      <div className="entry-list">
        {pages.slice(0, 3).map((page) => (
          <button
            className={page.id === selectedPageId ? "entry-card selected" : "entry-card"}
            key={page.id}
            type="button"
            onClick={() => onOpenPage(page.id)}
          >
            <span className="entry-icon">
              <BookOpen aria-hidden="true" size={18} />
            </span>
            <span className="entry-main">
              <span className="entry-meta">{page.updatedAt}</span>
              <strong>{page.title}</strong>
              <span>{page.excerpt}</span>
              <span className="tag-row">
                {page.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </span>
            </span>
            <span className={page.status === "draft" ? "status-pill draft" : "status-pill"}>{page.status}</span>
          </button>
        ))}
        {pages.length === 0 && <div className="empty-state">No pages yet. Create a page in Quill to begin.</div>}
      </div>
    </section>
  );
}
