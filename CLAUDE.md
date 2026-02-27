# CLAUDE.md — AI Assistant Guide for `vg`

## Project Overview

This repository is a **McKinsey-style consulting deck generator**. It converts structured JSON decks into polished HTML presentations (1280×720 px) suitable for serving via GitHub Pages. The workflow is:

1. User provides content references in `sources/` (URLs and notes)
2. An AI synthesizes these into a JSON deck (`deck/deck.json`) using the system prompt in `prompt-s`
3. The Node.js render pipeline converts JSON → HTML
4. GitHub Actions auto-commits the rendered `dist/index.html` on every push to `deck/`

---

## Repository Structure

```
vg/
├── .github/workflows/
│   └── build.yml           # CI: renders deck.json → dist/index.html on push
├── deck/
│   └── deck.json           # The current deck (edit this to change content)
├── dist/
│   └── index.html          # Auto-generated; do NOT edit manually
├── schema/
│   └── deck.schema.json    # JSON Schema (draft 2020-12) — source of truth for deck structure
├── sources/
│   ├── notes.md            # User notes for AI synthesis
│   └── urls.md             # Reference URLs for AI synthesis
├── template/
│   ├── base.html           # Nunjucks template used by the renderer
│   └── base.css            # McKinsey slide styling (1280×720 px)
├── tools/
│   ├── render.js           # Main entry point: loads deck.json, dispatches to renderers
│   ├── validate.js         # Standalone schema validator (529 lines)
│   ├── generate_deck.js    # Stub for future AI deck generation tool
│   └── renderers/
│       ├── message.js      # MESSAGE layout
│       ├── pyramid.js      # PYRAMID layout
│       ├── flow.js         # FLOW layout
│       └── tools/renderers/
│           ├── heatmap.js      # HEATMAP layout
│           └── scorecard.js    # SCORECARD layout
├── prompt-s                # System prompt guiding AI deck synthesis
└── readme                  # Short project description
```

---

## Development Workflow

### Rendering Locally

```bash
npm install nunjucks
node tools/render.js
# Output written to dist/index.html
```

### Validating a Deck

```bash
node tools/validate.js
# Validates deck/deck.json against schema/deck.schema.json
```

### Automated CI

Pushing any change under `deck/` triggers `.github/workflows/build.yml`, which:
1. Installs `nunjucks`
2. Runs `node tools/render.js`
3. Commits and pushes `dist/index.html` back with message `"Auto-generate HTML deck"`

The workflow requires `contents: write` permission (already configured).

---

## Deck JSON Format

The deck is defined in `deck/deck.json` and must conform to `schema/deck.schema.json`.

### Top-Level Structure

```json
{
  "title": "Deck Title",
  "date": "YYYY-MM-DD",
  "client": "Client Name",
  "slides": [ /* 6–12 slide objects */ ]
}
```

### Slide Object (all layouts)

Every slide must have:

| Field | Type | Description |
|-------|------|-------------|
| `id` | integer | Slide number (1-based) |
| `layout` | string | One of the 12 layout types (see below) |
| `title` | string | Slide headline |
| `so_what` | string | Key takeaway sentence |
| `implication` | string | Strategic implication sentence |
| `confidence` | number | Evidence confidence [0.0–1.0]; must be ≥ 0.4 |
| `content` | object | Layout-specific content (see schema) |
| `fallback` | string | Optional alternative layout if primary fails |
| `notes` | string | Optional speaker notes |
| `sources` | array | Optional source citations |

### 12 Layout Types

| Layout | Use Case | Renderer Status |
|--------|----------|----------------|
| `MESSAGE` | Single headline + bullet takeaways | ✅ Implemented |
| `PYRAMID` | 3-layer hierarchical argument | ✅ Implemented |
| `FLOW` | Process steps with inputs/outputs | ✅ Implemented |
| `HEATMAP` | Table grid with color-coded intensity | ✅ Implemented |
| `SCORECARD` | North Star metrics (leading/lagging) | ✅ Implemented |
| `DRIVER_TREE` | Causal logic tree | ❌ Missing renderer |
| `MATRIX_2X2` | 2×2 trade-off matrix | ❌ Missing renderer |
| `GRID` | Multi-item grid display | ❌ Missing renderer |
| `ROADMAP` | Timeline/phases visualization | ❌ Missing renderer |
| `MATURITY` | Maturity model progression | ❌ Missing renderer |
| `BEFORE_AFTER` | Contrast comparison | ❌ Missing renderer |
| `OPTIONS` | Side-by-side option comparison | ❌ Missing renderer |

> **Important:** When generating a deck, only use layouts with implemented renderers unless you are also implementing the missing renderer in the same change.

---

## Adding a New Layout Renderer

Follow the established pattern:

1. Create `tools/renderers/<LAYOUT_NAME>.js` (lowercase)
2. Export a single function: `export function render<LayoutName>(slide) { return '<html string>'; }`
3. The function receives the full slide object and returns an HTML string
4. Register it in `tools/render.js` (add import and dispatch case)
5. Keep renderers pure functions — no side effects, no I/O

### Renderer Contract

```js
// tools/renderers/example.js
export function renderExample(slide) {
  const { title, so_what, implication, content } = slide;
  // content shape is defined by the JSON Schema for this layout
  return `<div class="slide">...</div>`;
}
```

---

## AI Deck Synthesis Guidelines

When using the system prompt (`prompt-s`) to generate a deck:

- Output **only valid JSON** — no markdown fences, no prose
- Produce **exactly 10 slides** (the schema allows 6–12; the prompt targets 10)
- Follow the canonical slide cadence: `MESSAGE → PYRAMID → DRIVER_TREE → FLOW → MATRIX_2X2 → BEFORE_AFTER → OPTIONS → HEATMAP → ROADMAP → SCORECARD → MESSAGE`
- Use the layout routing rules in `prompt-s` (e.g., causal logic → `DRIVER_TREE`, trade-offs → `MATRIX_2X2`)
- Set `confidence` ≥ 0.4 on every slide; omit slides where evidence is insufficient
- `so_what` must be a crisp, assertive sentence (not a question)
- `implication` must specify a concrete action or decision

---

## Code Conventions

- **Language:** Node.js (ES modules, `import`/`export`)
- **Style:** Functional, pure functions; no classes; string template literals for HTML
- **Templating:** Nunjucks (installed at render time; not in package.json)
- **Schema:** JSON Schema draft 2020-12; `schema/deck.schema.json` is the single source of truth
- **No test framework** is currently configured; use `node tools/validate.js` for structural validation
- **`dist/`** is auto-generated — never commit manual edits to `dist/index.html`

---

## Key Constraints for AI Assistants

1. **Do not edit `dist/index.html` directly** — it is always overwritten by CI.
2. **Validate deck changes** against the schema before committing (`node tools/validate.js`).
3. **Only use implemented renderers** when generating `deck/deck.json` unless you also add the missing renderer.
4. **Render locally** (`node tools/render.js`) and inspect `dist/index.html` before pushing.
5. **Confidence floor:** Never set `confidence` below 0.4 in any slide.
6. **Schema is authoritative:** When in doubt about a field shape or allowed values, consult `schema/deck.schema.json`.
