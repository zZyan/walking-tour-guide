# PRD — Trip Companion & Travel Passport (generic)

> What began as "plan our Lisbon day" became a reusable **AI trip companion**: research → curated knowledge bank → interactive map passport → travel journal. This PRD generalizes it so the same system works for any city or trip, and bakes in the lessons from the build.

---

## 1. Reflection — feedback → product principles

Each round of feedback exposed a usability gap. The adjustments, distilled:

| What you asked for | Generalized principle |
|---|---|
| "Don't assume — show a summary and flag what needs approval" | **Surface assumptions; gate on decisions, not on research.** Always separate "verified" from "needs confirmation." |
| "Early dinner ~6pm, walkable, **verify open Sunday**, **menu links**" | **Recommendations must be verifiable and constraint-aware** — opening hours/closure for the actual date, distance from a fixed anchor, and a source link for every item. |
| "Add 7pm options too" | **Offer tiers, not a single pick** — respect a stated constraint but surface strong near-misses. |
| "Capture these in the requirements" | **Preferences are durable** — persist them as a living spec, not a one-off. |
| "Parse the tours, store locations, route them" | **Ingest real sources → structured data** (a stops schema) that everything else renders from. |
| "Ask-at-each-location, like a game, keep asking" | **Conversational, stateful exploration** beats static text. |
| "No API key; Chrome browser AI; GitHub + Jules" | **Zero-key, client-side, statically hostable**, improvable by an agent. |
| "Auto-jump to Google Maps; stamping; end-of-day journal; context for other tools" | **Be a hub, not a silo** — hand off cleanly to maps/AIs and produce a portable record. |
| "Start at the hotel; first stop Time Out; reduce to walking distance" | **Anchor + radius** — itineraries are generated around an anchor with a reachability budget. |
| "Add Michelin chefs' stall numbers as homework" | **Tasks/quests** turn facts into engagement; be honest when data isn't public. |
| "Photos on hover, cards as bottom pop-ups" | **Rich, glanceable cards** with imagery, progressively loaded. |
| "Ask-about-this should carry where we've been + prior questions" | **Accumulating memory** — every AI call carries trip state (visited + Q&A history). |
| "One-click center the map" | **Low-friction spatial navigation** — one tap to locate anything. |
| "Other walkable places? Senhora do Monte, Marquês de Pombal" | **Core vs optional extensions** — keep the spine tight, offer flagged add-ons with effort/time. |

**Throughline:** the product should *research freshly, structure cleanly, render richly, remember continuously, and hand off openly* — with no API keys and a static host.

---

## 2. Vision

A single static web app, generated per trip, that turns curated sources (emails, tour listings, the web) into an **interactive map passport**: each place has engaging facts + a photo, one-tap navigation, a stamp, an accumulating-memory AI guide, and an end-of-day journal that's portable to any other tool. No backend, no API keys, hostable on GitHub Pages, improvable by a coding agent (Jules).

## 3. Primary use cases
- **Day-of touring:** ride/walk an anchored loop, learn each stop, navigate hands-free, stamp as you go.
- **Pre-trip planning:** review the curated bank, swap/add stops, confirm bookings.
- **Memory & sharing:** export a stamped journal and a context blob to paste into ChatGPT/Claude/Maps.

## 4. Core principles
1. **Anchor + radius.** Every itinerary is built around an anchor (hotel/landmark) and a reachability budget (e.g., "≤18 min walk" or "≤4 h tuk-tuk"). Stops beyond it are **optional extensions**, clearly flagged with time/effort.
2. **Freshness over priors.** Anything time-sensitive (awards, hours, closures, prices, "who holds X") is **researched at build time**, never assumed. Each item carries a source link and a "verified on <date>."
3. **Verifiable recommendations.** Restaurants/POIs include: distance from anchor, open-on-target-date check, a menu/booking/official link, and why it fits the stated constraints.
4. **Tiers, not single answers.** Present a recommended pick plus near-misses (e.g., 6pm walkable vs 7pm short-taxi).
5. **Accumulating memory.** Every AI interaction carries trip state: places visited/seen and prior questions.
6. **Hub, not silo.** One-tap handoffs to Google Maps navigation and to external AIs; exportable journal + context.
7. **Zero-key & static.** Client-side only: in-browser AI when available (Chrome Prompt API / Gemini Nano), free data sources (OpenStreetMap tiles, Wikipedia/Wikimedia photos+summaries), graceful fallbacks.
8. **Honesty.** When data isn't public (e.g., rotating market stall numbers), say so and convert it into an on-site task rather than inventing it.

## 5. Functional requirements

### 5.1 Research & ingestion
- Parse provided sources (emails, tour URLs, docs) into the **stops schema** (§8).
- For each place, gather: significance, why-visit, a shareable tidbit, coordinates, a Wikipedia title (for photo/summary), and any tasks/quests.
- **Food/dining module — always pull the latest regional awards** (see §6).
- Record provenance: source link + verified date.

### 5.2 Map & route
- Leaflet + OpenStreetMap (no key); numbered markers; dashed route polyline across **core** stops; optional stops shown in a distinct color and excluded from the route line.
- **One-click "Show on map"** centers + zooms the map on a stop and scrolls it into view.
- Hover/click a marker opens the photo sheet.

