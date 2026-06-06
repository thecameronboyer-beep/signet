# Acts, Scenes, And Synopsis

This file defines the Act, Scene, and Synopsis structure for Signet And Seal.

## Core Structure

```text
Correspondent
  -> Chapter
     -> Synopsis
     -> Act
        -> Scene
```

## Example

```text
Correspondent

Food
- Synopsis
- Mexican Food
  - Birria
  - Mole Poblano
  - Local Mexican Restaurants
- Italian Food
  - Carbonara
  - Pasta Places
- Desserts
- Restaurants

Travel
- Synopsis
- Japan
  - Tokyo
  - Food
  - Hotels
- Scotland
- Road Trips
```

## Act

An Act is a category or type within a Chapter.

Example:

```text
Chapter: Food

Acts:
- Mexican Food
- Italian Food
- Desserts
- Restaurants
```

Acts sit between Chapters and Scenes.

## Scene

A Scene is a specific subcategory within an Act.

Examples:

```text
Food
- Mexican Food
  - Birria
  - Mole Poblano
  - Local Mexican Restaurants
```

Opening a Scene opens the Dialogue.

Example:

```text
Food > Mexican Food > Mole Poblano

Correspondent:
Have you ever tried mole poblano?

Me:
Only once.

Correspondent:
We should find a place nearby.
```

## Purpose Of A Scene

A Scene is used for:

- Discussion
- Planning
- Brainstorming
- Questions
- Opinions
- Exploration of ideas

Scenes are where ideas are explored.

## Synopsis

The Synopsis exists at the Chapter level.

The Synopsis is not a simple summary.

It is a structured knowledge record built from everything learned across all Acts and Scenes within a Chapter.

Each Chapter has one Synopsis by default.

The Synopsis is user curated by default, but users should have freedom to adjust its structure, fields, and sections.

Example:

```text
Food
- Synopsis
- Mexican Food
  - Birria
  - Mole Poblano
  - Local Mexican Restaurants
- Italian Food
  - Carbonara
  - Pasta Places
- Desserts
- Restaurants
```

Opening Synopsis:

```text
Food Synopsis

Mexican Food
  Birria
  Mole Poblano
  Local Mexican Restaurants
Italian Food
  Carbonara
  Pasta Places
Desserts
Restaurants
```

## Synopsis Structure

Example:

```text
Food Synopsis

Mexican Food

Birria

Shared Likes
Shared Dislikes
Correspondent Likes
My Likes
Want To Try
Notes

Mole Poblano

Want To Try
Questions
Notes

Italian Food

Carbonara

Shared Likes
Shared Dislikes
Want To Try
Notes

Desserts

Favorites
Avoid
Want To Try
Notes

Restaurants

Favorites
Visited
Wishlist
Notes
```

## Relationship Between Acts, Scenes, And Synopsis

Each Act automatically has a corresponding section inside the Chapter Synopsis.

Each Scene automatically has a corresponding subsection inside its Act section.

Example:

```text
Act: Mexican Food
Scene: Birria

Correspondent:
I love birria.

Me:
Me too.

Correspondent:
I'd like to try Oaxacan cuisine.
```

Resulting Synopsis:

```text
Mexican Food

Birria

Shared Likes
- Birria

Want To Try
- Oaxacan cuisine
```

The conversation remains in the Scene.

The conclusions are preserved in the Synopsis.

## Knowledge Flow

```text
Act
  -> Scene
  -> Dialogue
  -> Information emerges
  -> Synopsis updated
```

## Purpose Of Synopsis

A Chapter answers:

```text
What main topic are we organizing?
```

An Act answers:

```text
What type or category inside the Chapter is this?
```

A Scene answers:

```text
What specific subcategory are we discussing?
```

A Synopsis answers:

```text
What have we learned?
```

## AI Integration

The Synopsis is designed to be exported independently of the Dialogue.

Instead of sharing thousands of messages, users can export structured knowledge.

Example:

```text
Food Synopsis

Mexican Food
Birria
- Likes: Birria

Mole Poblano
- Wants To Try: Oaxacan Cuisine

Italian Food
Carbonara
- Likes: Carbonara
```

This enables:

- Meal planning
- Travel planning
- Project planning
- Gift recommendations
- Research assistance
- AI collaboration

This can happen without requiring access to the full correspondence history.

## Guiding Principle

Dialogue creates knowledge.

Synopsis preserves knowledge.

Scenes are where ideas are explored.

Synopses are where understanding is retained.
