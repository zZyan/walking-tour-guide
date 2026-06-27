# Walking Tour Guide — Lisbon

A self-contained, no-API-key web app for a self-guided walking tour. Start at Time Out Market, walk a loop of central Lisbon, learn each stop (photo + story), navigate with one tap, **stamp** places as you visit, and export a travel journal at the end of the day.

**Live demo:** enable GitHub Pages (see below) → `https://<user>.github.io/walking-tour-guide/`

## Features
- 🗺️ Interactive map (Leaflet + OpenStreetMap, no key) with numbered stops + optional extensions
- 🖼️ Photo + intro pop-up per stop (pulled live from Wikipedia via JSONP — no key, works offline-tolerant)
- 🧭 One-tap **Navigate** (Google Maps directions from your live location)
- 🏷️ **Stamp** system + progress meter; 📖 end-of-day journal export (Markdown)
- 🤖 In-browser AI guide (Chrome Prompt API / Gemini Nano when available) with graceful fallback; every answer carries trip memory (places visited + prior questions)
- ✅ Verified practical info per stop (hours, ticket prices, closures) and award "homework" at the market
- ✏️ Content lives in `stops.json` — edit it to change facts/route with **no code changes**

## Files
- `index.html` — the app (self-contained)
- `stops.json` — the editable knowledge base (the app loads it at runtime)
- `KNOWLEDGE.md` — human-readable knowledge bank / AI-context file
- `PRD.md` — product spec (how to generalize this to any city)

## Deploy on GitHub Pages
1. Push these files to the repo (see below).
2. Repo **Settings → Pages** → *Build and deployment* → Source: **Deploy from a branch** → Branch: `main` / `/ (root)` → **Save**.
3. Wait ~1 min, then open `https://<user>.github.io/walking-tour-guide/`.
   - Private repos need GitHub Pro/Team for Pages; otherwise make the repo public or deploy on Netlify/Vercel (drag-and-drop the folder).
   - HTTPS hosting is required for geolocation + the in-browser AI (won't work from a `file://` open).

## Push it (first time)
```bash
cd walking-tour-guide
git init
git add .
git commit -m "Lisbon walking tour guide"
git branch -M main
git remote add origin https://github.com/zZyan/walking-tour-guide.git
git push -u origin main
```

## Update via PR (or with Jules)
```bash
git checkout -b update-stops
# edit stops.json (facts, hours, add/remove stops)
git commit -am "Update stops"
git push -u origin update-stops
# open a Pull Request on GitHub
```
Or connect the repo to **Jules** (jules.google): give it a task like "add the Michelin stall numbers I found" or "add 3 more stops" → it opens a PR → merge → Pages redeploys.

## Edit content (`stops.json`)
Each stop:
```jsonc
{ "n": 1, "name": "...", "tag": "...", "lat": 0, "lon": 0,
  "wiki": "Wikipedia Title",   // → photo
  "sig": "why it matters", "visit": "don't miss", "share": "shareable tidbit",
  "info": "🟢 hours / ticket / status", "opt": false, "hw": "optional quest" }
```

---
No tracking, no accounts, no keys. Map tiles © OpenStreetMap; photos via Wikipedia.
