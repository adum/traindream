import {
  copyFile,
  cp,
  mkdir,
  readFile,
  rm,
  writeFile
} from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  ".."
);
const distRoot = path.join(projectRoot, "dist");
const clientRoot = path.join(distRoot, "client");
const serverRoot = path.join(distRoot, "server");

await rm(distRoot, { recursive: true, force: true });
await Promise.all([
  mkdir(clientRoot, { recursive: true }),
  mkdir(serverRoot, { recursive: true })
]);
await Promise.all([
  mkdir(path.join(clientRoot, "vendor", "build"), { recursive: true }),
  mkdir(path.join(clientRoot, "vendor", "examples", "jsm"), { recursive: true })
]);

await Promise.all([
  copyFile(
    path.join(projectRoot, "src", "styles.css"),
    path.join(clientRoot, "styles.css")
  ),
  copyFile(
    path.join(projectRoot, "public", "og.png"),
    path.join(clientRoot, "og.png")
  ),
  copyFile(
    path.join(projectRoot, "node_modules", "three", "build", "three.module.js"),
    path.join(clientRoot, "vendor", "build", "three.module.js")
  ),
  cp(
    path.join(projectRoot, "node_modules", "three", "examples", "jsm", "postprocessing"),
    path.join(clientRoot, "vendor", "examples", "jsm", "postprocessing"),
    { recursive: true }
  ),
  cp(
    path.join(projectRoot, "node_modules", "three", "examples", "jsm", "shaders"),
    path.join(clientRoot, "vendor", "examples", "jsm", "shaders"),
    { recursive: true }
  )
]);

const sourceMain = await readFile(path.join(projectRoot, "src", "main.js"), "utf8");
await writeFile(
  path.join(clientRoot, "app.js"),
  sourceMain.replaceAll("/node_modules/three/", "/vendor/"),
  "utf8"
);

const sourceHtml = await readFile(path.join(projectRoot, "index.html"), "utf8");
const productionHtml = sourceHtml
  .replace(
    '"/node_modules/three/build/three.module.js"',
    '"/vendor/build/three.module.js"'
  )
  .replace('href="/src/styles.css"', 'href="/styles.css"')
  .replace('src="/src/main.js"', 'src="/app.js"')
  .replace(
    "    <title>Traindream</title>",
    `    <meta property="og:type" content="website" />
    <meta property="og:title" content="Traindream" />
    <meta
      property="og:description"
      content="An endless procedural steam train journey through changing worlds."
    />
    <meta property="og:image" content="__ORIGIN__/og.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Traindream" />
    <meta
      name="twitter:description"
      content="An endless procedural steam train journey through changing worlds."
    />
    <meta name="twitter:image" content="__ORIGIN__/og.png" />
    <title>Traindream</title>`
  );

const workerSource = `const pageTemplate = ${JSON.stringify(productionHtml)};

function pageResponse(request) {
  const origin = new URL(request.url).origin;
  const html = pageTemplate.replaceAll("__ORIGIN__", origin);

  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-cache",
      "referrer-policy": "strict-origin-when-cross-origin",
      "x-content-type-options": "nosniff"
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/" || url.pathname === "/index.html") {
      return pageResponse(request);
    }

    const assetResponse = await env.ASSETS.fetch(request);
    if (assetResponse.status !== 404) {
      return assetResponse;
    }

    if ((request.headers.get("accept") || "").includes("text/html")) {
      return pageResponse(request);
    }

    return assetResponse;
  }
};
`;

await writeFile(path.join(serverRoot, "index.js"), workerSource, "utf8");
