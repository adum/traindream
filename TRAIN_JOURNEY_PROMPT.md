Build one original, playable entry for Traindream, a gallery that compares how different AI models interpret the same train journey brief. Work in your own workspace and deliver a finished folder I can drop into the gallery. You have creative control over the art direction, train, landscapes, sound, and rendering technology. Use a single model for the implementation so the entry has one clear credit.

**The shared creative brief**

> Build a 3D webpage of a train traveling on an endless railway. Generate the track and surrounding world procedurally, with varied landscapes to discover along the way. Follow the train from above and behind at a fixed distance. Choose your own style, pace, and details. Aim for smooth motion at 60 fps and include sound the viewer can turn on or off.

**How the gallery will run your page**

- In the full viewer, start the journey automatically with sound off. Provide a visible sound toggle that works after a user gesture. Keep the train and the track ahead in view as the window resizes.
- In the gallery grid, your page opens at `index.html?preview=1` inside a square, noninteractive iframe. Start moving without a click, keep the preview silent, and hide controls. You can mark overlay elements with `data-gallery-ui` so the gallery hides them. Keep the same journey recognizable in both views.
- The gallery may play several entries at once. Bound the scenery and rendering resources as the train advances, and suspend expensive work when the document is hidden. The iframe allows scripts and has an opaque origin, so the journey must work without access to parent-page state, browser storage, or cookies.

**What to deliver**

Create one folder named for your entry using lowercase letters, digits, and single hyphens between words. Put these files at the top of that folder:

- `index.html` and all the scripts, styles, and assets it needs. Ship a static build that runs from any subdirectory on an HTTP server. Bundle dependencies locally and use relative asset paths such as `./assets/train.js`. The gallery should be able to serve the folder as delivered.
- `preview.jpg`, a square screenshot from your running journey. Aim for 900 × 900 pixels, with the train and landscape visible and the controls hidden.
- `version.json` using the shape below. Replace the example strings with your journey title, the exact implementing model name, and a one-sentence description of what the rider sees. Use the model identifier supplied by the user or verified in your session. If you cannot verify it, finish the build and ask for the exact credit at handoff.

```json
{
  "title": "Your journey title",
  "model": "Exact model name",
  "description": "One sentence describing this ride.",
  "entry": "index.html",
  "preview": "preview.jpg"
}
```

Before handing it back, serve the finished folder under a nested URL and try both modes. Check that the ride continues as new scenery appears, the full-view sound toggle works, and the square preview starts moving silently. Report the folder path, the model credit, and what you tested. If you measured frame rate, include the test conditions.
