# Signet And Seal Roadmap

This roadmap describes the intended build order for Signet And Seal.

The roadmap should stay aligned with the source files. When product direction changes, this file should be updated alongside the relevant terminology, structure, UI, Quill, Journals, Library, Guilds, and correspondence model documents.

## Roadmap Principle

Signet And Seal is not a generic messaging app.

Signet And Seal is a system for organizing correspondence by meaning, preserving knowledge, and expressing identity through language, symbols, and Seals.

Core philosophy:

```text
Quill creates pages.
Journal assembles pages.
Correspondence moves language.
Library displays and preserves saved work.
Guilds evolve language.
Signet And Seal connects them all.

Dialogue creates knowledge.
Synopsis preserves knowledge.
```

## Current Source Foundation

Status: in progress

Current implementation note:

- Signet And Seal now opens a copied Quill snapshot at `quill.html`.
- The Quill upstream remains `D:\Local Font Studio`.
- Future Quill updates should be refreshed into Signet And Seal with `npm run sync:quill`.
- Signet And Seal now opens a copied Journal Lab snapshot at `journal-lab.html`.
- The Journal Lab upstream remains `D:\Journal Lab`.
- Future Journal Lab updates should be refreshed into Signet And Seal with `npm run sync:journal-lab`.

The first source pass defines:

- Signet And Seal as the full platform
- My Signet or Signet And Seal Profile as the user's identity/profile area
- Correspondents as top-level people or relationship entries
- Chapters as main topics
- Acts as categories or types inside Chapters
- Scenes as specific subcategories inside Acts
- Dialogue as the conversation inside a Scene
- Messages as individual Dialogue entries
- Synopses as structured Chapter-level knowledge
- Seals as user or Correspondent identity marks created in Quill
- Quill as the writing, page creation, handwriting, and font studio
- Journals as project assembly spaces for pages
- Library as the collection for viewing Journal projects, font assets, themes, structured knowledge, and creative assets
- Guilds as collaborative communities

Primary source files:

- `00_Project_Overview.md`
- `01_Core_Principles.md`
- `02_Product_Terminology.md`
- `03_Signet_Identity_System.md`
- `04_Correspondence_Chapters_and_Stories.md`
- `05_Guilds.md`
- `06_Quill_Creative_Studio.md`
- `07_Library_Asset_System.md`
- `08_Feature_Map.md`
- `09_Product_Philosophy.md`
- `10_Open_Questions_and_Future_Ideas.md`
- `11_Acts_Scenes_and_Synopsis.md`
- `12_Roadmap.md`
- `13_Journals.md`
- `14_Android_First_Pass_Implementation.md`
- `CODEX_INSTRUCTIONS_SIGNET.md`

## Phase 1: Product Model Lock

Goal: make the product language and hierarchy stable enough to design against.

Key decisions:

- Correspondent is the top-level relationship object.
- The user's identity mark is called a Seal.
- Signet And Seal is the app, My Signet or Signet And Seal Profile is the identity/profile area, Seal is the designed identity mark, and Emblem is the image placed on the Seal.
- Each Chapter has one Synopsis by default.
- Chapter is the main topic.
- Act is the category or type inside a Chapter.
- Scene is the specific subcategory inside an Act.
- Dialogue is the actual correspondence messages inside a Scene.
- Each Act has one corresponding section inside the Chapter Synopsis by default.
- Each Scene has one corresponding subsection inside its Act section by default.
- Acts and Scenes replace most nested Chapter needs.
- Nested Chapters are reserved for rare cases where a subtopic needs its own Synopsis, Acts, and Scenes.
- The Library preserves both structured knowledge and creative assets.
- A user can have many Journal projects.
- Journals assemble pages into projects.
- Journals are not required to use Chapters, Acts, Scenes, or Dialogue.
- Pages are created in Quill.
- Journal projects may move into the Library and selected content may later move into Correspondence.

Deliverables:

- Finalized terminology source file
- Finalized correspondence hierarchy
- Updated open questions
- First product architecture sketch

Exit criteria:

- No major terms are still competing with generic app terms.
- The hierarchy is clear enough to implement without reinterpretation.

## Phase 2: Interface Architecture

Goal: define the first usable Signet And Seal interface before code implementation.

