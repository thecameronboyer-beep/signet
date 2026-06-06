import "./journalLab.css";
import {
  countPagePlacements,
  createBook,
  createChapter,
  createPagePlacement,
  createSection,
  findBook,
  findChapterContext,
  findPlacementContext,
  findSectionContext,
  getBookPlacements,
  getImportedPageById,
  getSupportedQuillPageFileTypes,
  makeUniqueTitle,
  moveArrayItem,
  normalizeJournalLabState,
  normalizeTitle,
  removeImportedPageFromBooks
} from "./bookBuilder/state";
import {
  cleanupImportedPageImages,
  deleteImportedPageImage,
  getImportedPageImageBlob,
  importQuillPageFiles,
  loadJournalLabState,
  saveJournalLabState
} from "./bookBuilder/storage";
import type { ImportedQuillPage, JournalBook, JournalChapter, JournalLabStateV1, JournalPagePlacement, JournalSection } from "./bookBuilder/types";

type BookTool = "compilation" | "pages" | "book";

const rootElement = document.querySelector<HTMLDivElement>("#journal-lab-root");

if (!rootElement) {
  throw new Error("Journal Lab root was not found.");
}

const root = rootElement;
const zoomLevels = [45, 60, 75, 90, 100, 125, 150, 175];
const defaultZoomIndex = 4;

let state: JournalLabStateV1 = loadJournalLabState().state;
let pageImageUrls = new Map<string, string>();
let statusText = "Ready";
let readerOpen = false;
let zoomIndex = defaultZoomIndex;
let draggedImportedPageId = "";
let activeTool: BookTool = getInitialBookTool();

void initialize();

root.addEventListener("click", handleClick);
root.addEventListener("change", (event) => {
  void handleChange(event);
});
root.addEventListener("input", handleInput);
root.addEventListener("dragstart", handleDragStart);
root.addEventListener("dragover", handleDragOver);
root.addEventListener("dragleave", handleDragLeave);
root.addEventListener("drop", (event) => {
  void handleDrop(event);
});
window.addEventListener("keydown", handleKeyDown);

async function initialize(): Promise<void> {
  const loaded = loadJournalLabState();
  state = loaded.state;
  statusText = loaded.migrated
    ? "Legacy journal titles migrated. Reimport Quill pages for page images."
    : "Ready";
  applyLaunchRequest();
  saveJournalLabState(state);
  await refreshPageImageUrls();
  render();
}

function render(): void {
  const activeBook = getActiveBook();
  const activeSection = findSectionContext(state)?.section ?? null;
  const activeChapter = findChapterContext(state)?.chapter ?? null;
  const activePlacement = getActivePlacement();
  const activeImportedPage = activePlacement ? getImportedPageById(state, activePlacement.importedPageId) : getActiveImportedPage();

  root.innerHTML = `
    <main class="journal-app ${readerOpen ? "reader-open" : ""}">
      <header class="journal-topbar">
        <div class="journal-mark" aria-hidden="true">JL</div>
        <strong>${escapeHtml(activePlacement ? "Page" : "Book")}</strong>
        <div class="topbar-actions">
          <label class="import-button">
            <input type="file" multiple accept="${getSupportedQuillPageFileTypes()}" data-import-quill-pages />
            <span>Import</span>
          </label>
          <button type="button" data-action="open-reader" ${activePlacement ? "" : "disabled"}>Reader</button>
        </div>
      </header>

      <section class="book-title-card">
        <label class="topbar-select">
          <span>Book</span>
          <select data-active-book aria-label="Active book">
            ${state.books.map((book) => `<option value="${escapeHtml(book.id)}" ${book.id === state.activeBookId ? "selected" : ""}>${escapeHtml(book.title)}</option>`).join("")}
          </select>
        </label>
        <div class="book-counts" aria-live="polite">
          <span>${state.importedPages.length} imported</span>
          <span>${activeBook ? getBookPlacements(activeBook).length : 0} placed</span>
        </div>
      </section>

      ${renderCanvas(activeBook, activePlacement, activeImportedPage)}
      ${renderToolDock()}
      ${renderToolSheet(activeBook, activeSection, activeChapter, activePlacement, activeImportedPage)}

      ${readerOpen ? renderReader(activeBook, activePlacement, activeImportedPage) : ""}
    </main>
  `;
}

function renderCanvas(
  book: JournalBook | null,
  placement: JournalPagePlacement | null,
  importedPage: ImportedQuillPage | null
): string {
  const placementContext = placement ? findPlacementContext(state, placement.id) : null;
  const pageIndex = book && placement ? getBookPlacements(book).findIndex((entry) => entry.id === placement.id) + 1 : 0;
  const pageCount = book ? getBookPlacements(book).length : 0;

  return `
    <section class="canvas-panel" aria-label="Book canvas">
      <header class="canvas-header">
        <div>
          <span>${escapeHtml(placementContext?.chapter.title ?? activeToolLabel())}</span>
          <strong>${escapeHtml(placement?.title ?? importedPage?.title ?? "Import a Quill page")}</strong>
        </div>
        <span>${pageIndex || 0} / ${pageCount}</span>
      </header>
      <div class="page-viewport" style="--page-zoom: ${zoomLevels[zoomIndex]}%;">
        ${renderPageSurface(placement, importedPage)}
      </div>
      <div class="canvas-actions">
        <button type="button" data-action="copy-active-page-text" ${importedPage?.textContent ? "" : "disabled"}>Copy Text</button>
        <button type="button" data-action="previous-page" ${canTurnPage(-1) ? "" : "disabled"}>Previous</button>
        <button type="button" data-action="next-page" ${canTurnPage(1) ? "" : "disabled"}>Next</button>
      </div>
      ${renderSelectablePageText(importedPage)}
      <div class="zoom-controls">
        <button type="button" data-action="zoom-out" ${zoomIndex <= 0 ? "disabled" : ""}>-</button>
        <span>${zoomLevels[zoomIndex]}%</span>
        <button type="button" data-action="zoom-in" ${zoomIndex >= zoomLevels.length - 1 ? "disabled" : ""}>+</button>
        <button type="button" data-action="fit-page">Fit</button>
      </div>
      <p class="journal-status" aria-live="polite">${escapeHtml(statusText)}</p>
    </section>
  `;
}

