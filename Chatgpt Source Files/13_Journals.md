# Journals

Journals are project assembly spaces within Signet And Seal.

A user can have many Journal projects, for however many purposes they want.

Unlike Quill, where pages are created, Journals are where pages are put together to make a project.

## Understanding Model

```text
Quill = Page Creation
Journal = Project Assembly
Correspondence = Shared Understanding
Library = Collection And Viewing
Guilds = Collective Understanding
```

## Journal Philosophy

The Journal should prioritize flexible project assembly.

Users should never be forced into a hierarchy.

A Journal can function as:

- A notebook
- A sketchbook
- A workspace
- A reflection space
- An idea repository
- A research notebook
- A planning tool

The user decides how organized or unorganized each Journal project should be.

## Current Implementation

The active Signet And Seal implementation opens Journal through Journal Lab.

Journal Lab is integrated into Signet And Seal as a copied snapshot from:

```text
D:\Journal Lab
```

Current committed snapshot in this repo:

```text
20d8541 Rebuild Journal Lab canvas UI
```

The Signet And Seal wrapper entry is:

```text
journal-lab.html
```

The copied source lives under:

```text
src\modules\journal-lab
```

The copied public assets live under:

```text
public\journal-lab
```

Refresh the snapshot with:

```text
npm run sync:journal-lab
```

Journal Lab remains the upstream editable project. Signet And Seal receives synced snapshots.

Journal Lab's standalone service worker should not be registered inside Signet And Seal, because Signet And Seal is the hosted app container.

## Core Principle

```text
Quill = Writing And Page Creation
Journal = Project Assembly
Correspondence = Structure
```

Journals should allow pages to be assembled with:

- Freeform writing
- Notes
- Images
- Attachments
- Quill symbols
- Links
- Checklists
- References
- AI-assisted content

Pages are created in Quill. Journals assemble those pages and should not require Chapters, Acts, Scenes, or other Correspondence structures.

## Multiple Journals

Each user may create many Journal projects.

Examples:

- Personal Journal
- Research Journal
- Project Journal
- Dream Journal
- Reading Journal
- Travel Journal
- Idea Journal
- Sketchbook

Each Journal may be organized differently.

One Journal might use folders.

Another Journal might be a loose pile of pages.

Another might use templates.

The system should support this variety without forcing one structure.

## Templates

Journals should provide optional templates.

Templates help users get started but are never required.

## Blank Entry

A completely empty page.

Purpose:

- Writing
- Sketching
- Brainstorming
- Notes

## Daily Journal

Fields:

- Date
- Today I...
- Wins
- Challenges
- Thoughts
- Tomorrow

## Reflection

Fields:

- Topic
- What happened?
- How did I feel?
- What did I learn?
- What will I do differently?

## Idea Capture

Fields:

- Title
- Description
- Potential
- Questions
- Next Steps

## Research

Fields:

- Topic
- Notes
- References
- Questions
- Conclusions

## Project Note

Fields:

- Project
- Current Status
- Problems
- Ideas
- Next Actions

## Dream Log

Fields:

- Date
- Dream
- Symbols
- Interpretation

## Reading Note

Fields:

- Book
- Quotes
- Thoughts
- Key Ideas
- Connections

## AI-Generated Templates

Users should be able to generate custom Journal templates using AI.

Example:

```text
User:
I want to plan a camping trip.

AI generates:

Camping Trip
- Locations
- Equipment
- Food
- Budget
- Risks
- Timeline
```

The template adapts to the user's goal.

## Organization

Journals should support organization but never require it.

Examples:

- Projects
- Ideas
- Research
- Dreams
- Reflections
- Personal

Users may create their own folders, categories, tags, or organizational systems.

Journals should remain flexible.

## Relationship To Quill

Quill is where writing gets done.

Quill is where pages are created.

Journal is where those pages are assembled into a project.

## Relationship To Correspondence

Selected pages or projects may later move from a Journal to Correspondence.

Example:

```text
Journal Project

Selected Page

Share To Correspondent

Correspondent
Chapter: Food
Act: Mexican Food
Scene: Restaurants
```

The idea begins privately.

When shared, it becomes part of shared Correspondence.

## Knowledge Flow

```text
Quill
  -> Journal
  -> Correspondence
  -> Synopsis
  -> Library
```

Pages begin in Quill.

Pages become Journal projects.

Projects may become shared.

Knowledge becomes organized.

Knowledge becomes preserved.

## Design Goal

The Journal should feel like a project assembly space for pages created in Quill.

It should be capable of acting as:

- A diary
- A notebook
- A research journal
- A project planner
- A commonplace book
- An idea repository
- A creative workspace

The Journal should not force the user into a specific workflow.

The Journal exists to put pages together before they are viewed in the Library or optionally shared.
