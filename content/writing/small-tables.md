---
title: In praise of the boring table
description: Before you reach for cards, consider rows and columns.
date: '2025-06-18'
tags: [Interface, Accessibility]
---

There’s a moment in many projects when someone suggests replacing a table with cards. Cards look friendlier. They photograph well. They’re also much worse at the one thing tables do, which is comparing.

## Your eye already knows how

In a table, the thing you’re comparing is always in the same place. You look down a column and the odd one out finds you. Spread the same values across a grid of cards and you have to hunt for each one.

## The markup does half the work

A real `<table>` with proper headers gives screen reader users a way to move by row and by column. You get that for free, and it’s surprisingly hard to rebuild once you’ve given it up.

## Small screens

This is the usual objection, and it’s fair. My order of preference is to drop the columns nobody needs, then let the table scroll sideways in its own container, and only then to consider a different layout. The first option solves it more often than you’d think.
