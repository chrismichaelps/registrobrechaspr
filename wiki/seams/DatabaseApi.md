---
type: seam
tags: [seam]
date: 2026-12-22
---

# Seam — Database API

## What it touches

PostgreSQL behind an HTTPS function API. The server uses only the publishable key.

## Contract

Functions, answers, and error codes are in [[grammar/database-api]].

## Rules

- No page queries tables directly.
- When the connection fails, the last cached answer is served if one exists ([[architecture/PERFORMANCE]]).
- The key and the endpoint are never written into pages, logs, or errors.

## Referenced by

[[seams/_MOC]] · [[decisions/ADR-0001-function-api]]
