# React Web First Pass Implementation

This file records the active React implementation direction for Signet.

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
- A multi-page Vite build for the Signet shell and Quill snapshot
- Local mock data
- Local browser storage
- Simple typed view-state navigation

The prototype is local-first.

There is no backend, authentication, real messaging, or Capacitor wrapper in this pass.

Capacitor remains the intended future Android packaging path after the web app stabilizes.

## Hosted Browser Build

Signet can be published as a static GitHub Pages browser build for phone testing away from the local network.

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

Signet should feel like a slow, intentional private writing workspace.

The current app model is:

```text
Quill creates pages.
Journal assembles pages into projects.
Library displays Journal projects, font assets, themes, and saved materials.
```

Correspondence remains a future optional sharing area, not an active demo surface.

## Quill Snapshot Integration

Quill is currently integrated as a copied snapshot from:

```text
D:\Local Font Studio
```

Signet owns these wrapper files:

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

Refresh the Signet copy with:

```text
npm run sync:quill
```

The upstream Quill app remains `D:\Local Font Studio`. Signet should not hand-edit copied Quill internals unless the same change is intended to be applied upstream later.

The copied Quill module keeps Quill's existing local storage keys, including `local-font-studio:*`, so future refreshes remain low-friction.

Quill's standalone service worker is not registered in Signet in this pass.

Journal Lab is not imported yet. It waits for the cleaned/gutted Journal Lab source.

## Included Views

- Library
- Journal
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

Verified in the local workspace:

- `npm install pixi.js @capacitor/core @capacitor/filesystem @capacitor/share` completes with no reported vulnerabilities
- `npm run build` passes
- Existing Vite dev server is available at `http://127.0.0.1:5175/`
- Browser smoke test passes for `/` and `/quill.html`
- Phone-sized viewport `390x844` works
- Desktop viewport works
- Library loads first
- Quill navigation opens `/quill.html`
- Journal view opens
- Quill snapshot opens
- Quill preview surface renders
- Quill Design mode opens the glyph editor canvas
- Quill font preset asset `/assets/fonts/presets/Fredoka.ttf` returns HTTP 200
- Settings view opens
- Settings no longer lists Local Font Studio or Journal Lab as separate modules
- Runtime UI no longer contains fictional demo Correspondents
- Runtime UI no longer contains seeded demo pages or demo Library assets

## Documentation Rule

Any meaningful change to Signet terminology, product direction, layout, hierarchy, or implementation focus should update the relevant source files in the same work.
