# WaveWatch — GitHub Pages

This directory serves the static edition of the current Flask research site.

- Publish from main /docs; use index.html for the homepage and projectwave/index.html for the dashboard.
- HTML is converted to relative asset and page links; the existing CSS and team photos are retained.
- static/wave-data.js preserves the deterministic synthetic SWH and reference samples from the original Python demo. JavaScript computes P90/P95/P99 and the latest Thailand 3-hour time slot.
- Data are demonstration values, not live observations or official forecasts.
- The Report card is disabled until a real project report is available; add report.pdf in static/ and restore the report link in index.html when ready.
- Flask and notebook source files remain at the repository root. Existing backup files in docs are untouched.
- Edit the static pages in this directory to update GitHub Pages; changes to the root Flask templates do not automatically rebuild the static edition.

## Updating the existing Ellizence01/Project_wave repository

Extract this archive and upload the docs/ directory at the repository root, merging its contents with the existing docs/ directory.
Retain the existing docs/static/member1.jpg, member2.jpg and advisor.jpg; they are already in the repository and are not included in this update package.
Do not delete or replace the root app.py, templates/, static/ or notebook.
If directory upload is unavailable, upload index.html, README.md and .nojekyll in docs/, the dashboard index.html in docs/projectwave/, and the five JS/CSS files in docs/static/.
If docs/projectwave/ does not exist, create docs/projectwave/.gitkeep first.
