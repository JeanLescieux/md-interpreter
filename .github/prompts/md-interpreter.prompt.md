Short reusable assistant prompt — MD Interpreter

Context: small static project (editor + preview). Key files: `index.html`, `script.js`, `styles.css`. Uses `marked` and `DOMPurify`.

Task template:
- Pick one small, high-impact improvement (security, performance, or UX).
- Produce: 1-sentence summary; minimal patch or new file(s); quick manual test steps (PowerShell); acceptance criteria.

Constraints: keep `DOMPurify`; avoid introducing secrets or external services. Prefer minimal, reversible changes.
