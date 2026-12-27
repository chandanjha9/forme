---
title: Ledgerline
summary: Invoicing for freelancers who would rather be doing the work.
client: Sample studio
year: 2025
order: 2
tech: [Next.js, TypeScript, PostgreSQL]
url: https://example.com/
screenshots:
  - image: projects/ledgerline-1
    alt: List of invoices with client, amount and payment status
    caption: The invoice list opens on what’s owed, not on everything ever sent.
  - image: projects/ledgerline-2
    alt: A single invoice being edited beside its line items
    caption: The editor is the invoice. What you see is what the client gets.
  - image: projects/ledgerline-3
    alt: Bar chart of income by month
    caption: One chart, for the one question asked every January.
---

## The problem

Most invoicing tools are accounting packages with an invoice screen attached. For someone who sends four invoices a month, that’s a lot of software to learn for a small job.

## The approach

Ledgerline does three things: write an invoice, send it, and notice when it hasn’t been paid. The document on screen is the document that’s sent, so there’s no preview step and no template editor.

Amounts are stored as integers in the smallest currency unit, and every change to an invoice is appended to a log instead of overwriting the row. Both decisions made the awkward cases, such as credit notes and partial payments, much easier to reason about.

## What I took from it

Leaving a feature out is a design decision that needs defending every few weeks. Writing down why we’d said no saved us from having the same conversation twice.
