---
title: Write the README first
description: A page of plain prose is the cheapest prototype you’ll ever build.
date: '2026-03-12'
tags: [Process, Writing]
---

Before I write any code for a new tool, I write its README. Not a plan or a specification, just the page somebody would read to learn how to use the thing, written as though it already exists.

It takes about an hour, and it’s the most useful hour of the project.

## Awkward prose, awkward design

If a feature takes three paragraphs to explain, it’ll take longer than that to learn. In a README you can see this before anything has been built. You find yourself writing “note that” and “unless you have already”, and each of those is a small warning.

The fix is usually to change the design and not the sentence. On the page, that costs nothing.

## It shows you the order of things

A README has to start somewhere. Choosing the first example means choosing what matters most:

```sh
switchyard rollback billing
```

If the most common task isn’t the shortest line on the page, something is the wrong way round.

## Then keep it

The page doesn’t get thrown away once the code exists. It becomes the documentation, and it’s already been through more drafts than most documentation ever gets.
