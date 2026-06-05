import {
  journalLabSchemaVersion,
  type ImportedQuillPage,
  type JournalBook,
  type JournalChapter,
  type JournalChapterContext,
  type JournalLabStateV1,
  type JournalPagePlacement,
  type JournalPlacementContext,
  type JournalSection,
  type JournalSectionContext
} from "./types";

const titleMaxLength = 96;
const filenameMaxLength = 180;
const pageTextMaxLength = 120_000;
const supportedImageTypes = new Set(["image/png", "image/jpeg", "image/webp"]);
const supportedTextTypes = new Set(["text/plain", "text/markdown", "text/html", "application/json"]);
const supportedTextExtensions = new Set([".txt", ".md", ".markdown", ".html", ".htm", ".json"]);
const supportedPageMimeTypes = new Set([...supportedImageTypes, ...supportedTextTypes]);

export function createId(prefix: string): string {
  const cryptoApi = globalThis.crypto;
  if (cryptoApi?.randomUUID) {
    return `${prefix}-${cryptoApi.randomUUID()}`;
  }

  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

export function isSupportedQuillPageFile(file: File): boolean {
  return isSupportedQuillPageImageFile(file) || isSupportedQuillPageTextFile(file);
}

export function isSupportedQuillPageImageFile(file: Pick<File, "name" | "type">): boolean {
  return supportedImageTypes.has(file.type) || [".png", ".jpg", ".jpeg", ".webp"].includes(getFileExtension(file.name));
}

export function isSupportedQuillPageTextFile(file: Pick<File, "name" | "type">): boolean {
  return supportedTextTypes.has(file.type) || supportedTextExtensions.has(getFileExtension(file.name));
}

export function getSupportedQuillPageFileTypes(): string {
  return [...supportedImageTypes, ...supportedTextTypes, ...supportedTextExtensions].join(",");
}

export function getQuillPageFileStem(filename: string): string {
  return filename.replace(/\.[^.]+$/, "").trim().toLowerCase();
}

export function getNowIso(): string {
  return new Date().toISOString();
}

export function createImportedPageRecord(
  file: Pick<File, "name" | "type">,
  dimensions: { width: number; height: number },
  textContent = "",
  importedAt = getNowIso()
): ImportedQuillPage {
  return {
    id: createId("quill-page"),
    title: getTitleFromFilename(file.name),
    sourceFilename: normalizeText(file.name, filenameMaxLength, "Imported page"),
    mimeType: supportedImageTypes.has(file.type) ? file.type : "image/png",
    width: Math.max(0, Math.round(dimensions.width)),
    height: Math.max(0, Math.round(dimensions.height)),
    textContent: normalizePageText(textContent),
    importedAt
  };
}

export function createImportedTextPageRecord(
  file: Pick<File, "name" | "type">,
  textContent: string,
  importedAt = getNowIso()
): ImportedQuillPage {
  return {
    id: createId("quill-page"),
    title: getTitleFromFilename(file.name),
    sourceFilename: normalizeText(file.name, filenameMaxLength, "Imported page"),
    mimeType: file.type || "text/plain",
    width: 850,
    height: 1100,
    textContent: normalizePageText(textContent),
    importedAt
  };
}

export function createPagePlacement(importedPage: ImportedQuillPage, title = importedPage.title): JournalPagePlacement {
  return {
    id: createId("book-page"),
    importedPageId: importedPage.id,
    title: normalizeText(title, titleMaxLength, importedPage.title || "Imported Page"),
    addedAt: getNowIso()
  };
}

export function createChapter(title = "Chapter 1"): JournalChapter {
  return {
    id: createId("chapter"),
    title: normalizeText(title, titleMaxLength, "Chapter"),
    pages: []
  };
}

export function createSection(title = "Section 1"): JournalSection {
  return {
    id: createId("section"),
    title: normalizeText(title, titleMaxLength, "Section"),
    chapters: [createChapter()]
  };
}

export function createBook(title = "Journal Book"): JournalBook {
  const timestamp = getNowIso();
  return {
    id: createId("book"),
    title: normalizeText(title, titleMaxLength, "Journal Book"),
    createdAt: timestamp,
    updatedAt: timestamp,
    sections: [createSection()]
  };
}

export function createDefaultJournalLabState(): JournalLabStateV1 {
  const book = createBook();
  const section = book.sections[0];
  const chapter = section?.chapters[0];

  return {
    app: "journal-lab",
    schemaVersion: journalLabSchemaVersion,
    activeBookId: book.id,
    activeSectionId: section?.id ?? "",
    activeChapterId: chapter?.id ?? "",
    activePlacementId: "",
    activeImportedPageId: "",
    books: [book],
    importedPages: []
  };
}

export function normalizeJournalLabState(value: unknown): JournalLabStateV1 {
  const fallback = createDefaultJournalLabState();
  const candidate = isObject(value) ? value : {};
  const importedPages = normalizeImportedPages(candidate.importedPages);
  const books = normalizeBooks(candidate.books);
  const base: JournalLabStateV1 = {
    app: "journal-lab",
    schemaVersion: journalLabSchemaVersion,
    activeBookId: normalizeText(candidate.activeBookId, titleMaxLength, books[0]?.id ?? fallback.activeBookId),
    activeSectionId: normalizeText(candidate.activeSectionId, titleMaxLength, ""),
    activeChapterId: normalizeText(candidate.activeChapterId, titleMaxLength, ""),
    activePlacementId: normalizeText(candidate.activePlacementId, titleMaxLength, ""),
    activeImportedPageId: normalizeText(candidate.activeImportedPageId, titleMaxLength, importedPages[0]?.id ?? ""),
    books: books.length ? books : fallback.books,
    importedPages
  };

  return ensureActivePointers(base);
}

export function migrateLegacyJournalLabState(value: unknown): JournalLabStateV1 | null {
  if (!isObject(value) || !isObject(value.journal)) {
    return null;
  }

  const rawBooks = Array.isArray(value.journal.books)
    ? value.journal.books
    : value.journal.book
      ? [value.journal.book]
      : [];

  if (!rawBooks.length) {
    return null;
  }

  const importedPages: ImportedQuillPage[] = [];
  const books = rawBooks.map((rawBook, bookIndex) => {
    const bookObject = isObject(rawBook) ? rawBook : {};
    const book = createBook(normalizeText(bookObject.title, titleMaxLength, `Journal Book ${bookIndex + 1}`));
    const rawParts = Array.isArray(bookObject.parts) ? bookObject.parts : [];
    const rawChapters = Array.isArray(bookObject.chapters) ? bookObject.chapters : [];
    const rawPages = Array.isArray(bookObject.pages) ? bookObject.pages : [];
    const sections = rawParts.length
      ? rawParts.map((part, partIndex) => {
          const partObject = isObject(part) ? part : {};
          return {
            id: createId("section"),
            title: normalizeText(partObject.title, titleMaxLength, `Section ${partIndex + 1}`),
            chapters: []
          };
        })
      : [createSection("Section 1")];
    const sectionByLegacyId = new Map<string, JournalSection>();

    rawParts.forEach((part, index) => {
      if (isObject(part) && typeof part.id === "string") {
        const section = sections[index];
        if (section) {
          sectionByLegacyId.set(part.id, section);
        }
      }
    });

    const chapters = rawChapters.length ? rawChapters : [{ title: "Chapter 1", id: "legacy-chapter" }];
    const chapterByLegacyId = new Map<string, JournalChapter>();
    for (const [chapterIndex, rawChapter] of chapters.entries()) {
      const chapterObject = isObject(rawChapter) ? rawChapter : {};
      const section = typeof chapterObject.partId === "string"
        ? sectionByLegacyId.get(chapterObject.partId) ?? sections[0]
        : sections[0];
      const chapter: JournalChapter = {
        id: createId("chapter"),
        title: normalizeText(chapterObject.title, titleMaxLength, `Chapter ${chapterIndex + 1}`),
        pages: []
      };
      section?.chapters.push(chapter);
      if (typeof chapterObject.id === "string") {
        chapterByLegacyId.set(chapterObject.id, chapter);
      }
    }

    for (const section of sections) {
      if (!section.chapters.length) {
        section.chapters.push(createChapter());
      }
    }

    for (const [pageIndex, rawPage] of rawPages.entries()) {
      const pageObject = isObject(rawPage) ? rawPage : {};
      const title = normalizeText(pageObject.title, titleMaxLength, `Page ${pageIndex + 1}`);
      const importedPage: ImportedQuillPage = {
        id: createId("legacy-page"),
        title,
        sourceFilename: "Legacy page; reimport from Quill",
        mimeType: "image/png",
        width: 0,
        height: 0,
        textContent: getLegacyPageText(pageObject),
        importedAt: getNowIso()
      };
      importedPages.push(importedPage);
      const chapter = typeof pageObject.chapterId === "string"
        ? chapterByLegacyId.get(pageObject.chapterId) ?? sections[0]?.chapters[0]
        : sections[0]?.chapters[0];
      chapter?.pages.push(createPagePlacement(importedPage, title));
    }

    return {
      ...book,
      sections
    };
  });

  return normalizeJournalLabState({
    app: "journal-lab",
    schemaVersion: journalLabSchemaVersion,
    books,
    importedPages
  });
}

export function findBook(state: JournalLabStateV1, bookId = state.activeBookId): JournalBook | null {
  return state.books.find((book) => book.id === bookId) ?? null;
}

export function findSectionContext(
  state: JournalLabStateV1,
  sectionId = state.activeSectionId,
  bookId = state.activeBookId
): JournalSectionContext | null {
  const book = findBook(state, bookId);
  if (!book) {
    return null;
  }

  const sectionIndex = book.sections.findIndex((section) => section.id === sectionId);
  const section = sectionIndex >= 0 ? book.sections[sectionIndex] : null;
  return section ? { book, section, sectionIndex } : null;
}

export function findChapterContext(
  state: JournalLabStateV1,
  chapterId = state.activeChapterId,
  bookId = state.activeBookId
): JournalChapterContext | null {
  const book = findBook(state, bookId);
  if (!book) {
    return null;
  }

  for (const [sectionIndex, section] of book.sections.entries()) {
    const chapterIndex = section.chapters.findIndex((chapter) => chapter.id === chapterId);
    const chapter = chapterIndex >= 0 ? section.chapters[chapterIndex] : null;
    if (chapter) {
      return { book, section, chapter, sectionIndex, chapterIndex };
    }
  }

  return null;
}

export function findPlacementContext(
  state: JournalLabStateV1,
  placementId = state.activePlacementId,
  bookId = state.activeBookId
): JournalPlacementContext | null {
  const book = findBook(state, bookId);
  if (!book) {
    return null;
  }

  for (const [sectionIndex, section] of book.sections.entries()) {
    for (const [chapterIndex, chapter] of section.chapters.entries()) {
      const placementIndex = chapter.pages.findIndex((placement) => placement.id === placementId);
      const placement = placementIndex >= 0 ? chapter.pages[placementIndex] : null;
      if (placement) {
        return { book, section, chapter, placement, sectionIndex, chapterIndex, placementIndex };
      }
    }
  }

  return null;
}

export function getBookPlacements(book: JournalBook): JournalPagePlacement[] {
  return book.sections.flatMap((section) => section.chapters.flatMap((chapter) => chapter.pages));
}

export function getImportedPageById(state: JournalLabStateV1, pageId: string): ImportedQuillPage | null {
  return state.importedPages.find((page) => page.id === pageId) ?? null;
}

export function countPagePlacements(state: JournalLabStateV1, importedPageId: string): number {
  return state.books.reduce(
    (total, book) => total + getBookPlacements(book).filter((placement) => placement.importedPageId === importedPageId).length,
    0
  );
}

export function getFirstPlacementContext(state: JournalLabStateV1): JournalPlacementContext | null {
  for (const book of state.books) {
    const context = findPlacementContext({ ...state, activeBookId: book.id }, getBookPlacements(book)[0]?.id ?? "", book.id);
    if (context) {
      return context;
    }
  }

  return null;
}

export function moveArrayItem<T>(items: T[], fromIndex: number, toIndex: number): T[] {
  if (fromIndex < 0 || fromIndex >= items.length || toIndex < 0 || toIndex >= items.length || fromIndex === toIndex) {
    return items;
  }

  const next = [...items];
  const [item] = next.splice(fromIndex, 1);
  if (item === undefined) {
    return items;
  }

  next.splice(toIndex, 0, item);
  return next;
}

export function removeImportedPageFromBooks(books: JournalBook[], importedPageId: string): JournalBook[] {
  return books.map((book) => ({
    ...book,
    sections: book.sections.map((section) => ({
      ...section,
      chapters: section.chapters.map((chapter) => ({
        ...chapter,
        pages: chapter.pages.filter((placement) => placement.importedPageId !== importedPageId)
      }))
    }))
  }));
}

export function makeUniqueTitle(baseTitle: string, existingTitles: string[]): string {
  const normalizedBase = normalizeText(baseTitle, titleMaxLength, "Untitled");
  const used = new Set(existingTitles.map((title) => title.toLowerCase()));
  let title = normalizedBase;
  let suffix = 2;

  while (used.has(title.toLowerCase())) {
    title = `${normalizedBase} ${suffix}`;
    suffix += 1;
  }

  return title;
}

export function normalizeTitle(value: unknown, fallback = "Untitled"): string {
  return normalizeText(value, titleMaxLength, fallback);
}

function ensureActivePointers(state: JournalLabStateV1): JournalLabStateV1 {
  const book = findBook(state) ?? state.books[0];
  if (!book) {
    return createDefaultJournalLabState();
  }

  const placementContext = findPlacementContext({ ...state, activeBookId: book.id }, state.activePlacementId, book.id);
  const sectionContext = placementContext
    ? { book, section: placementContext.section, sectionIndex: placementContext.sectionIndex }
    : findSectionContext({ ...state, activeBookId: book.id }, state.activeSectionId, book.id);
  const section = sectionContext?.section ?? book.sections[0];
  const chapterContext = placementContext
    ? {
        book,
        section: placementContext.section,
        chapter: placementContext.chapter,
        sectionIndex: placementContext.sectionIndex,
        chapterIndex: placementContext.chapterIndex
      }
    : findChapterContext({ ...state, activeBookId: book.id }, state.activeChapterId, book.id);
  const chapter = chapterContext?.chapter ?? section?.chapters[0];
  const firstPlacement = getBookPlacements(book)[0] ?? null;
  const activeImportedPageExists = state.importedPages.some((page) => page.id === state.activeImportedPageId);

  return {
    ...state,
    activeBookId: book.id,
    activeSectionId: placementContext?.section.id ?? section?.id ?? "",
    activeChapterId: placementContext?.chapter.id ?? chapter?.id ?? "",
    activePlacementId: placementContext?.placement.id ?? firstPlacement?.id ?? "",
    activeImportedPageId: activeImportedPageExists ? state.activeImportedPageId : state.importedPages[0]?.id ?? ""
  };
}

function normalizeImportedPages(value: unknown): ImportedQuillPage[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const usedIds = new Set<string>();
  const pages: ImportedQuillPage[] = [];
  for (const entry of value) {
    if (!isObject(entry)) {
      continue;
    }

    const id = getUniqueId(normalizeText(entry.id, titleMaxLength, createId("quill-page")), usedIds);
    usedIds.add(id);
    pages.push({
      id,
      title: normalizeText(entry.title, titleMaxLength, "Imported Page"),
      sourceFilename: normalizeText(entry.sourceFilename, filenameMaxLength, "Imported page"),
      mimeType: supportedPageMimeTypes.has(String(entry.mimeType)) ? String(entry.mimeType) : "image/png",
      width: normalizeDimension(entry.width),
      height: normalizeDimension(entry.height),
      textContent: normalizePageText(entry.textContent),
      importedAt: normalizeDate(entry.importedAt)
    });
  }

  return pages;
}

function normalizeBooks(value: unknown): JournalBook[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const usedIds = new Set<string>();
  return value.flatMap((entry, index) => {
    if (!isObject(entry)) {
      return [];
    }

    const id = getUniqueId(normalizeText(entry.id, titleMaxLength, createId("book")), usedIds);
    usedIds.add(id);
    const fallbackBook = createBook(`Journal Book ${index + 1}`);
    const sections = normalizeSections(entry.sections);
    return [{
      id,
      title: normalizeText(entry.title, titleMaxLength, fallbackBook.title),
      createdAt: normalizeDate(entry.createdAt),
      updatedAt: normalizeDate(entry.updatedAt),
      sections: sections.length ? sections : fallbackBook.sections
    }];
  });
}

function normalizeSections(value: unknown): JournalSection[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const usedIds = new Set<string>();
  return value.flatMap((entry, index) => {
    if (!isObject(entry)) {
      return [];
    }

    const id = getUniqueId(normalizeText(entry.id, titleMaxLength, createId("section")), usedIds);
    usedIds.add(id);
    const chapters = normalizeChapters(entry.chapters);
    return [{
      id,
      title: normalizeText(entry.title, titleMaxLength, `Section ${index + 1}`),
      chapters: chapters.length ? chapters : [createChapter()]
    }];
  });
}

function normalizeChapters(value: unknown): JournalChapter[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const usedIds = new Set<string>();
  return value.flatMap((entry, index) => {
    if (!isObject(entry)) {
      return [];
    }

    const id = getUniqueId(normalizeText(entry.id, titleMaxLength, createId("chapter")), usedIds);
    usedIds.add(id);
    return [{
      id,
      title: normalizeText(entry.title, titleMaxLength, `Chapter ${index + 1}`),
      pages: normalizePlacements(entry.pages)
    }];
  });
}

function normalizePlacements(value: unknown): JournalPagePlacement[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const usedIds = new Set<string>();
  return value.flatMap((entry, index) => {
    if (!isObject(entry)) {
      return [];
    }

    const importedPageId = normalizeText(entry.importedPageId, titleMaxLength, "");
    if (!importedPageId) {
      return [];
    }

    const id = getUniqueId(normalizeText(entry.id, titleMaxLength, createId("book-page")), usedIds);
    usedIds.add(id);
    return [{
      id,
      importedPageId,
      title: normalizeText(entry.title, titleMaxLength, `Page ${index + 1}`),
      addedAt: normalizeDate(entry.addedAt)
    }];
  });
}

function normalizeText(value: unknown, maxLength: number, fallback: string): string {
  const text = typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
  return (text || fallback).slice(0, maxLength);
}

function normalizePageText(value: unknown): string {
  if (typeof value !== "string") {
    return "";
  }

  return value.replace(/\r\n?/g, "\n").trim().slice(0, pageTextMaxLength);
}

function normalizeDimension(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? Math.round(value) : 0;
}

function normalizeDate(value: unknown): string {
  if (typeof value !== "string") {
    return getNowIso();
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? getNowIso() : date.toISOString();
}

function getUniqueId(id: string, usedIds: Set<string>): string {
  let candidate = id;
  let suffix = 2;

  while (usedIds.has(candidate)) {
    candidate = `${id}-${suffix}`;
    suffix += 1;
  }

  return candidate;
}

function getTitleFromFilename(filename: string): string {
  const withoutExtension = filename.replace(/\.[^.]+$/, "");
  const title = withoutExtension.replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();
  return normalizeText(title, titleMaxLength, "Imported Page");
}

function isObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object";
}

function getFileExtension(filename: string): string {
  const match = filename.toLowerCase().match(/\.[^.]+$/);
  return match?.[0] ?? "";
}

function getLegacyPageText(pageObject: Record<string, unknown>): string {
  for (const key of ["textContent", "plainText", "text", "body", "content"]) {
    const value = pageObject[key];
    if (typeof value === "string" && value.trim()) {
      return normalizePageText(value);
    }
  }

  return "";
}
