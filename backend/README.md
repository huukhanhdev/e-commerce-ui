# Backend for E-commerce D2C Website UI

This folder contains a minimal Express + TypeScript backend providing product and cart endpoints for the frontend.

Quick start (macOS / zsh):

```bash
cd backend
npm install
npm run dev
```

Server runs at `http://localhost:4000` by default.

Endpoints:
- `GET /api/products` - list products. Supports `?q=` and `?badge=` filters.
- `GET /api/products/:id` - single product
- `GET /api/cart` - get current in-memory cart
- `POST /api/cart/add` - body `{ productId, qty? }`
- `POST /api/cart/remove` - body `{ productId }`
- `POST /api/cart/clear` - clears cart

- `POST /api/seed` - reload seed data from `src/data/products.seed.json` and persist to `src/data/products.json`

Seeding notes:
- A default `products.json` is created from `products.seed.json` if missing.
- To reload the seed at runtime without restarting the server, run:

```bash
curl -X POST http://localhost:4000/api/seed
```

This updates the in-memory products and writes the JSON to disk.

Notes:
- This is a development prototype. Cart is stored in-memory and will reset on server restart.
- Adjust CORS origin in `src/index.ts` if your frontend runs on a different port.
