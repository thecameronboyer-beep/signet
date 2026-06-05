export const journalLabSchemaVersion = 1;

export type JournalLabSchemaVersion = typeof journalLabSchemaVersion;

export type JournalSelectionKind = "book" | "section" | "chapter" | "page" | "importedPage";

export type ImportedQuillPage = {
  id: string;
  title: string;
  sourceFilename: string;
  mimeType: string;
  width: number;
  height: number;
  textContent: string;
  importedAt: string;
};

export type JournalPagePlacement = {
  id: string;
  importedPageId: string;
  title: string;
  addedAt: string;
};

export type JournalChapter = {
  id: string;
  title: string;
  pages: JournalPagePlacement[];
};

export type JournalSection = {
  id: string;
  title: string;
  chapters: JournalChapter[];
};

export type JournalBook = {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  sections: JournalSection[];
};

export type JournalLabStateV1 = {
  app: "journal-lab";
  schemaVersion: JournalLabSchemaVersion;
  activeBookId: string;
  activeSectionId: string;
  activeChapterId: string;
  activePlacementId: string;
  activeImportedPageId: string;
  books: JournalBook[];
  importedPages: ImportedQuillPage[];
};

export type JournalPlacementContext = {
  book: JournalBook;
  section: JournalSection;
  chapter: JournalChapter;
  placement: JournalPagePlacement;
  sectionIndex: number;
  chapterIndex: number;
  placementIndex: number;
};

export type JournalChapterContext = {
  book: JournalBook;
  section: JournalSection;
  chapter: JournalChapter;
  sectionIndex: number;
  chapterIndex: number;
};

export type JournalSectionContext = {
  book: JournalBook;
  section: JournalSection;
  sectionIndex: number;
};
