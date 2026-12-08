---
title: Next Period
description: A free planner for students, built around the school day. Tasks and Canvas assignments are laid out before, during and after school, with grades, a diary, activity hours and goals alongside.
tech: [React, TypeScript, Tailwind, Vite, Cloudflare Pages]
date: 2026-12-07
image: ../../assets/projects/next-period.png
github: https://github.com/mihkap185/next-period
# demo: https://next-period.pages.dev   # add once the Pages project is connected
featured: true
---

Next Period splits each day around your own bell schedule (morning, in school, evening) and puts the rest of the week underneath. It syncs assignments, missing work and course grades from Canvas, handles repeating events like practices and lessons, and has a gradebook with weighted categories, a diary, an activity-hours log with CSV export, an idea board, an opportunities tracker and a college list. ⌘K searches everything.

There's no account and no database: everything is stored in the browser with IndexedDB and can be exported as a file. Canvas doesn't allow browsers to call it directly, so I wrote a small stateless relay as a Cloudflare Pages Function that only forwards read requests to Canvas and stores nothing.

The hardest parts were the sync rules (Canvas owns titles and due dates, the student owns where a task sits in their day and what they've ticked off) and a theme engine that builds a full, readable palette from just three colors.
