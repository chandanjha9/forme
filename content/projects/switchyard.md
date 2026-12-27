---
title: Switchyard
summary: One place to see what’s deployed, where, and how to undo it.
client: Sample platform team
year: 2023
order: 4
tech: [Go, React, PostgreSQL]
url: https://example.com/
screenshots:
  - image: projects/switchyard-1
    alt: Table of services with the version running in each environment
    caption: Every service, every environment, one table.
  - image: projects/switchyard-2
    alt: Timeline of deploys across a day for five services
    caption: The timeline answers “what changed just before that?”
  - image: projects/switchyard-3
    alt: Terminal window running a rollback command
    caption: Anything the interface can do, the command line can do too.
---

## The problem

Deploys happened in four different tools. When something broke, the first ten minutes went on working out what had changed, and the next ten on remembering how to put it back.

## The approach

Switchyard is a small Go service that listens to the existing pipelines and records each deploy as an event. It doesn’t replace anything. That made it easy to adopt, because teams could ignore it until they needed it.

Rollback is a single action, available from the interface and the command line. It always shows exactly what will change before it runs.

## What I took from it

The best internal tool is one that people can adopt without a migration. Reading from what was already there mattered more than any feature we built.
