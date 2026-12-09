# Sky Map

Interactive sky map: stars, constellations and planets for your place and time.

- **Sky Map tab** — drag to pan, pinch/scroll to zoom. 2,866 real stars (HYG catalog, mag ≤ 5.5), all 88 constellations with lines and labels, and the Sun, Moon and 8 planets computed in-app from Keplerian orbital elements. Search for stars, constellations and planets. Date/time controls + time slider, geolocation with manual fallback, Milky Way band, red night mode.
- **Telescopes tab** — links out to real live-telescope feeds and remote-telescope services, labeled FREE vs PAID.
- **What's New tab** — newest confirmed sky discoveries, served from `data/discoveries.json` via `/api/discoveries`, so the discovery watch can add finds without rebuilding the app.

No sign-in, no payment, no API key — all data and calculations are local.

## Run

```
npm install
npm start   # http://localhost:3000
```

## Data sources

- Stars: HYG Database (hygdata_v41) — brightest stars, mag ≤ 5.5
- Constellation lines: dieghernan/celestial_data (constellations.lines), IAU western lines
- Planet positions: JPL low-precision Keplerian elements, computed in-browser
