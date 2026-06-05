import { useEffect, useMemo, useState } from "react";
import { BookOpen, Layers, PenTool, Settings } from "lucide-react";
import { AppShell } from "./components/AppShell";
import { BottomNav } from "./components/BottomNav";
import { LibraryView } from "./views/LibraryView";
import { JournalView } from "./views/JournalView";
import { QuillView } from "./views/QuillView";
import { SettingsView } from "./views/SettingsView";
import { journalProjects, libraryItems, quillPages } from "./data/mockData";
import type { AppView, PageStatus, QuillPage } from "./types";

const storageKey = "signet.quillPages.v3";

const navItems = [
  { view: "library" as const, label: "Library", icon: BookOpen },
  { view: "journal" as const, label: "Journal", icon: Layers },
  { view: "quill" as const, label: "Quill", icon: PenTool },
  { view: "settings" as const, label: "Settings", icon: Settings },
];

function loadPages(): QuillPage[] {
  const stored = window.localStorage.getItem(storageKey);

  if (!stored) {
    return quillPages;
  }

  try {
    return JSON.parse(stored) as QuillPage[];
  } catch {
    return quillPages;
  }
}

function createBlankPage(projectId = "unsorted-pages"): QuillPage {
  return {
    id: `page-${Date.now()}`,
    projectId,
    title: "Untitled Page",
    excerpt: "A new page created in Quill.",
    body: "",
    status: "draft",
    updatedAt: "Just now",
    tags: ["draft"],
  };
}

export default function App() {
  const [view, setView] = useState<AppView>("library");
  const [pages, setPages] = useState<QuillPage[]>(loadPages);
  const [selectedPageId, setSelectedPageId] = useState(pages[0]?.id ?? "");

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(pages));
  }, [pages]);

  const selectedPage = useMemo(
    () => pages.find((page) => page.id === selectedPageId) ?? pages[0],
    [pages, selectedPageId],
  );

  function openPage(pageId: string) {
    setSelectedPageId(pageId);
    setView("quill");
  }

  function createPage(projectId?: string) {
    const page = createBlankPage(projectId);
    setPages((current) => [page, ...current]);
    setSelectedPageId(page.id);
    setView("quill");
  }

  function updateSelectedPage(update: Partial<Pick<QuillPage, "title" | "body" | "status">>) {
    setPages((current) =>
      current.map((page) => {
        if (page.id !== selectedPage?.id) {
          return page;
        }

        const nextStatus: PageStatus = update.status ?? page.status;
        const nextTitle = update.title ?? page.title;
        const nextBody = update.body ?? page.body;

        return {
          ...page,
          ...update,
          title: nextTitle,
          body: nextBody,
          status: nextStatus,
          excerpt: nextBody.trim().slice(0, 140) || page.excerpt,
          updatedAt: "Just now",
        };
      }),
    );
  }

  const activeView = (() => {
    if (view === "quill") {
      return (
        <QuillView
          page={selectedPage}
          projects={journalProjects}
          onBack={() => setView("journal")}
          onChange={updateSelectedPage}
        />
      );
    }

    if (view === "journal") {
      return (
        <JournalView
          projects={journalProjects}
          pages={pages}
          selectedPageId={selectedPage?.id}
          onCreatePage={createPage}
          onOpenPage={openPage}
        />
      );
    }

    if (view === "settings") {
      return <SettingsView />;
    }

    return (
      <LibraryView
        items={libraryItems}
        projects={journalProjects}
        pages={pages}
        selectedPageId={selectedPage?.id}
        onOpenJournal={() => setView("journal")}
        onOpenPage={openPage}
      />
    );
  })();

  return (
    <AppShell onHome={() => setView("library")}>
      {activeView}
      <BottomNav items={navItems} activeView={view} onChange={setView} />
    </AppShell>
  );
}
