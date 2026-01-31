# Requirements: Yoto Icon Generator

**Defined:** 2025-01-31
**Core Value:** Go from playlist description to a fitting 16x16 icon with minimal effort

## v1 Requirements

### CLI

- [x] **CLI-01**: User can run `yoto-icon suggest "<text>"` to get icon name suggestions
- [x] **CLI-02**: User can run `yoto-icon generate <icon-name>` to create a PNG
- [x] **CLI-03**: CLI provides helpful error messages for invalid input
- [x] **CLI-04**: CLI shows usage help with `--help`

### Suggest Command

- [x] **SUG-01**: Analyzes input text and returns 3-5 icon name suggestions
- [x] **SUG-02**: Uses Claude API to understand text context
- [x] **SUG-03**: Outputs suggestions as simple list to stdout

### Generate Command

- [x] **GEN-01**: Creates 16x16 pixel PNG from icon name
- [x] **GEN-02**: Uses Claude API to generate pixel grid (16x16 hex color array)
- [x] **GEN-03**: Renders pixel grid to PNG file
- [x] **GEN-04**: Saves file as `<icon-name>.png` in current directory
- [x] **GEN-05**: Uses cute, colorful Yoto-style aesthetic (baked into prompt)
- [x] **GEN-06**: Deterministic output (same input = same icon)

### Setup

- [x] **SET-01**: Reads Claude API key from `ANTHROPIC_API_KEY` environment variable
- [x] **SET-02**: Optional `--api-key` flag overrides env variable (for both commands)
- [x] **SET-03**: Installable via npm (global or local)

## v2 Requirements

### Enhancements

- **ENH-01**: Batch generation from multiple icon names
- **ENH-02**: Custom output directory via `--output` flag
- **ENH-03**: Style variations via `--style` flag
- **ENH-04**: Preview mode (ASCII art in terminal before PNG)

## Out of Scope

| Feature | Reason |
|---------|--------|
| Web UI | CLI-first for v1, keeps it simple |
| Direct Yoto upload | Manual upload is fine, avoids API complexity |
| Sprite library | Using Claude reasoning instead |
| Image editing/tweaking | Generate and done, no iterative editing |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| CLI-01 | Phase 2 | Complete |
| CLI-02 | Phase 3 | Complete |
| CLI-03 | Phase 1 | Complete |
| CLI-04 | Phase 1 | Complete |
| SUG-01 | Phase 2 | Complete |
| SUG-02 | Phase 2 | Complete |
| SUG-03 | Phase 2 | Complete |
| GEN-01 | Phase 3 | Complete |
| GEN-02 | Phase 3 | Complete |
| GEN-03 | Phase 3 | Complete |
| GEN-04 | Phase 3 | Complete |
| GEN-05 | Phase 3 | Complete |
| GEN-06 | Phase 3 | Complete |
| SET-01 | Phase 1 | Complete |
| SET-02 | Phase 1 | Complete |
| SET-03 | Phase 1 | Complete |

**Coverage:**
- v1 requirements: 16 total
- Mapped to phases: 16
- Unmapped: 0

---
*Requirements defined: 2025-01-31*
*Last updated: 2025-01-31 after roadmap creation*
