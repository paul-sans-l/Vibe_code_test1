# Handy Tools

A simple React (Vite) app with five small tools:

| Tool | Needs an API? |
| --- | --- |
| ✅ To-Do List (saved in your browser) | No |
| 🧮 Tip Calculator | No |
| 🌤️ Weather lookup | Yes (placeholder) |
| 💱 Currency Converter | Yes (placeholder) |
| 📰 News Headlines | Yes (placeholder) |

The API tools show **demo data** until you add your own keys.

## Getting started

```bash
npm install
npm run dev
```

Then open the URL it prints (usually http://localhost:5173).

## Adding your APIs

1. Copy `.env.example` to `.env`.
2. Fill in the keys (and URLs, if you use a different provider).
3. Restart `npm run dev`.

| Variable | Used by | Example provider |
| --- | --- | --- |
| `VITE_WEATHER_API_KEY` / `VITE_WEATHER_API_URL` | Weather | OpenWeatherMap |
| `VITE_CURRENCY_API_KEY` / `VITE_CURRENCY_API_URL` | Currency | ExchangeRate-API |
| `VITE_NEWS_API_KEY` / `VITE_NEWS_API_URL` | News | NewsAPI |

If you use a different provider, change the request and response mapping in the matching file in
[`src/services/`](src/services/). Every place to change is marked with a `PLACEHOLDER` comment.

> Note: `VITE_` variables are bundled into the browser code, so anyone using the site can see them.
> That's fine for free/test keys; for paid keys, put the requests behind a small backend.

## Project layout

```
src/
  config/api.js      <- all API keys/URLs in one place
  services/          <- one file per external API (fetch + demo fallback)
  components/        <- one component per tool
  App.jsx            <- tab navigation
```
