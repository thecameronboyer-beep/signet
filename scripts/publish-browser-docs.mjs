import { cp, mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const workspaceRoot = process.cwd();
const distRoot = path.resolve(workspaceRoot, "dist");
const docsRoot = path.resolve(workspaceRoot, "docs");

function assertInsideWorkspace(targetPath) {
  const relativePath = path.relative(workspaceRoot, targetPath);

  if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
    throw new Error(`Refusing to publish outside the workspace: ${targetPath}`);
  }
}

async function main() {
  assertInsideWorkspace(distRoot);
  assertInsideWorkspace(docsRoot);

  await rm(docsRoot, { force: true, recursive: true });
  await mkdir(docsRoot, { recursive: true });

  const entries = await readdir(distRoot);

  for (const entry of entries) {
    await cp(path.join(distRoot, entry), path.join(docsRoot, entry), { recursive: true });
  }

  await writeFile(path.join(docsRoot, ".nojekyll"), "");

  console.log("Published browser build to docs/ for GitHub Pages.");
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
