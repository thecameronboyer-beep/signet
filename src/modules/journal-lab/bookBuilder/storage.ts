import {
  createImportedTextPageRecord,
  createImportedPageRecord,
  createDefaultJournalLabState,
  getQuillPageFileStem,
  isSupportedQuillPageImageFile,
  isSupportedQuillPageTextFile,
  isSupportedQuillPageFile,
  migrateLegacyJournalLabState,
  normalizeJournalLabState
} from "./state";
import type { ImportedQuillPage, JournalLabStateV1 } from "./types";

const journalLabStateStorageKey = "journal-lab.book-builder.v1";
const legacyLabStateStorageKey = "idle-town.inventory-lab.draft.v1";
const imageDbName = "journal-lab-book-builder";
const imageDbStoreName = "quill-page-images";
const imageDbVersion = 1;

type StoredPageImage = {
  id: string;
  blob: Blob;
  mimeType: string;
  storedAt: string;
};

export function loadJournalLabState(): { migrated: boolean; state: JournalLabStateV1 } {
  const storedState = readJsonFromStorage(journalLabStateStorageKey);
  if (storedState) {
    return { migrated: false, state: normalizeJournalLabState(storedState) };
  }

  const legacyState = readJsonFromStorage(legacyLabStateStorageKey);
  const migratedState = legacyState ? migrateLegacyJournalLabState(legacyState) : null;
  if (migratedState) {
    return { migrated: true, state: migratedState };
  }

  return { migrated: false, state: createDefaultJournalLabState() };
}

export function saveJournalLabState(state: JournalLabStateV1): void {
  window.localStorage.setItem(journalLabStateStorageKey, JSON.stringify(normalizeJournalLabState(state)));
}

export async function importQuillPageFiles(files: File[]): Promise<ImportedQuillPage[]> {
  const importedPages: ImportedQuillPage[] = [];
  const imageFiles = files.filter(isSupportedQuillPageImageFile);
  const textFiles = files.filter(isSupportedQuillPageTextFile);
  const textByStem = new Map<string, { filename: string; text: string }>();

  for (const file of textFiles) {
    const text = await readQuillPageText(file);
    if (text) {
      textByStem.set(getQuillPageFileStem(file.name), { filename: file.name, text });
    }
  }

  for (const file of imageFiles) {
    if (!isSupportedQuillPageFile(file)) {
      continue;
    }

    const dimensions = await getImageDimensions(file);
    const textSidecar = textByStem.get(getQuillPageFileStem(file.name));
    const page = createImportedPageRecord(file, dimensions, textSidecar?.text ?? "");
    await putImportedPageImage(page.id, file);
    importedPages.push(page);
    textByStem.delete(getQuillPageFileStem(file.name));
  }

  for (const textSidecar of textByStem.values()) {
    importedPages.push(createImportedTextPageRecord({
      name: textSidecar.filename,
      type: getTextMimeType(textSidecar.filename)
    }, textSidecar.text));
  }

  return importedPages;
}

export async function getImportedPageImageBlob(pageId: string): Promise<Blob | null> {
  const db = await openImageDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(imageDbStoreName, "readonly");
    const store = transaction.objectStore(imageDbStoreName);
    const request = store.get(pageId);
    request.onerror = () => reject(request.error ?? new Error("Could not load page image."));
    request.onsuccess = () => {
      const record = request.result as StoredPageImage | undefined;
      resolve(record?.blob ?? null);
    };
  });
}

export async function putImportedPageImage(pageId: string, blob: Blob): Promise<void> {
  const db = await openImageDb();
  await new Promise<void>((resolve, reject) => {
    const transaction = db.transaction(imageDbStoreName, "readwrite");
    const store = transaction.objectStore(imageDbStoreName);
    const request = store.put({
      id: pageId,
      blob,
      mimeType: blob.type || "image/png",
      storedAt: new Date().toISOString()
    } satisfies StoredPageImage);
    request.onerror = () => reject(request.error ?? new Error("Could not save page image."));
    request.onsuccess = () => resolve();
  });
}

