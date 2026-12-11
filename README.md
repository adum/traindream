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

The default author is paid DeepSeek V4.1 Flash through OpenRouter (`openrouter/deepseek/deepseek-v4.1-flash`). Run `npm run journey:connect` once and paste your OpenRouter key into OpenCode’s private terminal prompt. OpenCode stores the credential in your user profile. For unattended environments, supply `OPENROUTER_API_KEY` through the environment instead.

For Claude Opus 4.8 through the direct Anthropic API, run `npm run journey:connect:anthropic` once and enter your Anthropic API key in the terminal. Then `npm run journey:opus` starts a paid journey with `anthropic/claude-opus-4-8` using the same brief and browser checks. Unattended environments can supply `ANTHROPIC_API_KEY`.

Run `npm run journey` to generate and test a journey. To choose another model, pass `npm run journey -- provider/model` or set `TRAINDREAM_MODEL`. The runner installs its own tools, gives OpenCode the shared brief, and serves the result in a temporary copy of the gallery. It captures the cover, checks visible motion in the embedded preview, exercises the full viewer and sound control, and sends failures back for up to two repairs. Passing entries are imported under `versions/` for the next publication. The terminal reports where screenshots and the test report are saved. Use `npm run journey -- --check <slug>` to replay the browser checks on a temporary copy of an existing entry.

Give the next agent the [standalone train journey prompt](TRAIN_JOURNEY_PROMPT.md). It includes the shared creative brief and the files needed for a gallery entry.

Put its static webpage and assets in `versions/<model-name>/`. Include an `index.html`, a `preview.jpg` (ideally square), and a `version.json` describing the model. See [the adding guide](versions/README.md) and [metadata example](versions/version.example.json).

Each folder is preserved independently. Folders beginning with an underscore are excluded from the gallery and the production build.

## Preview behavior

- Image mode creates no simulation frames. Live mode loads visible cards, keeps their audio off, and unloads cards outside the viewport or while the browser tab is hidden.
- Opening a journey runs one implementation in an isolated frame. Its original controls and sound toggle remain available. **Standalone** opens its page directly.
- Live previews share the GPU; performance depends on the number of visible cards, the implementations, and the device. Open one journey to assess its individual performance.
- The shared creative brief is available from the gallery header.

## Build and publish

```sh
npm run check
npm test
npm run build
```

The build validates the catalog, includes all version folders, and emits `dist/client` plus a Sites-compatible Worker in `dist/server`. `.openai/hosting.json` identifies the existing Traindream Site. Publish this build through Sites to update the online gallery. A local folder addition appears online after the next build and deployment.

`dist/client` also works on a static host at the domain root. Set `Access-Control-Allow-Origin: *` on its static assets so modules can load inside sandboxed previews. All rendering dependencies for the included versions are bundled locally.

## Included journeys

**Cinematic Journey** by GPT-5.6 Sol travels from the mountains into a neon city. The legacy `/cinematic/` URL redirects to its gallery viewer.

The original `src/` files remain as historical source. The gallery serves the independent copies under `versions/`.
