# Phase 3: Generate Command - Context

**Gathered:** 2026-01-31
**Status:** Ready for planning

<domain>
## Phase Boundary

Create a 16x16 pixel PNG from an icon name using Claude API. User runs `yoto-icon generate moon` and gets a `moon.png` file. The suggest command (Phase 2) helps users find icon names; this phase creates the actual icons.

</domain>

<decisions>
## Implementation Decisions

### Visual style
- Contextual colors — colors should fit the icon meaning (moon=blue/yellow, sun=orange)
- Simple silhouettes — bold shapes, 2-3 colors max, recognizable at tiny size
- Transparent background — icon on transparent, composites well
- Cute & playful aesthetic — rounded shapes, friendly proportions, kid-friendly

### Output handling
- Save to current directory by default
- Overwrite existing files silently (no prompt, no --force required)
- Filename from icon name: `moon` → `moon.png`
- Optional `--output` flag for custom filename
- Print confirmation on success: `Created moon.png`

### Claude prompt design
- JSON grid format — 16x16 array of hex color values
- Deterministic output — use seed/temperature=0 for reproducible results
- No input validation — pass anything to Claude, let it handle edge cases

### Error handling
- Fail immediately on invalid pixel data (no retry)
- Fail immediately on API errors (no retry, let user retry manually)
- Match error message style from suggest command

### Claude's Discretion
- Which Claude model to use for generation
- Whether to include example icons in the prompt for style reference
- Exact prompt wording and structure

</decisions>

<specifics>
## Specific Ideas

- Icons should look good as Yoto card thumbnails (tiny but recognizable)
- "Cute & playful" means rounded corners, not sharp angles — think: friendly children's book illustrations

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 03-generate-command*
*Context gathered: 2026-01-31*
