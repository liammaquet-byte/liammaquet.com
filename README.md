# Liam Maquet — Astro portfolio v10

This is the full public-ready portfolio package, restoring all pages and navigation. Review the CV, photograph and selected anonymous student feedback before publishing.

## v10 changes

- Restored the full portfolio for public deployment.
- Added the four 2026/27 SET and TRUST-EM evaluations without double-counting alternative exports.
- Retained older evaluations on their original scales, with expandable history and data-driven headline statistics.
- Added separate interactive speech-bubble collections for selected teaching and module feedback, with a featured visible quotation in each.
- Retained the v9.1 quiz score-ring fix.

## v9 changes

- Upgraded Astro from 6.x to `^7.3.2` and `@astrojs/check` to `^0.9.10`.
- Fixed the mobile navigation script and removed an invalid CSS fragment inherited from the previous package.
- Curriculum Vitae now embeds the single PDF again and keeps the **View full CV** action. The old rendered CV page images have been removed.
- Removed visitor-facing implementation/cache wording from the CV and Research introductions.
- Teaching now follows the same card/section language as Research and Education.
- Added maintainable teaching-evaluation data in `src/data/teaching-evaluations.json`.
- Kept lecturer-focused SET results separate from broader TRUST-EM module evaluation results.
- Added 2025/26 TRUST-EM headline results and selected anonymous positive student quotations; developmental/areas-for-improvement comments are not published.
- Graphics landing copy now says resources **will be added**.
- The Orthographic Projection & Auxiliary Views resource is wired for 11 supplied PNG diagrams; placeholders 12 and 13 are removed.
- Integrated the supplied six-question **True Length & True Shape Check** directly into the graphics resource, themed to the site.
- Sheet Nester remains the newer supplied release from v8 with its functionality/licensing files unchanged.

## Graphics diagram upload

Upload the following files to:

`public/assets/graphics/orthographic-auxiliary/`

using these exact filenames:

1. `01-overview-image.png`
2. `02-orthographic-projection.png`
3. `03-first-angle-projection.png`
4. `04-projection-foreshortening.png`
5. `05-principal-view-limitations.png`
6. `06-first-auxiliary-view.png`
7. `07-true-length-line.png`
8. `08-true-length-to-point-view.png`
9. `09-edge-view-plane.png`
10. `10-second-auxiliary-view.png`
11. `11-true-shape-oblique-surface.png`

The page already references these paths. The image files were not supplied with this build, so they are intentionally not bundled. **Keep the 11 existing lowercase `.png` files in your GitHub repository when updating.** Do not delete the diagram directory during replacement.

## Teaching evaluation maintenance

Edit `src/data/teaching-evaluations.json` each semester. Keep lecturer-focused SET entries in `set` and broader TRUST-EM module evaluations in `trustEm`. Use the original response scale, academic year (YYYY/YY for new entries), semester, module code, response count, participant count if known, and reported metrics. For six-point surveys, `effectivenessHigh` and `relevanceHigh` are counts of respondents selecting 5 or 6, not percentages. Omit these counts if unknown. The headline statistics aggregate eligible entries in the latest academic year; do not enter alternative exports as new surveys.

Add selected quotations to `src/data/student-quotes.json` with `kind` (`SET` or `EM`), `module`, `academicYear`, `theme`, `quote`, and optional `featured` flag. Keep one featured quote per collection. Confirm permission to publish anonymous quotations under the university's evaluation policy.

The public Teaching page intentionally presents positive evidence and selected anonymous quotations. Raw evaluation PDFs are not stored in this project and should not be committed to the public repository.

## Research maintenance

Research output data remains in:

- `src/data/research.json`
- `src/data/research-fallback.json`
- `src/data/research-overrides.json`

Run `npm run research:update` to refresh ORCID data. The scheduled workflow remains in `.github/workflows/refresh-research.yml`.

## Local verification

Requirements: Node.js 24+ and npm.

```bash
npm install
npm run smoke
npm run check
npm run build
```

GitHub Pages builds with `.github/workflows/deploy.yml`.

### Duplicate dependency manifest

The previous live repository screenshot showed GitHub detecting `src/layouts/package.json`. That file is **not part of this package** and is not required. If it exists in the GitHub repository, delete it when uploading v9. The smoke test fails deliberately if such a duplicate manifest is present.

## Full public deployment

Upload the contents of this package to the root of the existing repository, replacing matching files. Preserve the existing graphics PNGs. All portfolio pages, the CV and profile photo will be publicly accessible. The full navigation and research refresh workflow are included.

## Security / public repository

Treat everything committed to the public repository as public. Do not commit credentials, `.env` files, raw student evaluation reports, unpublished administrative material, or other private documents.

The v9 dependency bump moves Astro beyond the versions flagged in the September 2026 Dependabot alerts. Dependabot should be left enabled so GitHub can rescan the resolved dependency graph after deployment.

## Existing utilities

The QCA Calculator, QR Code Generator and Sheet Nester remain in the master development package. Sheet Nester's supplied licence, third-party notice, worker and adapter files remain alongside the tool.
