## My location (POC)

Mobile-first field tool POC to **create/edit saved locations** on top of a map.

### What it does
- **Full-screen map** (MapLibre) + **deck.gl marker** (draggable).
- **Add location** (FAB `+`): opens a bottom-sheet form, shows a marker at the user location (or fallback), and lets you drag it.
- **Locations list** (hamburger FAB): full-screen list; tapping an item opens edit mode.
- **Persistence**: locations are stored in **localStorage**.
- **Sync**: button shows `alert("Uploading data...")` (no backend).
- **Basemaps**: CARTO basemaps (no token) + select switcher ([BASEMAP docs](https://deck.gl/docs/api-reference/carto/basemap)).
- **Zoom**: official deck.gl `ZoomWidget` ([ZoomWidget docs](https://deck.gl/docs/api-reference/widgets/zoom-widget)).

### Tech stack
- Vite + React 19 + TypeScript
- Material UI
- deck.gl (React)
- MapLibre via `react-map-gl`
- Capacitor Geolocation (with web fallback)

### Local storage
- Key: `my-location.records.v1`

### Getting started
```bash
pnpm install
pnpm dev
```

### Build
```bash
pnpm build
pnpm preview
```

### Capacitor (optional)
This repo includes `capacitor.config.ts`. To run on a device you typically:
```bash
pnpm build
npx cap init
npx cap add ios # or android
npx cap copy
npx cap open ios
```

### Notes
- App UI language is **English** by design.
- Basemap usage must follow CARTO’s terms (see the deck.gl docs linked above).
