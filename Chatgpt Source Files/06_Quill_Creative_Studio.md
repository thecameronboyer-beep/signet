# Quill Creative Studio

Quill is Signet And Seal's writing and page creation studio.

Quill is the new name for Font Studio and Local Font Studio.

There is no separate Local Font Studio module. Local Font Studio is Quill.

Quill is where writing gets done.

Quill is where pages are created.

Quill is also responsible for creating fonts, handwriting tools, Seals, emblems, symbols, and expressive assets.

## Current Implementation

The current Signet And Seal implementation includes Quill as a copied snapshot from:

```text
D:\Local Font Studio
```

Current committed snapshot in this repo:

```text
a04b075 Remove seal maker
```

The upstream Quill app remains in `D:\Local Font Studio`. Signet And Seal keeps a copied runtime under `src\modules\quill` and opens it through `quill.html`.

Refresh the Signet And Seal copy with:

```text
npm run sync:quill
```

For now, the copied Quill module keeps Quill's existing internal storage keys, including `local-font-studio:*`, so future source refreshes stay mechanical.

The Signet And Seal copy does not register Quill's standalone service worker. Signet And Seal PWA/offline behavior remains separate.

## Main Purpose

Quill gives users tools to write, create pages, render handwriting, and create expressive assets.

Pages and assets created in Quill can be used throughout Signet And Seal.

Users design their Seal in Quill.

The Seal displays the user's Emblem and appears beside their name and at the top of their profile.

## Possible Features

Quill features may include:

- Page Creation
- Writing Tools
- Handwriting Rendering
- Font Creation
- AI Handwriting Fonts
- Seal Creation
- Emblem Creation
- Sticker Creation
- Symbol Systems
- Creative Asset Management

## Page Creation

Quill is the primary place where users write and create pages.

Pages created in Quill may later be assembled into Journal projects.

Pages may include:

- Long-form writing
- Handwriting rendering
- Images
- Symbols
- Page themes
- Draft and saved states

## Font Creation

Quill can help users create fonts that represent their personal communication style.

This may include:

- Custom letterforms
- Handwriting-inspired fonts
- AI-generated handwriting fonts
- Font editing tools
- Font previews

## Emblem Creation

Quill can help users create the Emblem that appears on their Seal.

This may include:

- Personal marks
- Seals
- Crests
- Icons
- Decorative symbols

## Sticker Creation

Quill can help users create reusable stickers for expressive communication.

These stickers can become part of My Signet or a shared Guild asset set.

## Symbol Systems

Quill can help users create systems of custom symbols.

Symbol systems may be personal, decorative, fictional, private, or community-based.

## Creative Asset Management

Quill may include tools for writing, organizing, editing, previewing, and exporting pages or creative assets before they become part of a Journal project or preserved materials in the Library.

## Relationship To The Library

Quill creates pages, language, symbols, fonts, and expressive assets.

The Library preserves language, structured knowledge, and reusable materials.

Pages and assets created in Quill can become part of:

- My Signet
- Journals
- Correspondence
- Guilds
- Shared creative collections
