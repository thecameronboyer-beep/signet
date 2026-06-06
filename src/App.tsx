import { useEffect, useMemo, useState } from "react";
import { BookOpen, Layers, PenTool, Settings } from "lucide-react";
import { AppShell } from "./components/AppShell";
import { BottomNav } from "./components/BottomNav";
import { LibraryView } from "./views/LibraryView";
import { SettingsView } from "./views/SettingsView";
import { journalProjects, libraryItems, quillPages } from "./data/mockData";
import type { AppView, QuillPage } from "./types";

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

export default function App() {
  const [view, setView] = useState<AppView>("library");
  const [pages] = useState<QuillPage[]>(loadPages);
  const [selectedPageId, setSelectedPageId] = useState(pages[0]?.id ?? "");

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(pages));
  }, [pages]);

  const selectedPage = useMemo(
    () => pages.find((page) => page.id === selectedPageId) ?? pages[0],
    [pages, selectedPageId],
  );

  function openQuillApp() {
    window.location.assign("./quill.html");
  }

  function openJournalLabApp(pageId?: string) {
    const params = new URLSearchParams({ tool: "compilation" });

    if (pageId) {
      params.set("pageId", pageId);
    }

    window.location.assign(`./journal-lab.html?${params.toString()}`);
  }

  function handleNavChange(nextView: AppView) {
    if (nextView === "journal") {
      openJournalLabApp();
      return;
    }

    if (nextView === "quill") {
      openQuillApp();
      return;
    }

    setView(nextView);
  }

  function openPage(pageId: string) {
    setSelectedPageId(pageId);
    openJournalLabApp(pageId);
  }

  const activeView = (() => {
    if (view === "settings") {
      return <SettingsView />;
    }

    return (
      <LibraryView
        items={libraryItems}
        projects={journalProjects}
        pages={pages}
        selectedPageId={selectedPage?.id}
        onOpenJournal={openJournalLabApp}
        onOpenPage={openPage}
      />
    );
  })();

  return (
    <AppShell onHome={() => setView("library")}>
      {activeView}
      <BottomNav items={navItems} activeView={view} onChange={handleNavChange} />
    </AppShell>
  );
}
