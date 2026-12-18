# WaveWatch V5 — Research homepage and daily monitoring

Flask research webpage with a single daily monitoring panel, offline SVG map of eight virtual buoys, sea filters, day navigation, Thai real-time clock, daily SWH chart, and expandable technical details.

## Run on Ubuntu

```bash
pip install -r requirements.txt
python app.py
```

The app listens on port 5002, debug disabled. Open `http://127.0.0.1:5002/projectwave` on the server, or use SSH port forwarding. Public access requires appropriate hosting/network configuration; use a production WSGI server for public deployment.

## Update an existing installation

Replace `app.py`, `templates/projectwave.html`, `static/style.css` and `static/main.js` together. Keep your existing team photos, other project assets and environment. Restart the Flask process. V4 requires the `start_time` field produced by the updated app.py.

## Data semantics

All wave data are synthetic. 120 three-hour samples per buoy end at the latest three-hour slot in Thailand when Flask generates the payload. The standalone preview is a fixed snapshot generated when exported; the clock is live. Daily status and map pins use the maximum among available SWH samples on the selected local date. Partial days show coverage out of eight slots. Risk uses > P90, > P95, > P99, based on independent synthetic historical reference distributions per buoy. The displayed empirical percentile is an approximate rank in the reference sample, not an official safety warning. Daily history does not represent actual observations or forecasts.

The API `/api/demo-wave` returns `start_time` (ISO 8601 with UTC+07:00), `step_hours`, `demo`, and `buoys` (id, coordinates, region, swh, levels, reference, step_hours). The embedded data is loaded on page render; real data integration and automatic live data refresh are not included. Replace the demo generator with timestamped actual model results and independently fitted thresholds when available.

## V5 — Separate research homepage and dashboard

- `/` renders `templates/home.html`; `/projectwave` retains the daily monitoring panel and persistent Thai clock.
- Replace the files in `templates/` and `static/` plus `app.py` together. `home.css` and `home.js` are new. Existing team portraits in `static/member1.jpg`, `member2.jpg`, `advisor.jpg` are optional and will be shown automatically if present.
- The research workflow is an overview of the planned methodology, not a completed experiment report. No report or source-code URL was supplied; none was invented.
