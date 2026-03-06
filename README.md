# 🏔️ Mile High Forecast

A clean, dark-themed 7-day weather forecast app for **Denver, Colorado**.

## Features

- 7-day daily forecast (high/low temps, conditions, weather icons)
- Real-time data from [Open-Meteo](https://open-meteo.com) — **no API key required**
- Fully responsive layout
- Zero dependencies — pure HTML, CSS, and vanilla JavaScript
- Dark theme designed for readability

## Live Data

Fetches from Open-Meteo's free forecast API using Denver's coordinates:
- **Latitude:** 39.7392° N
- **Longitude:** 104.9903° W
- **Elevation:** 5,280 ft (the "Mile High City")
- **Timezone:** America/Denver

## Run Locally

Just open `index.html` in any modern browser. No server needed.

```bash
open index.html
# or
python3 -m http.server 8080
```

## Deploy

Works on any static host: GitHub Pages, Netlify, Vercel, Cloudflare Pages, etc.

## Tech Stack

- HTML5
- CSS3 (custom properties, grid, animations)
- Vanilla JavaScript (ES2020+, Fetch API)
- [Open-Meteo API](https://open-meteo.com/en/docs) (free, no auth)

## Weather Icons

Uses WMO Weather Interpretation Codes mapped to emoji for broad browser compatibility.

---

Built with ☀️ for the 5,280 ft city.
