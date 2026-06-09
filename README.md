# PolyIntel Marketing Dashboard

A single-page React/Vite marketing dashboard for PolyIntel consensus signals on Polymarket. Explains how consensus signals work, performance stats, and links to the Telegram community.

## Run locally

```bash
npm install
npm run dev
```

Open:

```txt
http://localhost:5173
```

## Build for production

```bash
npm run build
npm run preview
```

## Customize copy and links

Edit the constants at the top of `src/App.jsx`:

- `TAGLINE` — one-sentence value proposition
- `TELEGRAM` — group link and handle (`@polymarketconsensus`)
- `STATS`, `CATEGORIES`, `PREMIUM_BENEFITS`, `WALLET_CRITERIA`