Required layout direction:

```text
[Seal] Signet And Seal

Sidebar
- Correspondents
- Journals
- Quill
- Library
- Guilds
- Settings

Main Area
- Selected Correspondent
- Chapters
- Synopsis
- Acts
- Scenes
- Dialogue
```

Core UI flows:

- Open Signet And Seal
- View Correspondents
- View Journals
- Select a Correspondent
- View that Correspondent's Chapters
- Select a Chapter
- See the Chapter Synopsis and Acts
- Select an Act
- See the Act's Scenes
- Select a Scene
- Open Dialogue
- Add Messages
- Update or view the Chapter Synopsis

Deliverables:

- App shell wireframe
- Correspondent list design
- Chapter, Act, and Scene navigation design
- Dialogue view design
- Synopsis view design
- Journal list and Page design
- Empty states for Correspondents, Chapters, Acts, Scenes, and Synopsis
- Empty states for Journals and Journal Entries

Exit criteria:

- The app does not visually default to an endless chat stream.
- The user can understand where knowledge lives versus where Dialogue happens.

## Phase 3: Core Data Model

Goal: define the first data structure before building user-facing behavior.

Core entities:

- User
- My Signet or Signet And Seal Profile
- Seal
- Emblem
- Journal
- Page
- Journal Template
- Correspondent
- Chapter
- Synopsis
- Synopsis Section
- Act
- Scene
- Dialogue
- Message
- Library Item
- Quill Asset
- Guild

Core relationships:

```text
User
  -> My Signet
     -> Seal
        -> Emblem

User
  -> Journals
     -> Journal Entries

User
  -> Correspondents
     -> Chapters
        -> Synopsis
           -> Synopsis Sections
        -> Acts
           -> Scenes
              -> Dialogue
                 -> Messages
```

Rules:

- A Chapter contains a Synopsis and Acts.
- A Chapter has one Synopsis by default.
- The Synopsis is user curated by default, with freedom for the user to adjust structure, fields, and sections.
- An Act contains Scenes.
- A Scene contains Dialogue.
- Dialogue contains Messages.
- The Synopsis belongs to the Chapter.
- Each Act should have a corresponding Synopsis Section.
- Each Scene should have a corresponding Synopsis subsection inside its Act section.
- Messages should not replace Synopsis knowledge.
- Synopsis knowledge should be exportable without full Dialogue.
- A user can have many Journals.
- Journals are private and freeform by default.
- Journal organization is optional.
- Journal Entries may use optional templates.
- Journal ideas may be shared into Correspondence.

Deliverables:

- Data model document
- Entity relationship notes
- Permissions notes
- Privacy notes
- Export format notes

Exit criteria:

- The model supports the documented hierarchy.
- The model can support AI-readable Synopsis exports later.

## Phase 4: Library, Journal, And Quill MVP

Goal: build the first private writing and project workspace inside Signet And Seal.

Implementation note: the current Quill milestone starts with the real handwriting/font studio snapshot, and the current Journal milestone starts with the real Journal Lab snapshot. Direct automatic Quill-to-Journal data flow remains future work, but Journal Lab can import supported Quill page files.

MVP scope:

- Open a mobile-first Library
- View Journal projects, font assets, themes, and saved materials
- Open Quill from Signet And Seal
- Create writing, font, handwriting, and expressive assets in Quill
- Assemble pages into Journal projects
- Search pages and Library items
- Filter pages by saved, draft, and pinned state
- Add optional templates
- Organize Journals with optional folders, categories, or tags
- Share a Journal idea into Correspondence

MVP exclusions:

- Advanced drawing tools
- Complex attachment management
- Automated AI research agents
- Full Library preservation workflow
- Real messaging
- Full Quill editor
- Capacitor Android wrapper

Deliverables:

- Working React app shell
- Library view
- Journal Lab snapshot entry
- Quill snapshot entry
- Local mock data
- Local browser storage for entry edits
- Optional template picker
- Basic organization tools
- Share to Correspondence flow

Exit criteria:

- A user can open the real Quill studio from Signet And Seal.
- A user can open Journal Lab from Signet And Seal and assemble pages into a Journal project.
- A user can view projects and assets in the Library.
- The app opens to the actual Library experience, not a landing page.

