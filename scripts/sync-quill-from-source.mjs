import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, isAbsolute, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const signetRoot = resolve(scriptDir, "..");
const quillSourceRoot = resolve(process.env.QUILL_SOURCE_ROOT ?? "D:\\Local Font Studio");

const sourceSrc = resolve(quillSourceRoot, "src");
const sourceAssets = resolve(quillSourceRoot, "public", "assets");
const targetModule = resolve(signetRoot, "src", "modules", "quill");
const targetAssets = resolve(signetRoot, "public", "assets");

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

function resetAndCopyDirectory(source, target, options = {}) {
  assertExists(source, "Source directory");
  assertInsideRoot(target, signetRoot);
  mkdirSync(dirname(target), { recursive: true });
  rmSync(target, { recursive: true, force: true });
  cpSync(source, target, {
    recursive: true,
    filter: (sourcePath) => !options.excludeRootFiles?.has(basename(sourcePath)),
  });
}

function rewriteHostedAssetPaths(target) {
  for (const entry of readdirSync(target, { withFileTypes: true })) {
    const entryPath = resolve(target, entry.name);

    if (entry.isDirectory()) {
      rewriteHostedAssetPaths(entryPath);
      continue;
    }

    if (!entry.isFile() || !/\.(css|ts|tsx)$/.test(entry.name) || statSync(entryPath).size > 2_000_000) {
      continue;
    }

    const source = readFileSync(entryPath, "utf8");
    const updated = entry.name.endsWith(".css")
      ? source
          .replaceAll('url("/assets/', 'url("./')
          .replaceAll("url('/assets/", "url('./")
      : source
          .replaceAll('"/assets/', '"./assets/')
          .replaceAll("'/assets/", "'./assets/");

    if (updated !== source) {
      writeFileSync(entryPath, updated);
    }
  }
}

resetAndCopyDirectory(sourceSrc, targetModule, {
  excludeRootFiles: new Set(["main.tsx", "pwa.ts"]),
});
resetAndCopyDirectory(sourceAssets, targetAssets);
rewriteHostedAssetPaths(targetModule);

console.log(`Synced Quill snapshot from ${quillSourceRoot}`);
