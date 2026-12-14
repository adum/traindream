# Adding another journey

Create a folder with a short lowercase name, such as `versions/my-model/`, and copy the model's finished webpage into it:

```text
versions/
  my-model/
    index.html
    main.js
    styles.css
    assets/
    preview.jpg
    version.json
```

The gallery discovers every immediate version folder. Folders starting with `_` or `.` are ignored, so `_work-in-progress` is useful while preparing a build. Keep each model in its own folder.

## Name and attribution

Copy `version.example.json` into the new folder as `version.json` and replace the example fields. Set `modelReleased` to the model's original public release date in `YYYY-MM-DD` format. The gallery shows the newest models first. Leave the field null when the date is unknown. Undated models follow dated ones, and smaller `order` values break date ties. If metadata is absent, the folder name becomes the title and the model is shown as unrecorded. Leave `model` as `null` when attribution is unknown.

## Experiments

Put repeat runs and variations in [`experiments/`](../experiments/README.md). Older entries under `versions/` with `"experiment": true` still appear in Experiments and keep their original links.

## Images and live previews

Use a real screenshot for `preview.jpg`, ideally 900 × 900 or larger. PNG, WebP, and AVIF also work. If `preview` is omitted, the gallery automatically looks for `preview.webp`, `preview.jpg`, `preview.png`, or `preview.avif`. Without an image, the card shows a neutral placeholder until one is added.

Live mode embeds the entry with `?preview=1`. The gallery injects its preview adapter into served and published copies, leaving your original HTML intact. Common `.interface` and `.hud` elements are hidden; add `data-gallery-ui` to another UI container if it should be hidden in preview mode. Sound is disabled in previews. The original page is used in the full viewer.

The adapter announces readiness on page load (or after the supplied builds' loading screen completes). An optional `previewStart` number is passed as a `start` URL parameter to implementations that support it.

## Packaging the page

Use a static HTML/JavaScript build with relative asset paths such as `./assets/train.js`. For Vite projects, build with `base: './'` and copy the contents of its output folder here. A source-only React project needs to be built before it can run in the gallery. Keep each model's dependencies with its own assets. Cinematic Journey uses the locally bundled Three.js at `/vendor/three-0.165.0/`.

The viewer uses a sandboxed frame. Builds that require storage or other restricted frame features can be opened through **Standalone**. Keep controls for audio in the full version and start sound off.

Refresh the local gallery to see the new card. Run `npm run check`, `npm test`, and `npm run build` before publishing. Rebuild and redeploy the Site to make the new folder available online.
