export type AppView = "library" | "journal" | "quill" | "settings";

export type PageStatus = "draft" | "saved";

export interface QuillPage {
  id: string;
  projectId: string;
  title: string;
  excerpt: string;
  body: string;
  status: PageStatus;
  updatedAt: string;
  tags: string[];
  pinned?: boolean;
}

export interface JournalProject {
  id: string;
  name: string;
  description: string;
  pageCount: number;
  accent: string;
  stage: "drafting" | "assembling" | "ready";
}

export interface LibraryItem {
  id: string;
  title: string;
  kind: "journal project" | "font asset" | "theme";
  description: string;
  updatedAt: string;
  accent: string;
}
