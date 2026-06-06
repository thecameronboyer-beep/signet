import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { SignetNav } from "./components/SignetNav";
import QuillApp from "./modules/quill/App";
import "./modules/quill/styles.css";
import "./signetNav.css";
import "./quillEntry.css";

createRoot(document.getElementById("quill-root") as HTMLElement).render(
  <StrictMode>
    <SignetNav activeItem="quill" />
    <QuillApp />
  </StrictMode>,
);
