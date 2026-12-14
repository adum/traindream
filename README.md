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

Run `npm run journey:qwen` for Qwen4 Max through the same OpenRouter connection. It uses `openrouter/qwen/qwen4-max` with `xhigh` reasoning effort.

For Claude Opus 4.8 through the direct Anthropic API, run `npm run journey:connect:anthropic` once and enter your Anthropic API key in the terminal. Then `npm run journey:opus` starts a paid journey with `anthropic/claude-opus-4-8` using the same brief and browser checks. Unattended environments can supply `ANTHROPIC_API_KEY`.

For the direct OpenAI API, run `npm run journey:connect:openai` once and enter your OpenAI API key at the terminal prompt. Unattended runs can use `OPENAI_API_KEY`. Run `npm run journey:gpt52` for the paid `openai/gpt-5.2-2025-12-11` snapshot at `xhigh` reasoning effort. The snapshot configuration applies only to its temporary authoring workspace.

Run `npm run journey` to generate and test a journey. To choose another model, pass `npm run journey -- provider/model` or set `TRAINDREAM_MODEL`. Every model gets the same brief, one authoring session of up to two hours, and access to the same browser self-test. Let the model work independently. The runner never sends follow-up feedback or starts a repair session.

The self-test resolves paths from its own location, so `node test-ride.mjs` in the workspace and `node ../test-ride.mjs` in a build subfolder test the same submission. After the session, the runner checks a fresh copy independently. Use `npm run journey -- --check <slug>` to run the same checks on a temporary copy of an existing entry.

The terminal prints the folder containing screenshots and `report.json`. The report records authoring and validation separately. A timed-out session gets a diagnostic check of the saved draft and exits unsuccessfully even if that draft passes. The runner imports completed, passing entries under `versions/`.

If a folder name is taken, the runner checks and imports the new ride using the first available suffix (`-2`, `-3`, etc.). It keeps the original entry and both titles intact. To recover a completed submission after a failed import, run `npm run journey -- --resume "<workspace>" <provider/model>` with the workspace and model printed at the start of the run. This checks and imports the saved files without starting another model session.

The checker verifies motion in both previews and the full viewer, captures browser errors, and tests for silence, an audio signal, and silence again as it toggles sound. It samples Chrome’s displayed frames over three seconds in the full viewer and reports FPS and the 95th-percentile frame interval. These measurements describe the test machine and viewport.

Give the next agent the [standalone train journey prompt](TRAIN_JOURNEY_PROMPT.md). It includes the shared creative brief and the files needed for a gallery entry.

Put its static webpage and assets in `versions/<model-name>/`. Include an `index.html`, a `preview.jpg` (ideally square), and a `version.json` describing the model. See [the adding guide](versions/README.md) and [metadata example](versions/version.example.json).

For alternate prompts, repeat runs, and other variations, drop the same files in [`experiments/<run-name>/`](experiments/README.md). The folder automatically selects the Experiments gallery. You can include a note, the prompt, and the approach in `version.json`.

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

The build validates the catalog, includes both galleries, and emits `dist/client` plus a Sites-compatible Worker in `dist/server`. `.openai/hosting.json` identifies the existing Traindream Site. Publish this build through Sites to update the online gallery. A local folder addition appears online after the next build and deployment.

`dist/client` also works on a static host at the domain root. Set `Access-Control-Allow-Origin: *` on its static assets so modules can load inside sandboxed previews. All rendering dependencies for the included versions are bundled locally.

## Included journeys

**Cinematic Journey** by GPT-5.6 Sol travels from the mountains into a neon city. The legacy `/cinematic/` URL redirects to its gallery viewer.

The original `src/` files remain as historical source. The gallery serves the independent copies under `versions/`.
