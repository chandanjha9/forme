---
title: Fieldnotes
summary: A research notebook that works a day’s walk from the nearest signal.
client: Sample research group
year: 2024
order: 3
tech: [React Native, TypeScript, SQLite]
url: https://example.com/
screenshots:
  - image: projects/fieldnotes-1
    alt: Two phone screens, a list of notes and one open observation
    caption: Notes are listed by place and time, the way they’re remembered.
  - image: projects/fieldnotes-2
    alt: Contour map with observation points marked
    caption: Contours are stored on the device, so the map never waits for a connection.
  - image: projects/fieldnotes-3
    alt: Desktop search results with a note open alongside
    caption: Back at a desk, the same notes are searchable in full.
---

## The problem

The team took notes on paper in the field and typed them up in the evening. Details went missing between the two, and nobody enjoyed the evenings.

## The approach

The app treats the phone as the source of truth. Every note is written to SQLite first and synced when there’s a connection, which might be days later. Nothing in the interface waits for the network, because for most of the working day there isn’t one.

Conflicts are rare and shown plainly. If two people edited the same note, both versions are kept side by side and a person decides.

## What I took from it

Designing for no signal made the app better everywhere else too. It opens instantly because it has nothing to ask permission for.
