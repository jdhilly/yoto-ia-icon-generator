# Phase 2: Suggest Command - Context

**Gathered:** 2025-01-31
**Status:** Ready for planning

<domain>
## Phase Boundary

CLI command that takes a playlist description and returns 3-5 icon name suggestions. Input is free text, output is a clean list to stdout. The generate command (turning names into PNGs) is Phase 3.

</domain>

<decisions>
## Implementation Decisions

### Claude's Discretion
User opted to skip discussion — Claude has flexibility on all implementation choices:

- **Suggestion style** — What makes a good icon name (concrete nouns, themes, emoji-style concepts)
- **Output format** — How suggestions are displayed (plain list, numbered, with/without descriptions)
- **Number of suggestions** — Fixed count or range (e.g., always 5 vs 3-5)
- **Prompt strategy** — How to interpret input (literal keywords, mood extraction, child-friendly themes)

</decisions>

<specifics>
## Specific Ideas

No specific requirements — open to standard approaches.

Context from project: Yoto icons are 16x16 pixel art, cute and colorful. Suggestions should align with what can be rendered as simple pixel icons.

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 02-suggest-command*
*Context gathered: 2025-01-31*