function renderToolDock(): string {
  return `
    <nav class="tool-dock" aria-label="Book builder tools">
      ${renderToolButton("compilation", "Compile")}
      ${renderToolButton("pages", "Pages")}
      ${renderToolButton("book", "Book")}
    </nav>
  `;
}

function renderToolButton(tool: BookTool, label: string): string {
  return `
    <button type="button" data-action="select-tool" data-tool="${tool}" class="${activeTool === tool ? "active" : ""}">
      ${label}
    </button>
  `;
}

function renderToolSheet(
  book: JournalBook | null,
  section: JournalSection | null,
  chapter: JournalChapter | null,
  placement: JournalPagePlacement | null,
  importedPage: ImportedQuillPage | null
): string {
  if (!book) {
    return `<section class="tool-sheet"><p class="empty-state">No book found.</p></section>`;
  }

  if (activeTool === "pages") {
    return `
      <section class="tool-sheet" aria-label="Imported pages">
        <header class="sheet-heading">
          <div>
            <span>Pages</span>
            <strong>Imported Quill Pages</strong>
          </div>
          <label class="import-button sheet-import">
            <input type="file" multiple accept="${getSupportedQuillPageFileTypes()}" data-import-quill-pages />
            <span>Add</span>
          </label>
        </header>
        <div class="imported-page-tray">
          ${state.importedPages.length ? state.importedPages.map(renderImportedPageCard).join("") : `<p class="empty-state">Import Quill-rendered page images with optional matching text sidecars.</p>`}
        </div>
      </section>
    `;
  }

  if (activeTool === "book") {
    return `
      <section class="tool-sheet" aria-label="Book controls">
        <header class="sheet-heading">
          <div>
            <span>Book</span>
            <strong>${escapeHtml(book.title)}</strong>
          </div>
          <button type="button" data-action="add-book">New</button>
        </header>
        ${renderBookControls(book, section, chapter, placement, importedPage)}
      </section>
    `;
  }

  return `
    <section class="tool-sheet" aria-label="Book compilation">
      <header class="sheet-heading">
        <div>
          <span>Compilation</span>
          <strong>${escapeHtml(book.title)}</strong>
        </div>
        <div class="sheet-actions">
          <button type="button" data-action="add-section">Section</button>
          <button type="button" data-action="add-chapter">Chapter</button>
        </div>
      </header>
      <div class="outline-tree">
        ${book.sections.map((entry, sectionIndex) => renderSectionNode(entry, sectionIndex)).join("")}
      </div>
    </section>
  `;
}

function renderBookControls(
  book: JournalBook,
  section: JournalSection | null,
  chapter: JournalChapter | null,
  placement: JournalPagePlacement | null,
  importedPage: ImportedQuillPage | null
): string {
  return `
    <label class="field">
      <span>Book title</span>
      <input type="text" maxlength="96" value="${escapeHtml(book.title)}" data-edit-book-title />
    </label>
    <div class="sheet-grid">
      <button type="button" data-action="add-section">Add Section</button>
      <button type="button" data-action="add-chapter">Add Chapter</button>
    </div>
    <article class="tool-card">
      <div class="sheet-heading compact">
        <div>
          <span>Selected</span>
          <strong>${escapeHtml(getSelectionLabel(section, chapter, placement, importedPage))}</strong>
        </div>
      </div>
      ${renderSelectedControls(section, chapter, placement)}
    </article>
    <article class="tool-card">
      <div class="sheet-heading compact">
        <div>
          <span>Import</span>
          <strong>${escapeHtml(importedPage?.title ?? "None")}</strong>
        </div>
      </div>
      ${renderImportedPageDetails(importedPage)}
    </article>
    <button class="danger-button" type="button" data-action="delete-book" ${state.books.length <= 1 ? "disabled" : ""}>Delete Book</button>
  `;
}

function activeToolLabel(): string {
  if (activeTool === "pages") {
    return "Imported pages";
  }
  if (activeTool === "book") {
    return "Book controls";
  }
  return "Compilation";
}

function renderSectionNode(section: JournalSection, sectionIndex: number): string {
  const active = section.id === state.activeSectionId && !state.activePlacementId;
  return `
    <article class="outline-group ${active ? "active" : ""}">
      <div class="outline-row section-row">
        <button type="button" data-action="select-section" data-section-id="${escapeHtml(section.id)}">
          <span>Section ${sectionIndex + 1}</span>
          <strong>${escapeHtml(section.title)}</strong>
        </button>
        <div class="row-actions">
          <button type="button" data-action="move-section" data-section-id="${escapeHtml(section.id)}" data-direction="-1" ${sectionIndex <= 0 ? "disabled" : ""} aria-label="Move section up">Up</button>
          <button type="button" data-action="move-section" data-section-id="${escapeHtml(section.id)}" data-direction="1" ${sectionIndex >= getActiveBookSections().length - 1 ? "disabled" : ""} aria-label="Move section down">Down</button>
        </div>
      </div>
      <div class="chapter-list">
        ${section.chapters.map((chapter, chapterIndex) => renderChapterNode(section, chapter, chapterIndex)).join("")}
      </div>
    </article>
  `;
}

