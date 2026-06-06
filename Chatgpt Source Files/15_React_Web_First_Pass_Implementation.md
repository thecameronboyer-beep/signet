# React Web First Pass Implementation

This file records the active React implementation direction for Signet And Seal.

## Status

Status: active implementation target.

The previous native Android prototype has been retired.

The React app lives at:

```text
D:\Signet
```

## Implementation Direction

The first React pass uses:

- Vite
- React
- TypeScript
- lucide-react icons
- A multi-page Vite build for the Signet And Seal shell, Journal Lab snapshot, and Quill snapshot
- Local mock data
- Local browser storage
- Simple typed view-state navigation

The prototype is local-first.

There is no backend, authentication, real messaging, or Capacitor wrapper in this pass.

Capacitor remains the intended future Android packaging path after the web app stabilizes.

## Hosted Browser Build

Signet And Seal can be published as a static GitHub Pages browser build for phone testing away from the local network.

The public browser URL is:

```text
https://thecameronboyer-beep.github.io/signet/
```

The publish workflow is:

```text
npm run publish:browser
```

That command builds the Vite app and copies `dist` into `docs` for GitHub Pages.

The Vite build uses a relative base path so the app works from the `/signet/` repository path.

## Seed Data Policy

The active React prototype should not ship with fictional demo people, sample correspondence, or prewritten sample pages.

The initial runtime state uses:

- One neutral `Unsorted Pages` Journal workspace
- No seeded Quill pages
- No seeded Library assets

The page storage key was advanced to `signet.quillPages.v3` so older browser sessions with first-pass demo pages do not reload those examples.

## First-Pass Product Focus

The first screen is the Library.

Signet And Seal should feel like a slow, intentional private writing workspace.

The current app model is:

```text
Quill creates pages.
Journal assembles pages into projects.
Library displays Journal projects, font assets, themes, and saved materials.
```

Correspondence remains a future optional sharing area, not an active demo surface.

## Journal Lab Snapshot Integration

Journal Lab is currently integrated as a copied snapshot from:

```text
D:\Journal Lab
```

Current committed snapshot in this repo:

```text
20d8541 Rebuild Journal Lab canvas UI
```

Signet And Seal owns these wrapper files:

```text
journal-lab.html
src\journalLabEntry.ts
src\journalLabEntry.css
```

The copied Journal Lab source lives at:

```text
src\modules\journal-lab
```

Journal Lab public runtime assets live under:

```text
public\journal-lab
```

Refresh the Signet And Seal copy with:

```text
npm run sync:journal-lab
```

The upstream Journal Lab app remains `D:\Journal Lab`. Signet And Seal should not hand-edit copied Journal Lab internals unless the same change is intended to be applied upstream later.

The copied Journal Lab module keeps Journal Lab's existing storage keys:

```text
journal-lab.book-builder.v1
journal-lab-book-builder
```

Journal Lab's standalone service worker is copied as metadata/source material but is not registered in Signet And Seal.

The hosted Journal Lab URL is:

```text
https://thecameronboyer-beep.github.io/signet/journal-lab.html
```

## Quill Snapshot Integration

Quill is currently integrated as a copied snapshot from:

```text
D:\Local Font Studio
```

Current committed snapshot in this repo:

```text
a04b075 Remove seal maker
```

Signet And Seal owns these wrapper files:

```text
quill.html
src\quillEntry.tsx
src\quillEntry.css
```

The copied Quill source lives at:

```text
src\modules\quill
```

Quill public runtime assets live under:

```text
public\assets
```

Refresh the Signet And Seal copy with:

```text
npm run sync:quill
```

The upstream Quill app remains `D:\Local Font Studio`. Signet And Seal should not hand-edit copied Quill internals unless the same change is intended to be applied upstream later.

The copied Quill module keeps Quill's existing local storage keys, including `local-font-studio:*`, so future refreshes remain low-friction.

Quill's standalone service worker is not registered in Signet And Seal in this pass.

## Included Views

- Library
- Journal Lab snapshot at `/journal-lab.html`
- Quill snapshot at `/quill.html`
- Settings

## Future Modules

The app architecture should remain ready for:

- Quill handwriting, rendering, page creation, Seals, emblems, fonts, and symbolic assets
- Journal project assembly
- Library preservation
- Optional Correspondence
- Guilds
- Capacitor Android packaging

## Design Direction

The React app should be mobile-first and Android-phone friendly.

The visual style should be:

- Serious
- Quiet
- Personal
- Writing-focused
- Warm paper and ink based
- Accented with restrained wax-red Seal color

The app should not open to a marketing homepage.

## Current Verification Status

Verified in the local workspace on June 5, 2026:

- `npm run sync:journal-lab` passes
- `npm run build` passes
- `npm run publish:browser` passes and refreshes `docs`
- `dist` and `docs` contain `index.html`, `quill.html`, and `journal-lab.html`
- `dist` and `docs` contain namespaced Journal Lab assets under `journal-lab`
- Local Vite preview returns HTTP 200 for `/`, `/journal-lab.html`, `/quill.html`, and `/journal-lab/journal-lab.webmanifest`
- Journal navigation opens `/journal-lab.html`
- Journal Lab snapshot opens from the Signet And Seal wrapper
- Journal Lab return control links back to `./`
- Quill navigation still opens `/quill.html`
- Journal Lab keeps its original storage keys: `journal-lab.book-builder.v1` and `journal-lab-book-builder`
- The Signet And Seal Journal Lab wrapper does not register Journal Lab's standalone service worker
- Settings no longer lists Local Font Studio as a separate module
- Runtime UI no longer contains fictional demo Correspondents
- Runtime UI no longer contains seeded demo pages or demo Library assets

## Documentation Rule

Any meaningful change to Signet And Seal terminology, product direction, layout, hierarchy, or implementation focus should update the relevant source files in the same work.
