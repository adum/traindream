# Adding an experiment

Drop each finished journey into its own folder here, such as `experiments/night-train/`. Use lowercase letters, numbers and hyphens. A folder starting with `_` or `.` stays out of the gallery.

```text
experiments/
  night-train/
    index.html
    assets/
    preview.jpg
    version.json
```

The folder selects [Experiments](https://traindream.adum.chatgpt.site/experiments/) automatically. You can reuse a folder name from `versions/`. Each ride gets a separate viewer link.

Use the [usual journey files](../versions/README.md) and add any relevant details to `version.json`.

```json
{
  "title": "Night Train",
  "model": "Exact model name",
  "description": "A train crosses a city after dark.",
  "experimentNote": "Second run with the same night train prompt and model.",
  "prompt": "Build an endless railway through a city at night.",
  "approach": "Started a fresh session with the same settings. The model had no access to the first run."
}
```

The three experiment fields are optional and public. Use `experimentNote` for **What changed** (up to 300 characters), `prompt` for the exact instructions (up to 20,000 characters) and `approach` for tools, settings or steps (up to 5,000 characters).

Run `npm run journey -- --check experiments/night-train` for a browser check. Run `npm run dev` to preview [the local gallery](http://127.0.0.1:5173/experiments/). Publish the next build to make the experiment visible online.
