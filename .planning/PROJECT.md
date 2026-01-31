# Yoto Icon Generator

## What This Is

A CLI tool that generates 16x16 pixel icons for Yoto audio player content. It uses Claude API to analyze text descriptions (like playlist titles) and suggest fitting icon names, then generates cute pixel art icons from those names.

## Core Value

Go from playlist description to a fitting 16x16 icon with minimal effort — two commands, done.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] `suggest` command analyzes text input and returns 3-5 icon name ideas
- [ ] `generate` command creates 16x16 pixel art PNG from an icon name
- [ ] Claude API integration for both suggestion and generation
- [ ] Cute, colorful Yoto-style aesthetic baked into prompts
- [ ] Deterministic output (same input = same icon)
- [ ] PNG file output with sensible naming

### Out of Scope

- Web UI — CLI only for v1
- Direct Yoto upload — manual upload is fine
- Sprite library — using Claude reasoning, not pre-made assets
- Style customization flags — baked-in style only for v1
- Batch processing — one icon at a time

## Context

- Yoto is a kids' audio player that uses small icons for playlists/content
- Target icons are 16x16 pixels, similar to yotoicons.com style
- User workflow: describe playlist → get icon suggestions → pick one → generate → manually upload to Yoto
- Claude will output a 16x16 pixel grid (JSON array of hex colors) that gets converted to PNG

## Constraints

- **Tech stack**: TypeScript/Node.js — easy to distribute as npm package
- **API**: Anthropic Claude API — required for icon reasoning/generation
- **Image format**: PNG — standard, works everywhere
- **Size**: Exactly 16x16 pixels — Yoto icon standard

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Claude API over diffusion models | LLM can reason about concepts → pixels without heavy infra | — Pending |
| Two-step workflow (suggest → generate) | Matches user mental model for Yoto content creation | — Pending |
| JSON pixel grid output | Structured, easy to parse and render to PNG | — Pending |
| Baked-in Yoto style | Simplicity over flexibility for v1 | — Pending |

---
*Last updated: 2025-01-31 after initialization*
