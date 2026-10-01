# Traindream — the model gallery

A publishable collection of independent AI-generated train journeys. The front page uses square screenshots by default. Switch **Live** on to run all visible previews together; open a card for the complete journey, sound controls, restart, and fullscreen.

## Run locally

Requires Node.js 18 or later.

```sh
npm install
npm run dev
```

Open `http://127.0.0.1:5173`. Refresh the gallery after adding a version. The development server discovers folders automatically; no gallery source edits are needed.

## Add a model

Put its static webpage and assets in `versions/<model-name>/`. Include an `index.html`, a `preview.jpg` (ideally square), and a `version.json` describing the model. See [the adding guide](versions/README.md) and [metadata example](versions/version.example.json).

Each folder is preserved independently. Metadata can be corrected without changing its implementation. Missing model attribution is displayed as “Model not recorded.” The included Endless Journey and Cinematic Journey are two existing builds whose model names have not been recorded.

## Preview behavior

- Image mode creates no simulation frames. Live mode loads visible cards, keeps their audio off, and unloads cards outside the viewport or while the browser tab is hidden.
- Opening a journey runs one implementation in an isolated frame. Its original controls and sound toggle remain available. **Standalone** opens its page directly.
- Live previews share the GPU; performance depends on the number of visible cards, the implementations, and the device. Open one journey to assess its individual performance.
- The shared original prompt is available from the gallery header.

## Build and publish

```sh
npm run check
npm test
npm run build
```

The build validates the catalog, includes all version folders, and emits `dist/client` plus a Sites-compatible Worker in `dist/server`. `.openai/hosting.json` identifies the existing Traindream Site. Publish this build through Sites to update the online gallery. A local folder addition appears online after the next build and deployment.

`dist/client` also works on a static host at the domain root. Set `Access-Control-Allow-Origin: *` on its static assets so modules can load inside sandboxed previews. All rendering dependencies for the included versions are bundled locally.

## Included journeys

**Endless Journey** has seven changing biomes, day and night, weather, steam, passengers, birds, settlements, bridges, and tunnels. Space pauses, M toggles sound, F requests fullscreen, and Speed cycles the pace. Rendering uses instancing, a rolling chunk window, incremental generation, pooled particles, and adaptive resolution. Sound starts off. Reduced-motion preferences start this journey paused.

**Cinematic Journey** is the earlier mountain-to-neon-city presentation. The legacy `/cinematic/` URL redirects to its gallery viewer.

The original `src/` files remain as historical source. The gallery serves the independent copies under `versions/`.
