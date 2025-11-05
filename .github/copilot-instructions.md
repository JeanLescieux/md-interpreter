
# AI Agent Coding Instructions — MD Interpreter

## Project Overview
This is a static Markdown editor and previewer. Key files:
- `index.html`: UI structure, loads scripts and styles, uses CDN for `marked` and `DOMPurify`.
- `script.js`: Handles editor logic, live preview, localStorage, and button actions.
- `styles.css`: Visual design, dark theme, responsive layout.

## Architecture & Data Flow
- **Single-page app**: All logic runs client-side, no backend.
- **Markdown input** (textarea) is parsed to HTML using `marked`, sanitized with `DOMPurify`, and rendered in the preview pane.
- **localStorage**: Saves user input for persistence across sessions.
- **Toolbar buttons**: Sample, clear, and download actions update the editor and preview.

## Conventions & Patterns
- **Comments**:
	- Write all comments in English.
	- JS: Use `==` to enclose function comments, describing purpose, params, and return value.
	- CSS: Use braces `{}` for section comments.
	- HTML: Use `<!-- [Comment here] -->` for comments.
- **File structure**: Keep all logic in `script.js`; avoid splitting into modules unless refactoring for scale.
- **Security**: Always sanitize HTML output with `DOMPurify` (do not remove).
- **No external services**: Only use CDN for `marked` and `DOMPurify`.

## Developer Workflows
- **Run locally**:
	- Open `index.html` in a browser for quick tests.
	- For local server (recommended):
		- PowerShell: `python -m http.server 8000` (see README)
		- Or: `npx http-server -c-1 . -p 8000`
- **Manual testing**:
	- Check live preview, sample, clear, and download features.
	- Validate localStorage persistence by reloading the page.

## Integration Points
- **External libraries**: Only `marked` and `DOMPurify` via CDN (see `<script>` tags in `index.html`).
- **No build step**: No bundler, transpiler, or test framework; keep changes minimal and reversible.

## Agent Mode (from AGENTS.md)
- Start every message with:
	> [Agent Mode Active]
- After each modification, pause to explain what was changed (with code sample) and ask if the user wants to continue.

## Examples
- See `script.js` for event-driven UI logic and comment style.
- See `styles.css` for sectioned comments and responsive design.

## Acceptance Criteria
- All comments and code changes follow the above conventions.
- Security (DOMPurify) and UX (live preview, persistence) are preserved.