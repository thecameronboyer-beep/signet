# Correspondence, Chapters, Acts, Scenes, Synopses, And Stories

Signet And Seal organizes private communication around Correspondence, Chapters, Acts, Scenes, Synopses, and Stories.

This structure is meant to preserve meaning over time instead of letting important conversations disappear into an endless stream of messages.

## Correspondence

Correspondence represents the ongoing relationship between people.

Unlike traditional direct messages, Correspondence is organized into Chapters.

Example:

```text
Correspondence with Sarah

- Food
- Gaming
- Travel
- Work
- Future Plans
```

## Correspondents

A Correspondent is a person or relationship entry within Signet And Seal.

Correspondent is the top-level relationship object.

Example:

```text
Correspondent

Food
Travel
Creative Projects
Future Plans
```

## Chapters

A Chapter is a main topic within Correspondence.

Chapters help keep conversations grouped by context.

A Chapter contains:

- Synopsis
- Acts

Each Act contains Scenes.

Example:

```text
Food

- Mexican Food
- Italian Food
- Desserts
- Restaurants
```

## Acts

An Act is a category or type within a Chapter.

Acts sit between Chapters and Scenes.

Example:

```text
Food
- Mexican Food
- Italian Food
- Desserts
- Restaurants
```

In this example, Food is the Chapter and Mexican Food is an Act.

The Act can then contain more specific Scenes.

Example:

```text
Food
- Mexican Food
  - Birria
  - Mole Poblano
  - Local Mexican Restaurants
- Italian Food
  - Carbonara
  - Pasta Places
```

## Scenes

A Scene is a specific subcategory within an Act.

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

Scenes are used for:

- Discussion
- Planning
- Brainstorming
- Questions
- Opinions
- Exploration of ideas

Scenes are where ideas are explored.

## Dialogue

Dialogue is the message exchange inside a Scene.

The conversation remains in the Scene.

The conclusions are preserved in the Synopsis.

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

Opening the Food Synopsis may show:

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
I'd like to try Oaxacan cuisine too.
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

## Synopsis Structure Example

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

## Knowledge Flow

```text
Act
  -> Scene
  -> Dialogue
  -> Information emerges
  -> Synopsis updated
```

## Purpose Of Scenes And Synopses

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

## Nested Chapters

Acts and Scenes should replace most nested Chapter needs.

A Chapter should usually be a main topic, Acts should handle categories or types, and Scenes should handle specific subcategories.

Example:

```text
Food
- Synopsis
- Mexican Food
  - Birria
  - Mole Poblano
- Italian Food
  - Carbonara
- Desserts
- Restaurants
```

Nested Chapters should be reserved for rare cases where a subtopic becomes large enough to need its own Synopsis, Acts, and Scenes.

Example:

```text
Travel
- Synopsis
- Japan
  - Synopsis
  - Tokyo
    - Hotels
    - Food
    - Transit
- Scotland
- Road Trips
```

The preferred default is a shallow structure:

```text
Correspondent
  -> Chapter
     -> Synopsis
     -> Act
        -> Scene
           -> Dialogue
              -> Messages
```

## Stories

A Story is the complete collection of Correspondence between participants.

Stories are formed naturally through communication.

A Story is not manually created.

It emerges from Correspondence and Chapters.

## Story Examples

Examples of Stories include:

- Friendship Story
- Family Story
- Creative Partnership Story
- Romantic Story

## Purpose Of Stories

The Story represents the history of a relationship.

It gives users a way to understand their communication as something larger than individual messages.

## Product Goal

The goal is to preserve context and keep communication organized over years.

Signet And Seal should help users return to meaningful conversations, remember shared plans, and see the shape of a relationship over time.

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
