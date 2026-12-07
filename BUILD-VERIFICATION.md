# Build verification — v10

- `node scripts/smoke-test.mjs`: passed.
- Research records: 8; evaluation records: 8; selected student quotations: 15.
- Public PDF: CV only. Raw evaluation PDFs are not included.
- All full-site routes and navigation retained from v9.1; quiz score-ring fix retained.
- Eleven graphics PNGs are not bundled; preserve existing files in the repository.
- Astro dependency declarations retained from v9.1. No fresh dependency audit performed.
- Local `npm run build` could not execute Astro (permission denied); production compilation and browser interaction testing remain to be completed through GitHub Actions and a deployed-site check.

After deployment, verify the full navigation, Teaching evaluation cards and history, hover/tap/keyboard quote interactions, CV, diagrams and quiz. Confirm public reuse of student quotes is permitted before publishing.
