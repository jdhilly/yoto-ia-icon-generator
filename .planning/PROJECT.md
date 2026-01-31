# Yoto Icon Generator

## What This Is

A CLI tool that generates 16x16 pixel icons for Yoto audio player content. It uses Claude API to analyze text descriptions (like playlist titles) and suggest fitting icon names, then generates cute pixel art icons from those names.

## Core Value

Go from playlist description to a fitting 16x16 icon with minimal effort — two commands, done.

## Requirements

### Validated

- `suggest` command analyzes text input and returns 3-5 icon name ideas — v1.0
- `generate` command creates 16x16 pixel art PNG from an icon name — v1.0
- Claude API integration for both suggestion and generation — v1.0
- Cute, colorful Yoto-style aesthetic baked into prompts — v1.0
- Deterministic output (same input = same icon) — v1.0
- PNG file output with sensible naming — v1.0

### Active

(None — planning v2 requirements)

### Out of Scope

- Web UI — CLI only for v1
- Direct Yoto upload — manual upload is fine
- Sprite library — using Claude reasoning, not pre-made assets
- Style customization flags — baked-in style only for v1
- Batch processing — one icon at a time

## Context

Shipped v1.0 with 359 LOC TypeScript.
Tech stack: TypeScript/Node.js, Anthropic Claude API, pngjs.
User workflow validated: describe playlist → get icon suggestions → pick one → generate → manually upload to Yoto.

## Constraints

- **Tech stack**: TypeScript/Node.js — easy to distribute as npm package
- **API**: Anthropic Claude API — required for icon reasoning/generation
- **Image format**: PNG — standard, works everywhere
- **Size**: Exactly 16x16 pixels — Yoto icon standard

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Claude API over diffusion models | LLM can reason about concepts → pixels without heavy infra | Good |
| Two-step workflow (suggest → generate) | Matches user mental model for Yoto content creation | Good |
| JSON pixel grid output | Structured, easy to parse and render to PNG | Good |
| Baked-in Yoto style | Simplicity over flexibility for v1 | Good |
| ESM-only with type: module | Modern Node.js compatibility | Good |
| Commander.js for CLI | Standard CLI framework with built-in help | Good |
| temperature=0 for generate | Deterministic icon generation | Good |
| pngjs for PNG rendering | No external image processing dependencies | Good |

---
*Last updated: 2026-01-31 after v1.0 milestone*
