import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        journalLab: resolve(projectRoot, "journal-lab.html"),
        main: resolve(projectRoot, "index.html"),
        quill: resolve(projectRoot, "quill.html"),
      },
    },
  },
});
