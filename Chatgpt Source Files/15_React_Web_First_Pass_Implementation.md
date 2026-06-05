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
- Local mock data
- Local browser storage
- Simple typed view-state navigation

The prototype is local-first.

There is no backend, authentication, real messaging, or Capacitor wrapper in this pass.

Capacitor remains the intended future Android packaging path after the web app stabilizes.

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

## Included Views

- Library
- Journal
- Quill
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

- `npm install` completes with no reported vulnerabilities
- `npm run build` passes
- Vite dev server launches
- Actual dev URL is `http://127.0.0.1:5175/` because ports `5173` and `5174` were already in use
- Browser smoke test passes
- Phone-sized viewport `390x844` works
- Desktop viewport works
- Library loads first
- New page opens Quill
- Page edits and saved state update through local browser storage
- Journal view opens
- Quill view opens
- Settings view opens
- Settings no longer lists Local Font Studio or Journal Lab as separate modules
- Runtime UI no longer contains fictional demo Correspondents
- Runtime UI no longer contains seeded demo pages or demo Library assets

Smoke test screenshots are local-only artifacts under:

```text
D:\Signet\.local-dev\screenshots
```

Updated smoke screenshots include:

```text
mobile-library-updated.png
mobile-quill-updated.png
```

## Documentation Rule

Any meaningful change to Signet terminology, product direction, layout, hierarchy, or implementation focus should update the relevant source files in the same work.