## Phase 5: Correspondence MVP

Goal: add the first meaningful optional sharing experience after the Library, Journal, and Quill flow is usable.

MVP scope:

- Create or view Correspondents
- Display Correspondents as `[Seal] Name`
- Create Chapters for a Correspondent
- Open a Chapter
- View the Chapter Synopsis
- Create Acts inside the Chapter
- Create Scenes inside an Act
- Open a Scene
- Send and view Messages inside Dialogue
- Keep Dialogue separate from Synopsis
- Share selected Journal ideas into Correspondence

MVP navigation:

```text
Correspondent
  -> Chapter
     -> Synopsis
     -> Act
        -> Scene
           -> Dialogue
              -> Messages
```

MVP exclusions:

- Full Quill editor
- Full Guild system
- Advanced Library system
- Automated AI Synopsis generation
- Public asset sharing
- Complex notification systems

Deliverables:

- Correspondent list
- Chapter view
- Act list
- Scene list
- Dialogue view
- Manual Synopsis view
- Share from Journal to Correspondence flow

Exit criteria:

- A user can organize a Chapter into Acts.
- A user can hold a real conversation inside a Scene.
- A user can preserve what was learned in the Chapter Synopsis.
- The app feels structurally different from a generic chat app.

## Phase 6: Synopsis System

Goal: make Synopses useful as structured knowledge records.

Capabilities:

- Create Synopsis Sections automatically for each Act.
- Create Synopsis subsections automatically for each Scene.
- Edit Synopsis Sections manually.
- Add structured fields to Synopsis Sections.
- Preserve likes, dislikes, plans, notes, decisions, and questions.
- Link Synopsis Sections back to their Acts and Scenes.
- Export a Chapter Synopsis without exporting full Dialogue.

Example fields:

- Shared Likes
- Shared Dislikes
- Person A Likes
- Person B Likes
- Want To Try
- Favorites
- Wishlist
- Visited
- Notes
- Decisions
- Open Questions

Deliverables:

- Manual Synopsis editor
- Structured Synopsis field types
- Copy/export action
- Basic export format

Exit criteria:

- A user can use a Synopsis for meal planning, travel planning, project planning, recommendations, research, or AI collaboration without exposing the full Dialogue history.

## Phase 7: Library MVP

Goal: give preserved knowledge and reusable materials a home.

Library responsibilities:

- Preserve language
- Preserve structured knowledge
- Preserve reusable materials
- Organize exported Synopses
- Organize selected Journal-originated knowledge
- Organize Quill-created assets

Possible Library item types:

- Exported Synopsis
- Preserved Page
- Font
- Seal
- Emblem
- Sticker
- Symbol System
- Color Palette
- Template

Capabilities:

- Save a Synopsis export to the Library.
- Save selected Journal knowledge to the Library.
- Browse Library items.
- Search Library items.
- Reuse Library items in Journals and Correspondence.
- Prepare for Guild-shared Library items later.

Deliverables:

- Library item model
- Library browser
- Save Synopsis to Library
- Save selected Journal knowledge to Library
- Basic search and filtering

Exit criteria:

- The Library feels like preserved language and knowledge, not only file storage.

## Phase 8: Quill MVP

Goal: introduce the creative studio without delaying the core correspondence experience.

Quill responsibilities:

- Create language
- Create symbols
- Create fonts
- Create Seals
- Create Emblems for Seals
- Create expressive assets
- Support Seals and Signet And Seal identity

Possible first Quill scope:

- Seal or Emblem builder
- Basic symbol/glyph creation
- Simple font or handwriting exploration
- Asset preview
- Save asset to Library
- Apply asset to My Signet

Deliverables:

- Quill landing view
- First creative tool
- Save to Library
- Apply to Signet And Seal or Seal

Exit criteria:

- Quill is the single writing, page creation, handwriting, and font direction.
- Quill supports symbolic communication, not only decoration.

## Phase 9: AI Export And Assistance

Goal: allow users to collaborate with AI through structured knowledge instead of exposing full private Dialogue.

Capabilities:

