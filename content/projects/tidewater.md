---
title: Tidewater
summary: A tide and berth planner for a small working harbour.
client: Sample harbour office
year: 2026
order: 1
tech: [React, TypeScript, D3]
url: https://example.com/
screenshots:
  - image: projects/tidewater-1
    alt: Tide curve for the day with the safe window for deep-draught boats shaded
    caption: The day view. The shaded band is when a deep-draught boat can cross the sill.
  - image: projects/tidewater-2
    alt: Plan of the harbour with berths coloured by status
    caption: The berth plan, drawn to match the chart already pinned to the office wall.
  - image: projects/tidewater-3
    alt: Two phone screens showing the next tide and a list of arrivals
    caption: On the pontoon, two questions matter. What’s the tide doing, and who’s next?
---

## The problem

The harbour office ran on a paper tide table, a whiteboard and a phone. Each was fine alone. Together they meant that answering “can I come in at four?” took three lookups and some mental arithmetic, often while someone waited on the radio.

## The approach

I put the tide curve at the centre of the screen and hung everything else off it. Drag a boat’s arrival along the curve and the interface shows whether it clears the sill, and which berths are deep enough once it’s inside.

The curve is drawn with D3’s scales and shapes, but React owns every element on the page. That kept the chart keyboard accessible and made it easy to test.

## What I took from it

The first version had filters, settings and three kinds of view. The version people used had one. Watching someone work for a morning told me more than the requirements list did.