### 5.3 Place cards & photo sheet
- Each stop is a card (facts, optional quest, action row).
- **Bottom photo sheet** slides up on hover/tap: photo + intro pulled live from Wikipedia REST summary (cached), with curated text as fallback; links to "Google Maps photos," navigate, and show-on-map.

### 5.4 Navigation
- **Navigate here**: Google Maps directions deep link from live geolocation (fallback: previous stop) to the target — no key.
- **Navigate to next unstamped** and **full route** deep links.

### 5.5 Passport & journal
- **Stamp** each place (timestamp, persisted).
- Progress meter (X/total).
- **End-of-day journal**: ordered list of stamped places with times + facts; copy / download `.md`.
- **Copy full context for any AI**: knowledge bank + visited + questions asked.

### 5.6 AI guide (no key)
- Detect Chrome Prompt API (`LanguageModel` / `window.ai`); run locally if present.
- Fallbacks: curated facts, then a prefilled handoff link to an external AI.
- **Every prompt includes the trip-memory block** (visited, seen-but-not-stamped, recent questions).
- Persist Q&A history.

### 5.7 Runtime updates & deployment
- Content lives in `stops.json`; the app fetches it on load (`?data=<url>` override) so content changes need **no code edit**.
- Static-hostable (GitHub Pages / Netlify). Private-repo Pages requires a paid plan; else public repo or Netlify.
- **Agent-improvable:** connect the repo to Jules; assign tasks ("add stall numbers," "add 3 stops"); it opens PRs; merge → Pages redeploys. Prefer edits to `stops.json` for low-risk content changes.

## 6. Food & dining module — generic awards logic

Whenever the task involves restaurants/food, **fetch the latest awards for the relevant region** at build time (don't rely on memory), then filter by the trip's constraints.

**Region → award sources to check (most recent edition):**
- **Global / Europe / Americas:** MICHELIN Guide (stars, Bib Gourmand), **World's 50 Best Restaurants**, Gault&Millau, James Beard (US).
- **China (mainland):** **Black Pearl Guide (黑珍珠)**, plus MICHELIN (cities covered) and **China's** regional lists.
- **Asia:** **Asia's 50 Best Restaurants**, MICHELIN (Tokyo/Singapore/Seoul/Bangkok/HK etc.).
- **Others:** the locally authoritative guide (e.g., Gambero Rosso in Italy, Sud de France/La Liste).

**Selection pipeline (apply in order):**
1. **Constraints first:** anchor + max distance, open on the target **date** (verify closures/holidays), party size, dietary needs, budget tier, ambience/"classy interior," child-friendliness.
2. **Awards layer:** prefer current award-holders that pass the constraints; note the award + year.
3. **Tiers:** Recommended (fits all) → Strong alternatives (e.g., relaxes time/distance) → Splurge/special-occasion (e.g., a starred tasting menu).
4. **Evidence per item:** distance from anchor, open-on-date, **menu/booking link**, award + year, one-line "why it fits."
5. **Honesty:** if award data is ambiguous or a venue's status changed, flag "verify on site/at booking."

*Output:* a ranked, link-backed shortlist + a one-line recommendation, reproducing the structure we used for the Lisbon dinner (Praia no Parque / El Corte Inglés / Cervejaria Liberdade).

## 7. Non-functional
- **No API keys**; works offline except map tiles, photos, and Maps links.
- **Privacy:** all state in `localStorage`; nothing leaves the device except optional handoff links the user clicks.
- **Performance:** lazy-load photos; cache Wikipedia lookups.
- **Accessibility/mobile:** responsive; sheet works on tap; large tap targets.
- **Resilience:** every external dependency has a graceful fallback.

## 8. Data schema (`stops.json`)
```jsonc
{
  "n": 1,                       // order in the route
  "name": "Time Out Market",    // display name
  "tag": "START · food",        // short label incl. distance/effort
  "lat": 38.7068, "lon": -9.1462,
  "wiki": "Time Out Market",    // Wikipedia title → photo + summary
  "sig": "...",                 // why it matters
  "visit": "...",               // don't-miss
  "share": "...",               // shareable tidbit
  "opt": false,                 // optional extension? (off-route, flagged)
  "hw": "...",                  // optional quest/homework
  "award": { "name": "MICHELIN", "level": "2 stars", "year": 2026, "src": "https://..." } // for food items
}
```
Trip-level config (anchor, radius, mode, region) sits alongside in a `trip` object.

## 9. Roadmap / open questions
- Multi-day trips (tabs per day); reorder/drag stops in-app.
- "Suggest an edit" → opens a prefilled GitHub issue/PR (pairs with Jules).
- Offline service worker + installable PWA.
- Optional richer photos via a user-supplied key (kept optional, never required).
- Auto-refresh awards/hours on a schedule before the trip.

---
*Derived from the Lisbon build (June 2026). The Lisbon app (`Lisbon-Tuktuk-Passport.html` + `stops.json`) is the reference implementation of this PRD.*