- Copy/export Chapter Synopsis
- Choose which Synopsis Sections to include
- Format exports for readability
- Format exports for AI use
- Generate planning prompts from Synopses
- Suggest updates to Synopsis from Dialogue only with user approval
- Generate custom Journal templates from user goals
- Assist Journal writing without forcing structure

Use cases:

- Meal planning
- Travel planning
- Gift recommendations
- Project planning
- Research assistance
- Relationship memory
- Creative collaboration
- Personal planning
- Reflection

Deliverables:

- Synopsis export formats
- AI-ready export view
- AI-generated Journal templates
- Privacy controls
- User approval flow for AI-suggested Synopsis updates

Exit criteria:

- AI can help with planning or recommendations using the Synopsis alone.
- Full Dialogue history is not required for normal AI collaboration.

## Phase 10: Guilds MVP

Goal: extend Signet And Seal's structure from private Correspondence into collaborative communities.

Guild responsibilities:

- Gather people around shared interests
- Support community Chapters
- Support community Acts
- Support community Scenes
- Preserve shared knowledge
- Allow shared Library materials
- Allow Guild identity through Seals, emblems, or symbol systems

Possible first Guild scope:

- Create or join Guild
- View Guild members
- View Guild Chapters
- View Guild Acts
- Open Guild Scenes
- Maintain Guild Synopses
- Use shared Library items

Deliverables:

- Guild list
- Guild detail view
- Guild Chapters
- Guild Acts
- Guild Scenes and Dialogue
- Guild Synopsis
- Shared Guild Library items

Exit criteria:

- Guilds feel like collaborative story and knowledge spaces, not generic group chats.

## Phase 11: Search, Memory, And Navigation

Goal: make long-term correspondence usable over time.

Capabilities:

- Search Correspondents
- Search Journals
- Search Journal Entries
- Search Chapters
- Search Acts
- Search Scenes
- Search Dialogue
- Search Synopses
- Search Library
- Filter by person, topic, date, decision, plan, preference, or asset type

Deliverables:

- Global search
- Scoped search
- Synopsis-focused search
- Library search
- Journal search
- Navigation improvements

Exit criteria:

- Users can find meaning without scrolling through chronology.

## Phase 12: Privacy, Permissions, And Trust

Goal: make Signet And Seal safe enough for personal and relational memory.

Important areas:

- User authentication
- Journal privacy
- Private Correspondence permissions
- Guild permissions
- Library visibility
- Synopsis export controls
- AI sharing controls
- Message deletion and retention
- Auditability for Synopsis updates

Deliverables:

- Privacy model
- Permission model
- Export consent rules
- AI data-sharing rules
- Sensitive data handling notes

Exit criteria:

- The app protects Journals, Dialogue, Synopses, Library items, and identity assets according to clear user-facing rules.

## Phase 13: Product Polish And Release Readiness

Goal: make Signet And Seal feel coherent, reliable, and ready for real users.

Focus areas:

- Responsive layout
- Accessibility
- Loading states
- Empty states
- Error handling
- Onboarding
- Settings
- Account management
- Performance
- Backup and restore
- Testing

Deliverables:

- Full app QA pass
- Usability pass
- Documentation pass
- Test coverage
- Release checklist

Exit criteria:

- Signet And Seal is usable as a daily correspondence, Journal, and creative identity system.
- Source files match implemented behavior.
- The app's terminology, hierarchy, and philosophy remain intact.

## First Build Recommendation

The first build should focus on the Library, Journal, and Quill MVP.

Build this first:

```text
[Seal] Signet And Seal

Library
  -> Journal Project
     -> Pages
  -> Font Assets
  -> Themes

Journal
  -> Assemble Pages

Quill
  -> Create Page
     -> Draft or saved state
     -> Tags
     -> Local browser storage

Navigation
- Library
- Journal
- Quill
- Settings
```

The first usable version should prove:

- Quill is where writing happens and pages are created.
- Journal is where pages become projects.
- Library is where projects, font assets, themes, and saved materials are viewed.
- Correspondence can remain thoughtful and optional.
- Guilds and optional Correspondence can be integrated later.
- The app can be packaged to Android with Capacitor after the React version stabilizes.

## Documentation Checkpoint For Every Phase

Before finishing any roadmap phase, check whether the change affects:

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

If yes, update the relevant source file.

No meaningful product change should exist only in code.