export async function deleteImportedPageImage(pageId: string): Promise<void> {
  const db = await openImageDb();
  await new Promise<void>((resolve, reject) => {
    const transaction = db.transaction(imageDbStoreName, "readwrite");
    const store = transaction.objectStore(imageDbStoreName);
    const request = store.delete(pageId);
    request.onerror = () => reject(request.error ?? new Error("Could not delete page image."));
    request.onsuccess = () => resolve();
  });
}

export async function cleanupImportedPageImages(validPageIds: Set<string>): Promise<void> {
  const db = await openImageDb();
  await new Promise<void>((resolve, reject) => {
    const transaction = db.transaction(imageDbStoreName, "readwrite");
    const store = transaction.objectStore(imageDbStoreName);
    const request = store.openCursor();
    request.onerror = () => reject(request.error ?? new Error("Could not clean page images."));
    request.onsuccess = () => {
      const cursor = request.result;
      if (!cursor) {
        resolve();
        return;
      }

      if (!validPageIds.has(String(cursor.key))) {
        cursor.delete();
      }
      cursor.continue();
    };
  });
}

function readJsonFromStorage(key: string): unknown | null {
  const raw = window.localStorage.getItem(key);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as unknown;
  } catch {
    return null;
  }
}

async function getImageDimensions(file: File): Promise<{ width: number; height: number }> {
  if ("createImageBitmap" in window) {
    try {
      const bitmap = await createImageBitmap(file);
      const dimensions = { width: bitmap.width, height: bitmap.height };
      bitmap.close();
      return dimensions;
    } catch {
      // Some browsers decline small or unusual image blobs here. The HTMLImageElement path is slower but broader.
    }
  }

  const url = URL.createObjectURL(file);
  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error("Could not read image dimensions."));
      element.src = url;
    });
    return { width: image.naturalWidth, height: image.naturalHeight };
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function readQuillPageText(file: File): Promise<string> {
  const rawText = await file.text();
  const filename = file.name.toLowerCase();
  const mimeType = file.type.toLowerCase();

  if (filename.endsWith(".json") || mimeType === "application/json") {
    return extractTextFromJson(rawText);
  }

  if (filename.endsWith(".html") || filename.endsWith(".htm") || mimeType === "text/html") {
    const parsed = new DOMParser().parseFromString(rawText, "text/html");
    return parsed.body.textContent?.replace(/\n{3,}/g, "\n\n").trim() ?? "";
  }

  return rawText.trim();
}

function extractTextFromJson(rawText: string): string {
  try {
    const value = JSON.parse(rawText) as unknown;
    const extracted = extractTextFromUnknown(value);
    return extracted.replace(/\n{3,}/g, "\n\n").trim();
  } catch {
    return rawText.trim();
  }
}

function extractTextFromUnknown(value: unknown): string {
  if (typeof value === "string") {
    return value;
  }

  if (Array.isArray(value)) {
    return value.map(extractTextFromUnknown).filter(Boolean).join("");
  }

  if (!value || typeof value !== "object") {
    return "";
  }

  const object = value as Record<string, unknown>;
  if (Array.isArray(object.ops)) {
    return object.ops.map((op) => {
      if (!op || typeof op !== "object") {
        return "";
      }

      const insert = (op as Record<string, unknown>).insert;
      return typeof insert === "string" ? insert : "";
    }).join("");
  }

  for (const key of ["plainText", "textContent", "text", "body", "content"]) {
    const candidate = object[key];
    if (typeof candidate === "string" && candidate.trim()) {
      return candidate;
    }
  }

  return Object.values(object).map(extractTextFromUnknown).filter(Boolean).join("\n");
}

function getTextMimeType(filename: string): string {
  const lower = filename.toLowerCase();
  if (lower.endsWith(".json")) {
    return "application/json";
  }
  if (lower.endsWith(".html") || lower.endsWith(".htm")) {
    return "text/html";
  }
  if (lower.endsWith(".md") || lower.endsWith(".markdown")) {
    return "text/markdown";
  }
  return "text/plain";
}

function openImageDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(imageDbName, imageDbVersion);

    request.onerror = () => reject(request.error ?? new Error("Could not open Journal Lab image storage."));
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(imageDbStoreName)) {
        db.createObjectStore(imageDbStoreName, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
  });
}
