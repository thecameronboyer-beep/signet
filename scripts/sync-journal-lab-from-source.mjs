import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, isAbsolute, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const signetRoot = resolve(scriptDir, "..");
const journalLabSourceRoot = resolve(process.env.JOURNAL_LAB_SOURCE_ROOT ?? "D:\\Journal Lab");

const sourceSrc = resolve(journalLabSourceRoot, "src");
const sourcePublic = resolve(journalLabSourceRoot, "public");
const targetModule = resolve(signetRoot, "src", "modules", "journal-lab");
const targetPublic = resolve(signetRoot, "public", "journal-lab");

function assertInsideRoot(target, root) {
  const relativePath = relative(root, target);

  if (!relativePath || relativePath.startsWith("..") || isAbsolute(relativePath)) {
    throw new Error(`Refusing to modify path outside ${root}: ${target}`);
  }
}

function assertExists(path, label) {
  if (!existsSync(path)) {
    throw new Error(`${label} was not found: ${path}`);
  }
}

function resetAndCopyDirectory(source, target) {
  assertExists(source, "Source directory");
  assertInsideRoot(target, signetRoot);
  mkdirSync(dirname(target), { recursive: true });
  rmSync(target, { recursive: true, force: true });
  cpSync(source, target, { recursive: true });
}

resetAndCopyDirectory(sourceSrc, targetModule);
resetAndCopyDirectory(sourcePublic, targetPublic);

console.log(`Synced Journal Lab snapshot from ${journalLabSourceRoot}`);
