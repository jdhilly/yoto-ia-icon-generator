---
type: quick
plan: 001
wave: 1
depends_on: []
files_modified: [README.md]
autonomous: true

must_haves:
  truths:
    - "User understands what the tool does"
    - "User can install and run the CLI"
    - "User knows how to configure the API key"
  artifacts:
    - path: "README.md"
      provides: "Project documentation"
      min_lines: 50
---

<objective>
Create a comprehensive README.md for the yoto-icon CLI tool.

Purpose: Enable users to quickly understand, install, and use the tool.
Output: A complete README.md file at the repository root.
</objective>

<context>
@package.json
@src/cli.ts
</context>

<tasks>

<task type="auto">
  <name>Task 1: Create README.md</name>
  <files>README.md</files>
  <action>
Create README.md with the following sections:

1. **Header** - Project name, one-line description, badges (optional)

2. **Overview** - Brief explanation: CLI tool that generates 16x16 pixel icons for Yoto audio player content using Claude AI

3. **Installation**
   - Prerequisites: Node.js >= 18.0.0
   - Clone and build steps:
     ```bash
     git clone <repo>
     cd yoto-icon-generator
     npm install
     npm run build
     ```
   - Link for global usage: `npm link`

4. **Configuration**
   - ANTHROPIC_API_KEY environment variable required
   - Can also use `--api-key` flag to override

5. **Usage** - Both commands with examples:
   - `yoto-icon suggest "<description>"` - Returns 3-5 icon name suggestions
     Example: `yoto-icon suggest "a story about a brave knight"`
   - `yoto-icon generate <icon-name>` - Creates 16x16 PNG file
     Example: `yoto-icon generate knight-shield`
     Options: `-o, --output <path>` for custom output path

6. **How It Works** - Brief technical note: Uses Claude API for both suggestion (text analysis) and generation (pixel art design)

7. **License** - MIT (per package.json)

Keep tone concise and developer-friendly. Focus on practical usage.
  </action>
  <verify>
    - File exists: `ls README.md`
    - Has expected sections: `grep -E "^##" README.md` shows Installation, Configuration, Usage, etc.
    - Examples present: `grep "yoto-icon" README.md` returns command examples
  </verify>
  <done>README.md exists with installation instructions, configuration details, and usage examples for both commands</done>
</task>

</tasks>

<verification>
- `cat README.md` displays complete documentation
- All CLI commands documented with examples
- Installation steps are accurate and complete
</verification>

<success_criteria>
- README.md created at repository root
- Contains installation, configuration, and usage sections
- Both `suggest` and `generate` commands documented with examples
- API key configuration explained
</success_criteria>

<output>
After completion, the README.md file will be ready for users.
</output>
