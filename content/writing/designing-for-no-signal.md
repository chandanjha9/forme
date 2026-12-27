---
title: Designing for no signal
description: What changes when you stop treating the network as something you can rely on.
date: '2025-11-04'
tags: [Architecture, Mobile]
---

Most apps handle being offline as an error. There’s a banner, perhaps a greyed-out button, and an implied apology. That’s reasonable if losing the connection is unusual. For a lot of people it isn’t.

## Write locally, always

The simplest change is also the biggest. Every write goes to a database on the device, and the interface reads only from there. Syncing is a separate job that runs when it can.

Once that’s in place, a whole class of loading states goes away. There’s no spinner on save, because saving is a local operation that takes a few milliseconds.

## Say what’s true

People still need to know whether their work has reached anyone else. A small line of text does it: “Synced 2 hours ago”. It’s a fact, not a warning, and it lets the reader decide whether it matters.

## Conflicts are a conversation

Sooner or later, two people will edit the same thing. You can merge automatically, and for some data you should. For prose, I’d rather keep both versions and ask. The person who wrote it will settle in seconds what an algorithm can only guess at.