function renderChapterNode(section: JournalSection, chapter: JournalChapter, chapterIndex: number): string {
  const active = chapter.id === state.activeChapterId && !state.activePlacementId;
  const sectionChapterCount = section.chapters.length;
  return `
    <article class="outline-group nested ${active ? "active" : ""}" data-chapter-drop-target="${escapeHtml(chapter.id)}">
      <div class="outline-row chapter-row">
        <button type="button" data-action="select-chapter" data-chapter-id="${escapeHtml(chapter.id)}">
          <span>Chapter ${chapterIndex + 1}</span>
          <strong>${escapeHtml(chapter.title)}</strong>
        </button>
        <div class="row-actions">
          <button type="button" data-action="move-chapter" data-chapter-id="${escapeHtml(chapter.id)}" data-direction="-1" ${chapterIndex <= 0 ? "disabled" : ""} aria-label="Move chapter up">Up</button>
          <button type="button" data-action="move-chapter" data-chapter-id="${escapeHtml(chapter.id)}" data-direction="1" ${chapterIndex >= sectionChapterCount - 1 ? "disabled" : ""} aria-label="Move chapter down">Down</button>
        </div>
      </div>
      <div class="page-list">
        ${chapter.pages.length ? chapter.pages.map((placement, pageIndex) => renderPlacementNode(chapter, placement, pageIndex)).join("") : `<p class="empty-state compact">Drop imported pages here.</p>`}
      </div>
    </article>
  `;
}

function renderPlacementNode(chapter: JournalChapter, placement: JournalPagePlacement, pageIndex: number): string {
  const page = getImportedPageById(state, placement.importedPageId);
  const active = placement.id === state.activePlacementId;
  return `
    <div class="outline-row page-row ${active ? "active" : ""}">
      <button type="button" data-action="select-placement" data-placement-id="${escapeHtml(placement.id)}">
        <span>Page ${pageIndex + 1}</span>
        <strong>${escapeHtml(placement.title || page?.title || "Missing page")}</strong>
      </button>
      <div class="row-actions">
        <button type="button" data-action="move-placement" data-placement-id="${escapeHtml(placement.id)}" data-direction="-1" ${pageIndex <= 0 ? "disabled" : ""} aria-label="Move page up">Up</button>
        <button type="button" data-action="move-placement" data-placement-id="${escapeHtml(placement.id)}" data-direction="1" ${pageIndex >= chapter.pages.length - 1 ? "disabled" : ""} aria-label="Move page down">Down</button>
      </div>
    </div>
  `;
}

function renderImportedPageCard(page: ImportedQuillPage): string {
  const active = page.id === state.activeImportedPageId;
  const imageUrl = pageImageUrls.get(page.id);
  const placedCount = countPagePlacements(state, page.id);
  return `
    <article
      class="imported-page-card ${active ? "active" : ""}"
      draggable="true"
      data-imported-page-id="${escapeHtml(page.id)}"
    >
      <button type="button" data-action="select-imported-page" data-imported-page-id="${escapeHtml(page.id)}">
        <span class="page-thumb">${imageUrl ? `<img src="${escapeHtml(imageUrl)}" alt="" />` : ""}</span>
        <span>
          <strong>${escapeHtml(page.title)}</strong>
          <small>${escapeHtml(page.sourceFilename)} - ${placedCount} placed - ${page.textContent ? "text" : "no text"}</small>
        </span>
      </button>
      <div class="imported-page-actions">
        <button type="button" data-action="place-imported-page" data-imported-page-id="${escapeHtml(page.id)}">Place</button>
        <button type="button" data-action="delete-imported-page" data-imported-page-id="${escapeHtml(page.id)}">Delete</button>
      </div>
    </article>
  `;
}

