# Blackout Express

Train 07 carries an outlaw courier crew through nine districts. Watch the city’s all-seeing eye give way to the pirate radio cat as the line heads for the outer reaches of the grid.

Open **index.html** in a browser with WebGL 2 and graphics acceleration. The ride runs offline. If you have a ZIP, extract the folder first. Each departure starts in a randomly chosen district. All nine come around in roughly three and a half minutes, with new bends and scenery on later laps.

## Ride controls

| Action | Mouse or touch | Keyboard |
| --- | --- | --- |
| Jump to a district | Select the district name at bottom left | **R** to open the map, **1–9** to jump |
| Change the view | Select the camera | **C** cycles through Chase, Crew, Locomotive and Lookout |
| Launch courier drones | Tap the train, or tap a passenger to get a wave | Focus the train, then press **Space** or **Enter** |
| Pause or resume | Select the pause or play button | **P** |
| Toggle sound | Select the speaker | **M** |
| Hide or restore the controls | | **H** |

Sound starts off. The map pauses the journey while you choose a district. Use the arrow keys and **Enter** to choose, or **Esc** to return. Playback also pauses while the browser tab is hidden.

## The line

| Key | District | What to look for |
| --- | --- | --- |
| 1 | Floodline | A flooded metropolis, surveillance posters, cranes and neon reflected on the water |
| 2 | Cinderworks | Furnace stacks, cooling towers and a platform full of night-shift commuters |
| 3 | Red Expanse | A buried machine with one working eye, rusted pylons and a sandstone arch |
| 4 | Sporewood | Luminous mushrooms, hanging vines and research stations |
| 5 | Static Peaks | Mountain relays and armored sky whales beneath an aurora |
| 6 | Acid Falls | A patrol craft sweeping a dam and glowing chemical spillways |
| 7 | Ghost Market | Night kitchens, radio signs, lanterns, blossoms and fireworks |
| 8 | Blackwater | Pressure gates, mechanical jellyfish and sunken towers |
| 9 | Halo Array | Floating power stations and a rotating gate beside a ringed planet |

For a specific departure, add `?biome=1` through `?biome=9` to the page address. `?preview=1` enables the silent, control-free gallery mode. These can be combined, for example `index.html?biome=8&preview=1`.

## Editing the ride

This folder is an independent adaptation of Sunbell Express. The train, signs, scenery, sound and print effects are generated locally. The gallery uses `index.html`, `version.json`, `preview.jpg` and `assets/`. The built JavaScript includes Three.js under the license in `assets/three-license.txt`.

The source is in `src/`. The route and colors are in `line.js` and `palette.js`. Train geometry and animation live in `rolling.js`, `life.js`, `windows.js` and `travellers.js`. The streaming landscape starts in `country.js`. Lighting, ink contours, hatching and halftone screens are in `light.js` and `lens.js`.

To edit, use Node.js and npm. Run `npm ci` in this folder, then `npm run build`. The following optional checks and renders use Playwright with an installed copy of Google Chrome.

| Command | Output |
| --- | --- |
| `npm test` | Exercises the built files offline, in a sandboxed gallery frame and with WebGL disabled |
| `npm run test:clearance` | Checks the camera sight lines and framing along the route |
| `npm run test:endurance` | Runs 6,000 frames and checks WebGL resources |
| `npm run frames` | Captures all nine departures under `.work/frames/` |
| `npm run proofs` | Rebuilds the square cover and route picker images from the scene |
| `npm run tour` | Renders a 38.4-second MP4 in `media/` using H.264 and AAC via WebCodecs |

Development renders and camera checks use a separate build under `.work/`. The production bundle exposes no debugging controls.
