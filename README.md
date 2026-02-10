# CogniFlow: Universal Study OS Prototype

This repository now includes a lightweight front-end prototype for the Universal Study OS vision (Year 7 → Year 13).

## What is built

A runnable single-page app with:
- Adaptive tutor personality by year group
- Grade trajectory estimator based on consistency
- Memory alert list for weak topics + forgetting windows
- “If exam was tomorrow” quick execution mode
- 6-pillar system overview panel

## Run locally

```bash
python3 -m http.server 4173
```

Then open: `http://localhost:4173`

## Current files

- `index.html` — app structure and feature sections
- `styles.css` — UI styling
- `app.js` — interactive logic for adaptation, trajectory, memory alerts, and exam mode

## Vision alignment

This prototype is intentionally small but maps to the requested pillars:
1. Knowledge structure visibility
2. Memory & recall prompting
3. Thinking under exam constraints
4. Discipline through exam-mode execution
5. Adaptive tutor behavior
6. Extendable base for post-school growth
