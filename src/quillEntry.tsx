import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import QuillApp from "./modules/quill/App";
import "./modules/quill/styles.css";
import "./quillEntry.css";

createRoot(document.getElementById("quill-root") as HTMLElement).render(
  <StrictMode>
    <a className="signet-quill-return" href="./" aria-label="Return to Signet Library">
      Signet
    </a>
    <QuillApp />
  </StrictMode>,
);
