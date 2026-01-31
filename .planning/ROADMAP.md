# Roadmap: Yoto Icon Generator

**Created:** 2025-01-31
**Depth:** quick
**Phases:** 3

## Overview

Three phases that mirror the user workflow: foundation, then the two core commands. Phase 1 establishes the TypeScript CLI and API infrastructure. Phase 2 delivers the suggest command (text to icon name ideas). Phase 3 delivers the generate command (icon name to PNG).

## Phases

### Phase 1: Foundation
**Goal:** User can install the CLI and it handles API configuration correctly.
**Dependencies:** None
**Requirements:** SET-01, SET-02, SET-03, CLI-03, CLI-04
**Plans:** 1 plan

Plans:
- [x] 01-01-PLAN.md — TypeScript CLI scaffolding, help output, and API key handling

**Success Criteria:**
1. User can install package via `npm install -g yoto-icon` and run `yoto-icon --help`
2. User sees clear error when ANTHROPIC_API_KEY is missing
3. User can override API key with `--api-key` flag
4. User sees helpful error messages for invalid commands/input

### Phase 2: Suggest Command
**Goal:** User can get icon name ideas from a playlist description.
**Dependencies:** Phase 1
**Requirements:** CLI-01, SUG-01, SUG-02, SUG-03
**Plans:** 1 plan

Plans:
- [x] 02-01-PLAN.md — Claude API integration and suggest command implementation

**Success Criteria:**
1. User runs `yoto-icon suggest "bedtime stories"` and sees 3-5 icon name suggestions
2. Suggestions are contextually relevant to the input text
3. Output is a clean list printed to stdout (one per line)

### Phase 3: Generate Command
**Goal:** User can create a 16x16 pixel PNG from an icon name.
**Dependencies:** Phase 1
**Requirements:** CLI-02, GEN-01, GEN-02, GEN-03, GEN-04, GEN-05, GEN-06
**Plans:** 1 plan

Plans:
- [x] 03-01-PLAN.md — Claude API pixel grid generation and PNG rendering

**Success Criteria:**
1. User runs `yoto-icon generate moon` and gets a `moon.png` file in current directory
2. PNG is exactly 16x16 pixels with cute, colorful Yoto-style aesthetic
3. Running the same command twice produces identical output (deterministic)
4. Claude API generates structured pixel grid that renders correctly to PNG

## Progress

| Phase | Status | Requirements | Completion |
|-------|--------|--------------|------------|
| 1 - Foundation | Complete | 5 | 100% |
| 2 - Suggest Command | Complete | 4 | 100% |
| 3 - Generate Command | Complete | 7 | 100% |

**Total:** 16/16 requirements complete (100%)

---
*Roadmap created: 2025-01-31*