function renderPageSurface(placement: JournalPagePlacement | null, importedPage: ImportedQuillPage | null): string {
  if (!placement || !importedPage) {
    return `
      <div class="empty-page">
        <strong>No placed page selected</strong>
        <span>Import pages from Quill, then place one into the compilation.</span>
      </div>
    `;
  }

  const imageUrl = pageImageUrls.get(importedPage.id);
  const aspectRatio = importedPage.width > 0 && importedPage.height > 0
    ? `${importedPage.width} / ${importedPage.height}`
    : "8.5 / 11";
  return `
    <article class="quill-page" style="aspect-ratio: ${aspectRatio};" aria-label="${escapeHtml(placement.title)}">
      ${
        imageUrl
          ? `<img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(placement.title)}" />`
          : importedPage.textContent
            ? `<div class="text-only-page"><pre>${escapeHtml(importedPage.textContent)}</pre></div>`
            : `<div class="missing-page-image"><strong>Missing page image</strong><span>Reimport this page from Quill.</span></div>`
      }
    </article>
  `;
}

function renderSelectablePageText(importedPage: ImportedQuillPage | null): string {
  if (!importedPage?.textContent) {
    return `
      <section class="page-text-panel empty" aria-label="Selectable page text">
        <span>No imported text for this page.</span>
      </section>
    `;
  }

  return `
    <section class="page-text-panel" aria-label="Selectable page text">
      <header>
        <span>Selectable Text</span>
        <button type="button" data-action="copy-active-page-text">Copy</button>
      </header>
      <pre tabindex="0">${escapeHtml(importedPage.textContent)}</pre>
    </section>
  `;
}

function renderSelectedControls(
  section: JournalSection | null,
  chapter: JournalChapter | null,
  placement: JournalPagePlacement | null
): string {
  if (placement) {
    return `
      <label class="field">
        <span>Page title</span>
        <input type="text" maxlength="96" value="${escapeHtml(placement.title)}" data-edit-placement-title data-placement-id="${escapeHtml(placement.id)}" />
      </label>
      <button class="danger-button" type="button" data-action="delete-placement" data-placement-id="${escapeHtml(placement.id)}">Remove From Book</button>
    `;
  }

  if (chapter) {
    return `
      <label class="field">
        <span>Chapter title</span>
        <input type="text" maxlength="96" value="${escapeHtml(chapter.title)}" data-edit-chapter-title data-chapter-id="${escapeHtml(chapter.id)}" />
      </label>
      <button class="danger-button" type="button" data-action="delete-chapter" data-chapter-id="${escapeHtml(chapter.id)}">Delete Chapter</button>
    `;
  }

  if (section) {
    return `
      <label class="field">
        <span>Section title</span>
        <input type="text" maxlength="96" value="${escapeHtml(section.title)}" data-edit-section-title data-section-id="${escapeHtml(section.id)}" />
      </label>
      <button class="danger-button" type="button" data-action="delete-section" data-section-id="${escapeHtml(section.id)}">Delete Section</button>
    `;
  }

  return `<p class="empty-state">Select a section, chapter, or placed page.</p>`;
}

function renderImportedPageDetails(page: ImportedQuillPage | null): string {
  if (!page) {
    return `<p class="empty-state">Select an imported page to place or delete it.</p>`;
  }

  return `
    <dl class="page-details">
      <div><dt>Source</dt><dd>${escapeHtml(page.sourceFilename)}</dd></div>
      <div><dt>Size</dt><dd>${page.width && page.height ? `${page.width} x ${page.height}` : "Unknown"}</dd></div>
      <div><dt>Text</dt><dd>${page.textContent ? `${page.textContent.length} chars` : "None"}</dd></div>
      <div><dt>Placed</dt><dd>${countPagePlacements(state, page.id)}</dd></div>
    </dl>
    <div class="button-grid">
      <button type="button" data-action="place-imported-page" data-imported-page-id="${escapeHtml(page.id)}">Place In Active Chapter</button>
      <button class="danger-button" type="button" data-action="delete-imported-page" data-imported-page-id="${escapeHtml(page.id)}">Delete Import</button>
    </div>
  `;
}

function renderReader(
  book: JournalBook | null,
  placement: JournalPagePlacement | null,
  importedPage: ImportedQuillPage | null
): string {
  const pageIndex = book && placement ? getBookPlacements(book).findIndex((entry) => entry.id === placement.id) + 1 : 0;
  const pageCount = book ? getBookPlacements(book).length : 0;
  return `
    <section class="reader-shell" role="dialog" aria-modal="true" aria-label="Journal reader">
      <header class="reader-bar">
        <div>
          <span>${escapeHtml(book?.title ?? "Journal")}</span>
          <strong>${escapeHtml(placement?.title ?? "No page selected")}</strong>
        </div>
        <span>${pageIndex} / ${pageCount}</span>
        <button type="button" data-action="close-reader" aria-label="Close reader">Close</button>
      </header>
      <div class="reader-stage">
        <button class="reader-turn previous" type="button" data-action="previous-page" ${canTurnPage(-1) ? "" : "disabled"} aria-label="Previous page">&lt;</button>
        <div class="reader-page-wrap">
          ${renderPageSurface(placement, importedPage)}
        </div>
        <button class="reader-turn next" type="button" data-action="next-page" ${canTurnPage(1) ? "" : "disabled"} aria-label="Next page">&gt;</button>
      </div>
    </section>
  `;
}

async function refreshPageImageUrls(): Promise<void> {
  for (const url of pageImageUrls.values()) {
    URL.revokeObjectURL(url);
  }

  const nextUrls = new Map<string, string>();
  for (const page of state.importedPages) {
    const blob = await getImportedPageImageBlob(page.id).catch(() => null);
    if (blob) {
      nextUrls.set(page.id, URL.createObjectURL(blob));
    }
  }
  pageImageUrls = nextUrls;
}

function handleClick(event: MouseEvent): void {
  const actionElement = getActionElement(event.target);
  if (!actionElement) {
    return;
  }

  const action = actionElement.dataset.action;
  if (!action) {
    return;
  }

  event.preventDefault();

  switch (action) {
    case "select-tool":
      selectTool(actionElement.dataset.tool ?? "");
      return;
    case "add-book":
      addBook();
      return;
    case "delete-book":
      deleteActiveBook();
      return;
    case "add-section":
      addSection();
      return;
    case "add-chapter":
      addChapter();
      return;
    case "select-section":
      selectSection(actionElement.dataset.sectionId ?? "");
      return;
    case "select-chapter":
      selectChapter(actionElement.dataset.chapterId ?? "");
      return;
    case "select-placement":
      selectPlacement(actionElement.dataset.placementId ?? "");
      return;
    case "select-imported-page":
      selectImportedPage(actionElement.dataset.importedPageId ?? "");
      return;
    case "place-imported-page":
      placeImportedPage(actionElement.dataset.importedPageId ?? "", state.activeChapterId);
      return;
    case "delete-imported-page":
      void deleteImportedPage(actionElement.dataset.importedPageId ?? "");
      return;
    case "delete-section":
      deleteSection(actionElement.dataset.sectionId ?? "");
      return;
    case "delete-chapter":
      deleteChapter(actionElement.dataset.chapterId ?? "");
      return;
    case "delete-placement":
      deletePlacement(actionElement.dataset.placementId ?? "");
      return;
    case "move-section":
      moveSection(actionElement.dataset.sectionId ?? "", Number(actionElement.dataset.direction));
      return;
    case "move-chapter":
      moveChapter(actionElement.dataset.chapterId ?? "", Number(actionElement.dataset.direction));
      return;
    case "move-placement":
      movePlacement(actionElement.dataset.placementId ?? "", Number(actionElement.dataset.direction));
      return;
    case "previous-page":
      turnPage(-1);
      return;
    case "next-page":
      turnPage(1);
      return;
    case "zoom-out":
      setZoomIndex(zoomIndex - 1);
      return;
    case "zoom-in":
      setZoomIndex(zoomIndex + 1);
      return;
    case "fit-page":
      setZoomIndex(defaultZoomIndex);
      return;
    case "open-reader":
      readerOpen = true;
      setStatus("Reader open.");
      render();
      return;
    case "copy-active-page-text":
      void copyActivePageText();
      return;
    case "close-reader":
      readerOpen = false;
      setStatus("Reader closed.");
      render();
      return;
    default:
      return;
  }
}

async function handleChange(event: Event): Promise<void> {
  const target = event.target;
  if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement)) {
    return;
  }

  if (target instanceof HTMLInputElement && target.matches("[data-import-quill-pages]")) {
    await importPages(target.files);
    target.value = "";
    return;
  }

  if (target instanceof HTMLSelectElement && target.matches("[data-active-book]")) {
    selectBook(target.value);
  }
}

function handleInput(event: Event): void {
  const target = event.target;
  if (!(target instanceof HTMLInputElement)) {
    return;
  }

  if (target.matches("[data-edit-book-title]")) {
    updateActiveBookTitle(target.value);
  } else if (target.matches("[data-edit-section-title]")) {
    updateSectionTitle(target.dataset.sectionId ?? "", target.value);
  } else if (target.matches("[data-edit-chapter-title]")) {
    updateChapterTitle(target.dataset.chapterId ?? "", target.value);
  } else if (target.matches("[data-edit-placement-title]")) {
    updatePlacementTitle(target.dataset.placementId ?? "", target.value);
  }
}

function handleDragStart(event: DragEvent): void {
  const source = event.target instanceof HTMLElement
    ? event.target.closest<HTMLElement>("[data-imported-page-id]")
    : null;
  if (!source) {
    return;
  }

  draggedImportedPageId = source.dataset.importedPageId ?? "";
  event.dataTransfer?.setData("text/plain", draggedImportedPageId);
  event.dataTransfer?.setData("application/x-journal-lab-page", draggedImportedPageId);
  event.dataTransfer?.setDragImage(source, 16, 16);
}

function handleDragOver(event: DragEvent): void {
  const target = getChapterDropTarget(event.target);
  if (!target || !draggedImportedPageId) {
    return;
  }

  event.preventDefault();
  target.classList.add("drop-target");
}

function handleDragLeave(event: DragEvent): void {
  getChapterDropTarget(event.target)?.classList.remove("drop-target");
}

async function handleDrop(event: DragEvent): Promise<void> {
  const target = getChapterDropTarget(event.target);
  if (!target) {
    return;
  }

  event.preventDefault();
  target.classList.remove("drop-target");
  const importedPageId = event.dataTransfer?.getData("application/x-journal-lab-page") || draggedImportedPageId;
  draggedImportedPageId = "";
  placeImportedPage(importedPageId, target.dataset.chapterDropTarget ?? "");
}

function handleKeyDown(event: KeyboardEvent): void {
  if (event.key === "Escape" && readerOpen) {
    readerOpen = false;
    setStatus("Reader closed.");
    render();
  } else if (event.key === "ArrowLeft" && readerOpen) {
    event.preventDefault();
    turnPage(-1);
  } else if (event.key === "ArrowRight" && readerOpen) {
    event.preventDefault();
    turnPage(1);
  }
}

async function importPages(fileList: FileList | null): Promise<void> {
  const files = fileList ? Array.from(fileList) : [];
  if (!files.length) {
    return;
  }

  setStatus("Importing Quill pages...");
  render();

  let importedPages: ImportedQuillPage[] = [];
  try {
    importedPages = await importQuillPageFiles(files);
  } catch {
    setStatus("Could not import those Quill page files.");
    render();
    return;
  }

  if (!importedPages.length) {
    setStatus("No supported Quill page files found.");
    render();
    return;
  }

  commitState({
    ...state,
    importedPages: [...state.importedPages, ...importedPages],
    activeImportedPageId: importedPages[0]?.id ?? state.activeImportedPageId
  }, `Imported ${importedPages.length} Quill page${importedPages.length === 1 ? "" : "s"}.`);
  await refreshPageImageUrls();
  render();
}

async function copyActivePageText(): Promise<void> {
  const activePlacement = getActivePlacement();
  const importedPage = activePlacement
    ? getImportedPageById(state, activePlacement.importedPageId)
    : getActiveImportedPage();
  const text = importedPage?.textContent ?? "";

  if (!text) {
    setStatus("No imported text for the selected page.");
    render();
    return;
  }

  try {
    await navigator.clipboard.writeText(text);
    setStatus("Copied page text.");
  } catch {
    setStatus("Select the page text manually to copy it.");
  }
  render();
}

function addBook(): void {
  const book = createBook(makeUniqueTitle("Journal Book", state.books.map((entry) => entry.title)));
  commitState({
    ...state,
    books: [...state.books, book],
    activeBookId: book.id,
    activeSectionId: book.sections[0]?.id ?? "",
    activeChapterId: book.sections[0]?.chapters[0]?.id ?? "",
    activePlacementId: ""
  }, `Created ${book.title}.`);
}

function deleteActiveBook(): void {
  if (state.books.length <= 1) {
    setStatus("Keep at least one book.");
    render();
    return;
  }

  const removedBook = getActiveBook();
  const books = state.books.filter((book) => book.id !== state.activeBookId);
  const nextBook = books[0];
  commitState({
    ...state,
    books,
    activeBookId: nextBook?.id ?? "",
    activeSectionId: nextBook?.sections[0]?.id ?? "",
    activeChapterId: nextBook?.sections[0]?.chapters[0]?.id ?? "",
    activePlacementId: getBookPlacements(nextBook ?? createBook())[0]?.id ?? ""
  }, `Deleted ${removedBook?.title ?? "book"}.`);
}

function addSection(): void {
  const book = getActiveBook();
  if (!book) {
    return;
  }

  const section = createSection(makeUniqueTitle("Section", book.sections.map((entry) => entry.title)));
  updateActiveBook({
    ...book,
    sections: [...book.sections, section]
  }, {
    activeSectionId: section.id,
    activeChapterId: section.chapters[0]?.id ?? "",
    activePlacementId: ""
  }, `Added ${section.title}.`);
}

function addChapter(): void {
  const sectionContext = findSectionContext(state) ?? findSectionContext(state, getActiveBook()?.sections[0]?.id ?? "");
  if (!sectionContext) {
    return;
  }

  const chapter = createChapter(makeUniqueTitle("Chapter", sectionContext.section.chapters.map((entry) => entry.title)));
  updateActiveBook({
    ...sectionContext.book,
    sections: sectionContext.book.sections.map((section) =>
      section.id === sectionContext.section.id
        ? { ...section, chapters: [...section.chapters, chapter] }
        : section
    )
  }, {
    activeSectionId: sectionContext.section.id,
    activeChapterId: chapter.id,
    activePlacementId: ""
  }, `Added ${chapter.title}.`);
}

function placeImportedPage(importedPageId: string, chapterId: string): void {
  const importedPage = getImportedPageById(state, importedPageId);
  const chapterContext = findChapterContext(state, chapterId) ?? findChapterContext(state);
  if (!importedPage || !chapterContext) {
    setStatus("Select an imported page and chapter first.");
    render();
    return;
  }

  const placement = createPagePlacement(importedPage);
  updateActiveBook({
    ...chapterContext.book,
    sections: chapterContext.book.sections.map((section) =>
      section.id === chapterContext.section.id
        ? {
            ...section,
            chapters: section.chapters.map((chapter) =>
              chapter.id === chapterContext.chapter.id
                ? { ...chapter, pages: [...chapter.pages, placement] }
                : chapter
            )
          }
        : section
    )
  }, {
    activeSectionId: chapterContext.section.id,
    activeChapterId: chapterContext.chapter.id,
    activePlacementId: placement.id,
    activeImportedPageId: importedPage.id
  }, `Placed ${importedPage.title}.`);
}

async function deleteImportedPage(importedPageId: string): Promise<void> {
  const importedPage = getImportedPageById(state, importedPageId);
  if (!importedPage) {
    setStatus("Unknown imported page.");
    render();
    return;
  }

  await deleteImportedPageImage(importedPage.id).catch(() => undefined);
  URL.revokeObjectURL(pageImageUrls.get(importedPage.id) ?? "");
  pageImageUrls.delete(importedPage.id);
  const importedPages = state.importedPages.filter((page) => page.id !== importedPage.id);
  commitState({
    ...state,
    importedPages,
    books: removeImportedPageFromBooks(state.books, importedPage.id),
    activeImportedPageId: importedPages[0]?.id ?? "",
    activePlacementId: ""
  }, `Deleted ${importedPage.title}.`);
  await cleanupImportedPageImages(new Set(importedPages.map((page) => page.id))).catch(() => undefined);
  await refreshPageImageUrls();
  render();
}

function deleteSection(sectionId: string): void {
  const book = getActiveBook();
  const section = book?.sections.find((entry) => entry.id === sectionId);
  if (!book || !section) {
    return;
  }

  if (book.sections.length <= 1) {
    setStatus("Keep at least one section.");
    render();
    return;
  }

  const sections = book.sections.filter((entry) => entry.id !== section.id);
  updateActiveBook({
    ...book,
    sections
  }, {
    activeSectionId: sections[0]?.id ?? "",
    activeChapterId: sections[0]?.chapters[0]?.id ?? "",
    activePlacementId: ""
  }, `Deleted ${section.title}.`);
}

function deleteChapter(chapterId: string): void {
  const chapterContext = findChapterContext(state, chapterId);
  if (!chapterContext) {
    return;
  }

  if (chapterContext.section.chapters.length <= 1) {
    setStatus("Keep at least one chapter in the section.");
    render();
    return;
  }

  const chapters = chapterContext.section.chapters.filter((chapter) => chapter.id !== chapterId);
  updateActiveBook({
    ...chapterContext.book,
    sections: chapterContext.book.sections.map((section) =>
      section.id === chapterContext.section.id ? { ...section, chapters } : section
    )
  }, {
    activeSectionId: chapterContext.section.id,
    activeChapterId: chapters[0]?.id ?? "",
    activePlacementId: ""
  }, `Deleted ${chapterContext.chapter.title}.`);
}

function deletePlacement(placementId: string): void {
  const placementContext = findPlacementContext(state, placementId);
  if (!placementContext) {
    return;
  }

  const pages = placementContext.chapter.pages.filter((placement) => placement.id !== placementId);
  updateActiveBook({
    ...placementContext.book,
    sections: placementContext.book.sections.map((section) =>
      section.id === placementContext.section.id
        ? {
            ...section,
            chapters: section.chapters.map((chapter) =>
              chapter.id === placementContext.chapter.id ? { ...chapter, pages } : chapter
            )
          }
        : section
    )
  }, {
    activeSectionId: placementContext.section.id,
    activeChapterId: placementContext.chapter.id,
    activePlacementId: pages[placementContext.placementIndex]?.id ?? pages[placementContext.placementIndex - 1]?.id ?? ""
  }, `Removed ${placementContext.placement.title} from the book.`);
}

function moveSection(sectionId: string, direction: number): void {
  const book = getActiveBook();
  if (!book || !direction) {
    return;
  }

  const sectionIndex = book.sections.findIndex((section) => section.id === sectionId);
  const sections = moveArrayItem(book.sections, sectionIndex, sectionIndex + direction);
  updateActiveBook({ ...book, sections }, { activeSectionId: sectionId, activePlacementId: "" }, "Section moved.");
}

function moveChapter(chapterId: string, direction: number): void {
  const context = findChapterContext(state, chapterId);
  if (!context || !direction) {
    return;
  }

  const chapters = moveArrayItem(context.section.chapters, context.chapterIndex, context.chapterIndex + direction);
  updateActiveBook({
    ...context.book,
    sections: context.book.sections.map((section) =>
      section.id === context.section.id ? { ...section, chapters } : section
    )
  }, {
    activeSectionId: context.section.id,
    activeChapterId: chapterId,
    activePlacementId: ""
  }, "Chapter moved.");
}

function movePlacement(placementId: string, direction: number): void {
  const context = findPlacementContext(state, placementId);
  if (!context || !direction) {
    return;
  }

  const pages = moveArrayItem(context.chapter.pages, context.placementIndex, context.placementIndex + direction);
  updateActiveBook({
    ...context.book,
    sections: context.book.sections.map((section) =>
      section.id === context.section.id
        ? {
            ...section,
            chapters: section.chapters.map((chapter) =>
              chapter.id === context.chapter.id ? { ...chapter, pages } : chapter
            )
          }
        : section
    )
  }, {
    activeSectionId: context.section.id,
    activeChapterId: context.chapter.id,
    activePlacementId: placementId
  }, "Page moved.");
}

function selectBook(bookId: string): void {
  const book = findBook(state, bookId);
  if (!book) {
    return;
  }

  const firstPlacement = getBookPlacements(book)[0];
  commitState({
    ...state,
    activeBookId: book.id,
    activeSectionId: book.sections[0]?.id ?? "",
    activeChapterId: book.sections[0]?.chapters[0]?.id ?? "",
    activePlacementId: firstPlacement?.id ?? ""
  }, `${book.title} selected.`);
}

function selectSection(sectionId: string): void {
  const context = findSectionContext(state, sectionId);
  if (!context) {
    return;
  }

  commitState({
    ...state,
    activeSectionId: sectionId,
    activeChapterId: context.section.chapters[0]?.id ?? "",
    activePlacementId: ""
  }, `${context.section.title} selected.`);
}

function selectChapter(chapterId: string): void {
  const context = findChapterContext(state, chapterId);
  if (!context) {
    return;
  }

  commitState({
    ...state,
    activeSectionId: context.section.id,
    activeChapterId: context.chapter.id,
    activePlacementId: ""
  }, `${context.chapter.title} selected.`);
}

function selectPlacement(placementId: string): void {
  const context = findPlacementContext(state, placementId);
  if (!context) {
    return;
  }

  commitState({
    ...state,
    activeSectionId: context.section.id,
    activeChapterId: context.chapter.id,
    activePlacementId: context.placement.id,
    activeImportedPageId: context.placement.importedPageId
  }, `${context.placement.title} selected.`);
}

function selectImportedPage(importedPageId: string): void {
  const importedPage = getImportedPageById(state, importedPageId);
  if (!importedPage) {
    return;
  }

  commitState({
    ...state,
    activeImportedPageId: importedPage.id
  }, `${importedPage.title} selected.`);
}

function getInitialBookTool(): BookTool {
  const params = new URLSearchParams(window.location.search);
  return normalizeBookTool(params.get("tool") ?? params.get("view")) ?? "compilation";
}

function applyLaunchRequest(): void {
  const params = new URLSearchParams(window.location.search);
  const tool = normalizeBookTool(params.get("tool") ?? params.get("view"));

  if (tool) {
    activeTool = tool;
  }

  const placementId = params.get("placementId") ?? params.get("placement");
  if (placementId && selectLaunchPlacement(placementId)) {
    return;
  }

  const importedPageId = params.get("importedPageId") ?? params.get("pageId") ?? params.get("page");
  if (importedPageId && selectLaunchImportedPage(importedPageId)) {
    return;
  }

  if (tool === "compilation") {
    setStatus("Compilation ready.");
  }
}

function normalizeBookTool(value: string | null | undefined): BookTool | null {
  switch (value?.trim().toLowerCase()) {
    case "book":
      return "book";
    case "page":
    case "pages":
      return "pages";
    case "compile":
    case "compilation":
    case "outline":
      return "compilation";
    default:
      return null;
  }
}

function selectLaunchPlacement(placementId: string): boolean {
  const context = findPlacementContext(state, placementId);
  if (!context) {
    return false;
  }

  state = normalizeJournalLabState({
    ...state,
    activeBookId: context.book.id,
    activeSectionId: context.section.id,
    activeChapterId: context.chapter.id,
    activePlacementId: context.placement.id,
    activeImportedPageId: context.placement.importedPageId
  });
  activeTool = "compilation";
  setStatus(`${context.placement.title} opened in Compilation.`);
  return true;
}

function selectLaunchImportedPage(importedPageId: string): boolean {
  const placementContext = findPlacementContextByImportedPageId(importedPageId);
  if (placementContext) {
    return selectLaunchPlacement(placementContext.placement.id);
  }

  const importedPage = getImportedPageById(state, importedPageId);
  if (!importedPage) {
    return false;
  }

  state = normalizeJournalLabState({
    ...state,
    activeImportedPageId: importedPage.id,
    activePlacementId: ""
  });
  activeTool = "compilation";
  setStatus(`${importedPage.title} selected. Place it into the book to compile it.`);
  return true;
}

function findPlacementContextByImportedPageId(importedPageId: string): ReturnType<typeof findPlacementContext> {
  for (const book of state.books) {
    for (const section of book.sections) {
      for (const chapter of section.chapters) {
        const placement = chapter.pages.find((entry) => entry.importedPageId === importedPageId);
        if (placement) {
          return findPlacementContext(state, placement.id);
        }
      }
    }
  }

  return null;
}

function selectTool(tool: string): void {
  const normalizedTool = normalizeBookTool(tool);
  if (!normalizedTool) {
    return;
  }

  activeTool = normalizedTool;
  render();
}

function updateActiveBookTitle(value: string): void {
  const book = getActiveBook();
  if (!book) {
    return;
  }

  updateActiveBook({ ...book, title: normalizeTitle(value, book.title) }, {}, "Book title updated.", false);
}

function updateSectionTitle(sectionId: string, value: string): void {
  const book = getActiveBook();
  if (!book) {
    return;
  }

  updateActiveBook({
    ...book,
    sections: book.sections.map((section) =>
      section.id === sectionId ? { ...section, title: normalizeTitle(value, section.title) } : section
    )
  }, { activeSectionId: sectionId, activePlacementId: "" }, "Section title updated.", false);
}

function updateChapterTitle(chapterId: string, value: string): void {
  const context = findChapterContext(state, chapterId);
  if (!context) {
    return;
  }

  updateActiveBook({
    ...context.book,
    sections: context.book.sections.map((section) =>
      section.id === context.section.id
        ? {
            ...section,
            chapters: section.chapters.map((chapter) =>
              chapter.id === chapterId ? { ...chapter, title: normalizeTitle(value, chapter.title) } : chapter
            )
          }
        : section
    )
  }, {
    activeSectionId: context.section.id,
    activeChapterId: chapterId,
    activePlacementId: ""
  }, "Chapter title updated.", false);
}

function updatePlacementTitle(placementId: string, value: string): void {
  const context = findPlacementContext(state, placementId);
  if (!context) {
    return;
  }

  updateActiveBook({
    ...context.book,
    sections: context.book.sections.map((section) =>
      section.id === context.section.id
        ? {
            ...section,
            chapters: section.chapters.map((chapter) =>
              chapter.id === context.chapter.id
                ? {
                    ...chapter,
                    pages: chapter.pages.map((placement) =>
                      placement.id === placementId ? { ...placement, title: normalizeTitle(value, placement.title) } : placement
                    )
                  }
                : chapter
            )
          }
        : section
    )
  }, {
    activeSectionId: context.section.id,
    activeChapterId: context.chapter.id,
    activePlacementId: placementId
  }, "Page title updated.", false);
}

function turnPage(direction: -1 | 1): void {
  const book = getActiveBook();
  if (!book) {
    return;
  }

  const placements = getBookPlacements(book);
  const currentIndex = placements.findIndex((placement) => placement.id === state.activePlacementId);
  const nextPlacement = placements[currentIndex + direction];
  if (!nextPlacement) {
    setStatus(direction > 0 ? "Last page." : "First page.");
    render();
    return;
  }

  selectPlacement(nextPlacement.id);
}

function canTurnPage(direction: -1 | 1): boolean {
  const book = getActiveBook();
  if (!book) {
    return false;
  }

  const placements = getBookPlacements(book);
  const currentIndex = placements.findIndex((placement) => placement.id === state.activePlacementId);
  return currentIndex >= 0 && Boolean(placements[currentIndex + direction]);
}

function setZoomIndex(nextIndex: number): void {
  zoomIndex = Math.max(0, Math.min(zoomLevels.length - 1, nextIndex));
  setStatus(`Page zoom ${zoomLevels[zoomIndex]}%.`);
  render();
}

function updateActiveBook(
  nextBook: JournalBook,
  pointerUpdates: Partial<Pick<JournalLabStateV1, "activeSectionId" | "activeChapterId" | "activePlacementId" | "activeImportedPageId">>,
  message: string,
  shouldRender = true
): void {
  commitState({
    ...state,
    ...pointerUpdates,
    books: state.books.map((book) =>
      book.id === nextBook.id
        ? { ...nextBook, updatedAt: new Date().toISOString() }
        : book
    )
  }, message, shouldRender);
}

function commitState(nextState: JournalLabStateV1, message: string, shouldRender = true): void {
  state = normalizeJournalLabState(nextState);
  saveJournalLabState(state);
  setStatus(message);
  if (shouldRender) {
    render();
  }
}

function setStatus(message: string): void {
  statusText = message;
}

function getActiveBook(): JournalBook | null {
  return findBook(state);
}

function getActiveBookSections(): JournalSection[] {
  return getActiveBook()?.sections ?? [];
}

function getActivePlacement(): JournalPagePlacement | null {
  return findPlacementContext(state)?.placement ?? null;
}

function getActiveImportedPage(): ImportedQuillPage | null {
  return getImportedPageById(state, state.activeImportedPageId);
}

function getSelectionLabel(
  section: JournalSection | null,
  chapter: JournalChapter | null,
  placement: JournalPagePlacement | null,
  importedPage: ImportedQuillPage | null
): string {
  if (placement) {
    return placement.title || importedPage?.title || "Placed page";
  }
  if (chapter) {
    return chapter.title;
  }
  if (section) {
    return section.title;
  }
  return "Nothing selected";
}

function getActionElement(target: EventTarget | null): HTMLElement | null {
  return target instanceof Element ? target.closest<HTMLElement>("[data-action]") : null;
}

function getChapterDropTarget(target: EventTarget | null): HTMLElement | null {
  return target instanceof Element ? target.closest<HTMLElement>("[data-chapter-drop-target]") : null;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
