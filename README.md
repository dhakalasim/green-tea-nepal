# green-tea-nepal

A field guide to green tea currently produced in Nepal: which gardens are making it, where those gardens actually sit in the eastern hills, the story behind each one, and where to buy it.

- Six real, currently-producing gardens/cooperatives (Jun Chiyabari, Guranse, Tinjure, Kanyam, Kanchanjangha, and the Nepal Tea Collective smallholder network), sourced from each estate's own site and specialty-tea trade coverage.
- An illustrative map of the eastern tea belt (Ilam, Panchthar, Dhankuta, Terhathum) with a locator inset showing where that pocket sits inside Nepal — pins sync with the tea list and legend.
- A "queue" instead of a cart: adding a tea groups it by real retailer and hands off to that retailer's own store to complete the purchase. This site never collects payment details — the gardens listed here are independent businesses this project has no fulfillment relationship with.
- Light/dark theme (defaults to dark) with an orange/marigold accent, toggle in the header.
- A small analytics backend that logs on-site behavior (views, queue adds, retailer click-throughs) and a `/dashboard` page to read the aggregates.

## Stack

- **Frontend** — React + Vite, no router. Tea data lives in [src/data/teas.js](src/data/teas.js); map projection/geometry in [src/data/geo.js](src/data/geo.js).
- **Backend** — Python (FastAPI) + Postgres, in [server/](server/). Logs three event types (`view`, `add_to_queue`, `retailer_click`) and serves aggregated stats.

## Develop — frontend

```sh
npm install
npm run dev       # http://localhost:5173
```

```sh
npm run build
npm run preview   # serves dist/
```

The frontend posts analytics events to `VITE_API_URL` (defaults to `http://localhost:8000`, see `.env.example`). If the API isn't running, event posts fail silently — the site works fully without the backend.

## Develop — backend + analytics dashboard

Requires Postgres. Easiest path is Docker:

```sh
docker compose up --build
# API:       http://localhost:8000
# Dashboard: http://localhost:8000/dashboard/
```

Without Docker, run Postgres locally (e.g. `brew install postgresql@16 && brew services start postgresql@16`, then create a `greentea` role/database matching `server/app/database.py`'s default `DATABASE_URL`) and run the API directly:

```sh
cd server
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Tables are created automatically on startup (`Base.metadata.create_all`) — no separate migration step for this scope.

### Event schema

`POST /api/events` — `{ type: "view" | "add_to_queue" | "retailer_click", tea_id?, tea_name?, retailer_label?, session_id }`

`GET /api/stats/summary` — total events, unique sessions, most-viewed teas, most-queued teas, top retailer click-throughs, and the last 20 events. This powers `/dashboard`.

## Updating tea/garden data

Edit the array in `src/data/teas.js` — each entry needs a garden, district, approximate `lon`/`lat`, elevation, harvest window, tasting note, story, and one or more `buy` links (label + URL) to the seller's own store. Prices and stock aren't tracked here on purpose; always confirm on the retailer's page before ordering.
