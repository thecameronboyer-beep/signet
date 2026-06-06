# CODEX INSTRUCTIONS - Signet And Seal

When making changes to Signet And Seal, always keep the source files updated.

## 1. Source Files Are The Authority

Any change to terminology, structure, layout, product direction, or philosophy must be reflected in the relevant source files.

Do not only update code.

If the app changes, update the documentation.

If the documentation changes, make sure the app still matches it.

## 2. Preserve Signet And Seal Terminology

Use the established Signet And Seal vocabulary consistently:

- Correspondent = person/contact
- Chapter = main topic
- Act = category/type inside a Chapter
- Synopsis = structured chapter-level knowledge
- Scene = specific subcategory inside an Act
- Dialogue = conversation inside a Scene
- Message = individual Dialogue entry
- Seal = user/correspondent identity mark
- Quill = writing, page creation, handwriting, and font studio
- Journal = project assembly from pages
- Library = collection/viewing for Journal projects, font assets, themes, preserved knowledge, and creative assets
- Guilds = collaborative communities

Avoid replacing these with generic app terms unless explicitly instructed.

Do not rename:

- Correspondent to Contact
- Act to Category
- Scene to Chat
- Synopsis to Summary
- Dialogue to Conversation
- Seal to Avatar
- Quill to Local Font Studio
- Journal to Notes

## 3. Maintain The Correspondence Hierarchy

The current structure is:

```text
Correspondent
  -> Chapter
     -> Synopsis
     -> Act
        -> Scene
           -> Dialogue
              -> Messages
```

A Chapter contains one Synopsis by default and Acts.

An Act contains Scenes.

A Scene contains Dialogue.

Dialogue contains Messages.

The Synopsis belongs to the Chapter, not to an individual Act or Scene.

## 4. Synopsis Behavior

The Synopsis is not a simple summary.

It is a structured knowledge record for the entire Chapter.

Each Act should have a corresponding section inside the Chapter Synopsis.

Each Scene should have a corresponding subsection inside its Act section.

Example:

```text
Food
- Synopsis
- Mexican Food
  - Birria
  - Mole Poblano
- Italian Food
  - Carbonara
  - Pasta Places
- Restaurants

Food Synopsis
- Mexican Food
  - Birria
  - Mole Poblano
- Italian Food
  - Carbonara
- Restaurants
```

## 5. Dialogue And Synopsis Relationship

Dialogue creates knowledge.

Synopsis preserves knowledge.

Scenes are where ideas are explored.

Synopses are where understanding is retained.

When implementing features, preserve this distinction.

## 6. AI Export Design

The Synopsis should be designed to export cleanly for AI use.

The user should be able to copy/export a Chapter Synopsis without exposing the full Dialogue history.

Export format should be structured, readable, and useful for planning, recommendations, research, and collaboration.

## 7. UI Principles

Signet And Seal should not feel like a generic messaging app.

Avoid endless chronological chat as the primary structure.

The interface should emphasize:

- Correspondents
- Journals
- Chapters
- Acts
- Scenes
- Synopses
- Dialogue
- Preserved knowledge

The top-left brand area should contain:

```text
[Seal] Signet And Seal
```

The sidebar should include:

- Correspondents
- Journals
- Quill
- Library
- Guilds
- Settings

## 8. Correspondent List

Each Correspondent should be displayed as:

```text
[Seal] Name
```

Clicking a Correspondent opens their Chapters.

Clicking a Chapter shows:

- Synopsis
- Acts

Clicking an Act shows:

- Scenes

Clicking a Scene opens Dialogue.

## 9. Quill Naming

The old working names "Font Studio" and "Local Font Studio" have been replaced by "Quill."

Use Quill everywhere going forward unless referencing legacy/internal migration notes.

Quill is where writing gets done.

Quill is where pages are created.

Quill is also the handwriting, font, rendering, symbol, and glyph creation system.

## 10. Journal Behavior

A user can have many Journal projects.

Journals are where pages are put together to make a project.

Do not force Journals into the Correspondence hierarchy.

Journals do not require:

- Chapters
- Acts
- Scenes
- Dialogue

Journals may contain:

- Quill pages
- Freeform writing
- Notes
- Images
- Attachments
- Quill symbols
- Links
- Checklists
- References
- Optional templates
- AI-assisted content

Journal structure should be optional.

Users may create folders, categories, tags, templates, or their own organizational systems, but the app should not require them.

Work may flow from Quill to Journal to Library, and selected content may later move into Correspondence.

## 11. Documentation Update Requirement

Whenever making a meaningful change, update the relevant documentation/source files.

At minimum, check whether the change affects:

- Roadmap
- Terminology
- Structure
- UI layout
- Correspondence model
- Journal model
- Quill
- Library
- Guilds
- Identity/seal system

If yes, update the appropriate source file in the same commit.

## 12. No Orphan Concepts

Do not introduce new product concepts without documenting:

- Name
- Purpose
- Where it appears in hierarchy
- Relationship to existing terms
- User-facing behavior

## 13. Consistency Rule

Before committing, verify:

- UI labels match Signet And Seal terminology
- Data models match the documented hierarchy
- Journal features do not accidentally inherit required Correspondence structure
- Docs match implemented behavior
- Old terms are not reintroduced
- Source files remain internally consistent

## 14. Preferred Design Direction

Signet And Seal is a system for organizing correspondence by meaning, not by chronology.

The product should support:

- Structured conversations
- Freeform private thought
- Persistent shared understanding
- Symbolic communication
- AI-readable context
- Personal and shared knowledge archives

## 15. Core Philosophy

Quill creates pages.

Journal assembles pages.

Correspondence moves language.

Library displays and preserves saved work.

Guilds evolve language.

Signet And Seal connects them all.

Dialogue creates knowledge.

Synopsis preserves knowledge.

Quill = Page Creation.

Journal = Project Assembly.

Correspondence = Shared Understanding.

Library = Collection And Viewing.

Guilds = Collective Understanding.
