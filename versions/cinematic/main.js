import * as THREE from "three";
import { EffectComposer } from "/vendor/three-0.165.0/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "/vendor/three-0.165.0/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "/vendor/three-0.165.0/examples/jsm/postprocessing/UnrealBloomPass.js";

const canvas = document.querySelector("#world");
const biomeName = document.querySelector("#biomeName");
const distanceReadout = document.querySelector("#distanceReadout");
const audioToggle = document.querySelector("#audioToggle");
const audioStatus = document.querySelector("#audioStatus");

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x1d2a39, 0.0062);

const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 720);
camera.position.set(0, 18.5, -29);
camera.lookAt(0, 2.7, 35);

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: "high-performance"
});
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.22;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.72,
  0.52,
  0.8
);
composer.addPass(bloomPass);

const WORLD = {
  chunkLength: 48,
  behind: 72,
  ahead: 336,
  speed: 13.5,
  distance: 0
};

const shared = {
  cube: new THREE.BoxGeometry(1, 1, 1),
  cylinder8: new THREE.CylinderGeometry(1, 1, 1, 8),
  cylinder12: new THREE.CylinderGeometry(1, 1, 1, 12),
  cone6: new THREE.ConeGeometry(1, 2, 6),
  cone8: new THREE.ConeGeometry(1, 2, 8),
  sphere8: new THREE.IcosahedronGeometry(1, 1),
  plane: new THREE.PlaneGeometry(1, 1)
};

const materials = {
  viaduct: new THREE.MeshStandardMaterial({
    color: 0x4b4b4a,
    roughness: 0.92,
    metalness: 0.06
  }),
  viaductEdge: new THREE.MeshStandardMaterial({
    color: 0x2b2c2d,
    roughness: 0.88
  }),
  sleeper: new THREE.MeshStandardMaterial({
    color: 0x3a2117,
    roughness: 0.96
  }),
  rail: new THREE.MeshStandardMaterial({
    color: 0x8a8f92,
    roughness: 0.28,
    metalness: 0.88
  }),
  forestGround: new THREE.MeshStandardMaterial({
    color: 0x354628,
    roughness: 1,
    vertexColors: true,
    flatShading: true
  }),
  cityGround: new THREE.MeshStandardMaterial({
    color: 0x111a25,
    roughness: 0.78,
    metalness: 0.14,
    vertexColors: true,
    flatShading: true
  }),
  water: new THREE.MeshStandardMaterial({
    color: 0x245569,
    emissive: 0x092d3d,
    emissiveIntensity: 0.22,
    roughness: 0.38,
    metalness: 0.2,
    transparent: true,
    opacity: 0.88
  }),
  trunk: new THREE.MeshStandardMaterial({
    color: 0x38291d,
    roughness: 1
  }),
  rock: new THREE.MeshStandardMaterial({
    color: 0x5f6460,
    roughness: 0.96,
    flatShading: true
  }),
  snow: new THREE.MeshStandardMaterial({
    color: 0xcfd8d8,
    roughness: 0.92,
    flatShading: true
  }),
  cityDark: new THREE.MeshStandardMaterial({
    color: 0x101722,
    roughness: 0.7,
    metalness: 0.28
  }),
  roof: new THREE.MeshStandardMaterial({
    color: 0x151a22,
    roughness: 0.68,
    metalness: 0.34
  }),
  antenna: new THREE.MeshStandardMaterial({
    color: 0x657383,
    roughness: 0.34,
    metalness: 0.82
  }),
  locomotive: new THREE.MeshStandardMaterial({
    color: 0x315744,
    roughness: 0.44,
    metalness: 0.48
  }),
  locomotiveDark: new THREE.MeshStandardMaterial({
    color: 0x151a18,
    roughness: 0.52,
    metalness: 0.58
  }),
  brass: new THREE.MeshStandardMaterial({
    color: 0xba7b2d,
    emissive: 0x3a1702,
    emissiveIntensity: 0.22,
    roughness: 0.26,
    metalness: 0.86
  }),
  wheel: new THREE.MeshStandardMaterial({
    color: 0x252626,
    roughness: 0.48,
    metalness: 0.72
  }),
  lamp: new THREE.MeshBasicMaterial({
    color: 0xffc56b,
    toneMapped: false
  }),
  window: new THREE.MeshStandardMaterial({
    color: 0x18283a,
    emissive: 0x74b9d7,
    emissiveIntensity: 1.6,
    roughness: 0.24,
    metalness: 0.38
  }),
  windowWarm: new THREE.MeshStandardMaterial({
    color: 0x3a2515,
    emissive: 0xffa343,
    emissiveIntensity: 1.35,
    roughness: 0.3,
    metalness: 0.24
  }),
  skin: new THREE.MeshStandardMaterial({
    color: 0xc98d68,
    roughness: 0.82
  }),
  uniform: new THREE.MeshStandardMaterial({
    color: 0x172c44,
    roughness: 0.72
  }),
  cap: new THREE.MeshStandardMaterial({
    color: 0x0d1927,
    roughness: 0.7
  })
};

const pineMaterials = [
  0x1d4538,
  0x29543e,
  0x386040,
  0x53663a,
  0x766437,
  0x925d2d
].map(
  (color) =>
    new THREE.MeshStandardMaterial({
      color,
      roughness: 1,
      flatShading: true
    })
);

const peakMaterials = [0x737070, 0x807878, 0x62696b].map(
  (color) =>
    new THREE.MeshStandardMaterial({
      color,
      roughness: 1,
      flatShading: true
    })
);

function hash(value) {
  const x = Math.sin(value * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function rngFor(seed) {
  let state = (seed | 0) + 0x6d2b79f5;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function smoothstep(a, b, value) {
  const t = THREE.MathUtils.clamp((value - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
}

function trackX(z) {
  return (
    Math.sin(z * 0.0082) * 13.5 +
    Math.sin(z * 0.0168 + 1.1) * 4.2 +
    Math.sin(z * 0.0031 - 0.7) * 6
  );
}

function trackHeading(z) {
  const step = 0.5;
  return Math.atan2(trackX(z + step) - trackX(z - step), step * 2);
}

function worldPoint(z, lateral = 0) {
  const heading = trackHeading(z);
  return new THREE.Vector3(
    trackX(z) + Math.cos(heading) * lateral,
    0,
    z - Math.sin(heading) * lateral
  );
}

function pointInFrame(point, centerZ, centerHeading) {
  const center = worldPoint(centerZ);
  const dx = point.x - center.x;
  const dz = point.z - center.z;
  const cos = Math.cos(centerHeading);
  const sin = Math.sin(centerHeading);
  return new THREE.Vector3(
    dx * cos - dz * sin,
    point.y,
    dx * sin + dz * cos
  );
}

function forestHeight(lateral, z) {
  const rise = smoothstep(8, 72, lateral);
  const ridge =
    Math.sin(z * 0.022 + lateral * 0.075) * 2.1 +
    Math.sin(z * 0.009 - lateral * 0.13) * 1.25;
  const broadHill =
    Math.pow(smoothstep(26, 82, lateral), 1.35) *
    (8.5 + Math.sin(z * 0.006 + lateral * 0.025) * 5.5);
  const riverCut =
    Math.exp(-Math.pow((lateral - riverLateral(z)) / 6.5, 2)) * 8.4;
  return -4.8 + rise * (2.2 + ridge) + broadHill - riverCut;
}

function riverLateral(z) {
  return 31 + Math.sin(z * 0.025) * 4.6 + Math.sin(z * 0.008 + 1.2) * 2.8;
}

function cityHeight(lateral, z) {
  const distance = Math.abs(lateral);
  return (
    -5.2 -
    smoothstep(18, 75, distance) * 2.3 +
    Math.sin(z * 0.028 + distance * 0.08) * 0.35
  );
}

function addUnitMesh(parent, geometry, material, position, scale, rotationY = 0) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.copy(position);
  mesh.scale.copy(scale);
  mesh.rotation.y = rotationY;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function addPathBeam(
  parent,
  centerZ,
  z0,
  z1,
  lateral,
  y,
  width,
  height,
  material
) {
  const centerHeading = trackHeading(centerZ);
  const p0 = worldPoint(z0, lateral);
  const p1 = worldPoint(z1, lateral);
  const local0 = pointInFrame(p0, centerZ, centerHeading);
  const local1 = pointInFrame(p1, centerZ, centerHeading);
  const midpoint = local0.clone().add(local1).multiplyScalar(0.5);
  midpoint.y = y;
  const length = Math.hypot(local1.x - local0.x, local1.z - local0.z);
  const angle = Math.atan2(local1.x - local0.x, local1.z - local0.z);
  return addUnitMesh(
    parent,
    shared.cube,
    material,
    midpoint,
    new THREE.Vector3(width, height, length + 0.18),
    angle
  );
}

function placeAtPath(object, centerZ, z, lateral, y) {
  const centerHeading = trackHeading(centerZ);
  const position = pointInFrame(worldPoint(z, lateral), centerZ, centerHeading);
  position.y = y;
  object.position.copy(position);
  object.rotation.y = trackHeading(z) - centerHeading;
}

function buildTerrain(centerZ, side) {
  const zSegments = 8;
  const lateralSegments = 14;
  const positions = [];
  const colors = [];
  const indices = [];
  const zStart = centerZ - WORLD.chunkLength * 0.5;
  const zEnd = centerZ + WORLD.chunkLength * 0.5;
  const centerHeading = trackHeading(centerZ);
  const forest = side === "forest";
  const near = forest ? 4.5 : -4.5;
  const far = forest ? 88 : -88;
  const color = new THREE.Color();

  for (let iz = 0; iz <= zSegments; iz += 1) {
    const z = THREE.MathUtils.lerp(zStart, zEnd, iz / zSegments);
    for (let il = 0; il <= lateralSegments; il += 1) {
      const lateral = THREE.MathUtils.lerp(near, far, il / lateralSegments);
      const point = worldPoint(z, lateral);
      point.y = forest
        ? forestHeight(lateral, z)
        : cityHeight(lateral, z);
      const local = pointInFrame(point, centerZ, centerHeading);
      positions.push(local.x, local.y, local.z);

      if (forest) {
        const heightTone = THREE.MathUtils.clamp((point.y + 7) / 18, 0, 1);
        color.set(0x385033).lerp(new THREE.Color(0x8a8051), heightTone * 0.68);
      } else {
        const pulse = 0.5 + 0.5 * Math.sin(z * 0.13 + lateral * 0.08);
        color.set(0x101925).lerp(new THREE.Color(0x1b2d3b), pulse * 0.28);
      }
      colors.push(color.r, color.g, color.b);
    }
  }

  const row = lateralSegments + 1;
  for (let iz = 0; iz < zSegments; iz += 1) {
    for (let il = 0; il < lateralSegments; il += 1) {
      const a = iz * row + il;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      if (forest) {
        indices.push(a, c, b, b, c, d);
      } else {
        indices.push(a, b, c, b, d, c);
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(
    geometry,
    forest ? materials.forestGround : materials.cityGround
  );
  mesh.receiveShadow = true;
  return mesh;
}

function makePine(scale, materialIndex) {
  const group = new THREE.Group();
  const foliage = pineMaterials[materialIndex % pineMaterials.length];
  addUnitMesh(
    group,
    shared.cylinder8,
    materials.trunk,
    new THREE.Vector3(0, scale * 0.85, 0),
    new THREE.Vector3(scale * 0.15, scale * 1.7, scale * 0.15)
  );
  const layers = [
    [scale * 1.38, scale * 1.25],
    [scale * 2.15, scale * 1.05],
    [scale * 2.78, scale * 0.76]
  ];
  for (const [y, radius] of layers) {
    addUnitMesh(
      group,
      shared.cone6,
      foliage,
      new THREE.Vector3(0, y, 0),
      new THREE.Vector3(radius, scale * 0.92, radius),
      hash(y) * Math.PI
    );
  }
  return group;
}

function makePeak(radius, height, materialIndex, snowAmount) {
  const group = new THREE.Group();
  addUnitMesh(
    group,
    shared.cone6,
    peakMaterials[materialIndex % peakMaterials.length],
    new THREE.Vector3(0, height * 0.5, 0),
    new THREE.Vector3(radius, height * 0.5, radius),
    materialIndex * 0.73
  );
  if (snowAmount > 0) {
    const capHeight = height * snowAmount;
    addUnitMesh(
      group,
      shared.cone6,
      materials.snow,
      new THREE.Vector3(0, height - capHeight * 0.5, 0),
      new THREE.Vector3(radius * snowAmount * 1.15, capHeight * 0.5, radius * snowAmount * 1.15),
      materialIndex * 0.73
    );
  }
  return group;
}

const facadeMaterials = [];
function makeFacadeMaterial(index) {
  if (facadeMaterials[index]) {
    return facadeMaterials[index];
  }
  const palettes = [
    ["#0c1420", "#42d9ff", "#ffae57"],
    ["#111421", "#ff4ea3", "#78f0ff"],
    ["#121b25", "#ffe277", "#5ccfff"],
    ["#10111c", "#bc6bff", "#ff655e"]
  ];
  const [base, a, b] = palettes[index % palettes.length];
  const textureCanvas = document.createElement("canvas");
  textureCanvas.width = 128;
  textureCanvas.height = 256;
  const context = textureCanvas.getContext("2d");
  context.fillStyle = base;
  context.fillRect(0, 0, 128, 256);
  for (let y = 12; y < 248; y += 20) {
    for (let x = 10; x < 120; x += 18) {
      const lit = hash(index * 918 + x * 17 + y * 31) > 0.27;
      context.fillStyle = lit
        ? hash(index * 77 + x + y) > 0.74
          ? b
          : a
        : "#172332";
      context.globalAlpha = lit ? 0.78 : 0.5;
      context.fillRect(x, y, 8, 8);
    }
  }
  context.globalAlpha = 1;
  const texture = new THREE.CanvasTexture(textureCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const material = new THREE.MeshStandardMaterial({
    color: 0x273342,
    map: texture,
    emissiveMap: texture,
    emissive: new THREE.Color(a),
    emissiveIntensity: 1.15,
    roughness: 0.62,
    metalness: 0.24
  });
  facadeMaterials[index] = material;
  return material;
}

const signMaterials = [];
const signData = [
  ["未来", "#ff4b46", "#ffd6a1"],
  ["夢", "#ff3ca6", "#ffe3f4"],
  ["夜市", "#26ddff", "#dcfbff"],
  ["光", "#8f63ff", "#efe5ff"],
  ["駅", "#ff9d2e", "#fff0b5"],
  ["東京", "#35efcf", "#e4fff9"]
];

function makeSignMaterial(index) {
  if (signMaterials[index]) {
    return signMaterials[index];
  }
  const [glyphs, glow, textColor] = signData[index % signData.length];
  const textureCanvas = document.createElement("canvas");
  textureCanvas.width = 160;
  textureCanvas.height = 512;
  const context = textureCanvas.getContext("2d");
  context.fillStyle = "rgba(6, 10, 20, 0.95)";
  context.fillRect(0, 0, 160, 512);
  context.strokeStyle = glow;
  context.lineWidth = 8;
  context.shadowColor = glow;
  context.shadowBlur = 20;
  context.strokeRect(10, 10, 140, 492);
  context.fillStyle = textColor;
  context.font = "bold 76px sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.shadowColor = glow;
  context.shadowBlur = 24;
  const characters = [...glyphs];
  characters.forEach((character, characterIndex) => {
    const spacing = 325 / Math.max(1, characters.length - 1);
    const y =
      characters.length === 1
        ? 256
        : 94 + characterIndex * spacing;
    context.fillText(character, 80, y);
  });
  const texture = new THREE.CanvasTexture(textureCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const material = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    map: texture,
    toneMapped: false
  });
  signMaterials[index] = material;
  return material;
}

function makeBuilding(width, depth, height, style, rng) {
  const group = new THREE.Group();
  const body = addUnitMesh(
    group,
    shared.cube,
    makeFacadeMaterial(style % 4),
    new THREE.Vector3(0, height * 0.5, 0),
    new THREE.Vector3(width, height, depth)
  );
  body.castShadow = true;

  const tiered = rng() > 0.52;
  if (tiered) {
    for (let tier = 0; tier < 3; tier += 1) {
      const y = height * (0.58 + tier * 0.15);
      const taper = 1 - tier * 0.16;
      addUnitMesh(
        group,
        shared.cube,
        materials.roof,
        new THREE.Vector3(0, y, 0),
        new THREE.Vector3(width * (1.22 - tier * 0.08), 0.34, depth * (1.18 - tier * 0.08))
      );
      addUnitMesh(
        group,
        shared.cube,
        makeFacadeMaterial((style + tier + 1) % 4),
        new THREE.Vector3(0, y + height * 0.068, 0),
        new THREE.Vector3(width * 0.75 * taper, height * 0.13, depth * 0.72 * taper)
      );
    }
  } else {
    addUnitMesh(
      group,
      shared.cube,
      materials.roof,
      new THREE.Vector3(0, height + 0.25, 0),
      new THREE.Vector3(width * 1.12, 0.5, depth * 1.1)
    );
    addUnitMesh(
      group,
      shared.cylinder8,
      materials.antenna,
      new THREE.Vector3(0, height + 3, 0),
      new THREE.Vector3(0.08, 5.5, 0.08)
    );
    const beacon = new THREE.Mesh(shared.sphere8, materials.lamp);
    beacon.scale.setScalar(0.14);
    beacon.position.y = height + 5.7;
    group.add(beacon);
  }

  if (rng() > 0.34) {
    const signWidth = THREE.MathUtils.clamp(width * 0.42, 1.3, 2.5);
    const signHeight = Math.min(height * 0.48, 9);
    const sign = new THREE.Mesh(shared.plane, makeSignMaterial(style % signData.length));
    sign.position.set(width * 0.3, height * 0.56, -depth * 0.505 - 0.04);
    sign.rotation.y = Math.PI;
    sign.scale.set(signWidth, signHeight, 1);
    group.add(sign);
  }

  return group;
}

function buildTrack(chunk, centerZ) {
  const start = centerZ - WORLD.chunkLength * 0.5;
  const end = centerZ + WORLD.chunkLength * 0.5;
  const step = 4;
  for (let z = start; z < end - 0.01; z += step) {
    const z1 = Math.min(end, z + step);
    addPathBeam(chunk, centerZ, z, z1, 0, 0.2, 7.4, 0.72, materials.viaduct);
    addPathBeam(chunk, centerZ, z, z1, -3.3, 0.7, 0.26, 0.58, materials.viaductEdge);
    addPathBeam(chunk, centerZ, z, z1, 3.3, 0.7, 0.26, 0.58, materials.viaductEdge);
    addPathBeam(chunk, centerZ, z, z1, -1.12, 1.03, 0.12, 0.16, materials.rail);
    addPathBeam(chunk, centerZ, z, z1, 1.12, 1.03, 0.12, 0.16, materials.rail);
  }

  for (let z = start; z < end; z += 1.9) {
    const sleeper = new THREE.Mesh(shared.cube, materials.sleeper);
    sleeper.scale.set(3.4, 0.18, 0.34);
    sleeper.castShadow = true;
    sleeper.receiveShadow = true;
    placeAtPath(sleeper, centerZ, z, 0, 0.87);
    chunk.add(sleeper);
  }

  for (let z = start + 8; z < end; z += 16) {
    const terrainY = Math.max(forestHeight(4.5, z), cityHeight(-4.5, z));
    const pierHeight = -terrainY + 0.2;
    const pier = new THREE.Group();
    addUnitMesh(
      pier,
      shared.cube,
      materials.viaduct,
      new THREE.Vector3(0, pierHeight * 0.5, 0),
      new THREE.Vector3(2.1, pierHeight, 2.1)
    );
    addUnitMesh(
      pier,
      shared.cube,
      materials.viaductEdge,
      new THREE.Vector3(0, pierHeight, 0),
      new THREE.Vector3(5.6, 0.5, 1.2)
    );
    placeAtPath(pier, centerZ, z, 0, terrainY);
    chunk.add(pier);
  }
}

function buildForest(chunk, centerZ, index, rng) {
  chunk.add(buildTerrain(centerZ, "forest"));
  const start = centerZ - WORLD.chunkLength * 0.5;
  const end = centerZ + WORLD.chunkLength * 0.5;

  for (let z = start; z < end; z += 4) {
    const z1 = Math.min(end, z + 4);
    const river = (riverLateral(z) + riverLateral(z1)) * 0.5;
    addPathBeam(chunk, centerZ, z, z1, river, -4.5, 3.7, 0.1, materials.water);
  }

  const pineCount = 28;
  for (let treeIndex = 0; treeIndex < pineCount; treeIndex += 1) {
    const lateral = 8 + rng() * 72;
    const z = start + rng() * WORLD.chunkLength;
    const scale = 0.65 + rng() * (lateral > 48 ? 1.35 : 1.8);
    const autumnBias = smoothstep(35, 82, lateral);
    const materialIndex =
      rng() < autumnBias * 0.3 ? 4 + Math.floor(rng() * 2) : Math.floor(rng() * 4);
    const pine = makePine(scale, materialIndex);
    placeAtPath(pine, centerZ, z, lateral, forestHeight(lateral, z));
    pine.rotation.y += rng() * Math.PI * 2;
    chunk.add(pine);
  }

  const rockCount = 7;
  for (let rockIndex = 0; rockIndex < rockCount; rockIndex += 1) {
    const lateral = 9 + rng() * 69;
    const z = start + rng() * WORLD.chunkLength;
    const rock = new THREE.Mesh(shared.sphere8, materials.rock);
    const scale = 0.55 + rng() * 1.9;
    rock.scale.set(scale * (0.7 + rng()), scale, scale * (0.7 + rng()));
    rock.rotation.set(rng() * 2, rng() * 2, rng() * 2);
    rock.castShadow = true;
    placeAtPath(rock, centerZ, z, lateral, forestHeight(lateral, z) + scale * 0.35);
    chunk.add(rock);
  }

  if (index % 2 === 0) {
    const lateral = 67 + rng() * 17;
    const z = centerZ + (rng() - 0.5) * 18;
    const height = 24 + rng() * 19;
    const peak = makePeak(8 + rng() * 5, height, index, 0.25 + rng() * 0.18);
    placeAtPath(peak, centerZ, z, lateral, forestHeight(lateral, z) - 1.5);
    chunk.add(peak);
  }

  if (index % 5 === 1) {
    const waterfall = new THREE.Mesh(
      shared.plane,
      new THREE.MeshBasicMaterial({
        color: 0xa8efff,
        transparent: true,
        opacity: 0.7,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    waterfall.scale.set(3.5, 12, 1);
    waterfall.rotation.y = Math.PI;
    const z = centerZ - 6;
    placeAtPath(waterfall, centerZ, z, 46, forestHeight(46, z) + 3);
    chunk.add(waterfall);
  }
}

function buildCity(chunk, centerZ, index, rng) {
  chunk.add(buildTerrain(centerZ, "city"));
  const start = centerZ - WORLD.chunkLength * 0.5;
  const buildingCount = 10;

  for (let buildingIndex = 0; buildingIndex < buildingCount; buildingIndex += 1) {
    const band = buildingIndex % 3;
    const lateral = -(15 + band * 18 + rng() * 13);
    const z = start + rng() * WORLD.chunkLength;
    const distance = Math.abs(lateral);
    const width = 3.8 + rng() * 4.6;
    const depth = 4.4 + rng() * 5.2;
    const height =
      9 +
      rng() * 16 +
      smoothstep(22, 70, distance) * (10 + rng() * 18);
    const building = makeBuilding(
      width,
      depth,
      height,
      Math.abs(index * 11 + buildingIndex),
      rng
    );
    placeAtPath(building, centerZ, z, lateral, cityHeight(lateral, z));
    chunk.add(building);
  }

  for (let lightIndex = 0; lightIndex < 7; lightIndex += 1) {
    const lateral = -(8 + rng() * 54);
    const z = start + rng() * WORLD.chunkLength;
    const colors = [0xff3d99, 0x37dcff, 0xff653e, 0xa56bff];
    const post = new THREE.Group();
    addUnitMesh(
      post,
      shared.cylinder8,
      materials.antenna,
      new THREE.Vector3(0, 1.2, 0),
      new THREE.Vector3(0.06, 2.4, 0.06)
    );
    const lampMaterial = new THREE.MeshBasicMaterial({
      color: colors[lightIndex % colors.length],
      toneMapped: false
    });
    const lamp = new THREE.Mesh(shared.sphere8, lampMaterial);
    lamp.position.y = 2.45;
    lamp.scale.setScalar(0.13);
    post.add(lamp);
    placeAtPath(post, centerZ, z, lateral, cityHeight(lateral, z));
    chunk.add(post);
  }
}

const chunks = new Map();

function createChunk(index) {
  const centerZ = (index + 0.5) * WORLD.chunkLength;
  const chunk = new THREE.Group();
  chunk.userData.centerZ = centerZ;
  chunk.userData.heading = trackHeading(centerZ);
  chunk.userData.disposableGeometries = [];
  const rng = rngFor(index * 92821 + 413);

  buildTrack(chunk, centerZ);
  buildForest(chunk, centerZ, index, rng);
  buildCity(chunk, centerZ, index, rng);

  chunk.traverse((object) => {
    if (
      object.isMesh &&
      object.geometry !== shared.cube &&
      object.geometry !== shared.cylinder8 &&
      object.geometry !== shared.cylinder12 &&
      object.geometry !== shared.cone6 &&
      object.geometry !== shared.cone8 &&
      object.geometry !== shared.sphere8 &&
      object.geometry !== shared.plane
    ) {
      chunk.userData.disposableGeometries.push(object.geometry);
    }
  });
  scene.add(chunk);
  chunks.set(index, chunk);
}

function destroyChunk(index) {
  const chunk = chunks.get(index);
  if (!chunk) {
    return;
  }
  scene.remove(chunk);
  for (const geometry of new Set(chunk.userData.disposableGeometries)) {
    geometry.dispose();
  }
  chunks.delete(index);
}

function updateChunks() {
  const first = Math.floor((WORLD.distance - WORLD.behind) / WORLD.chunkLength);
  const last = Math.floor((WORLD.distance + WORLD.ahead) / WORLD.chunkLength);

  for (let index = first; index <= last; index += 1) {
    if (!chunks.has(index)) {
      createChunk(index);
    }
  }
  for (const index of chunks.keys()) {
    if (index < first || index > last) {
      destroyChunk(index);
    }
  }

  const currentPoint = worldPoint(WORLD.distance);
  const currentHeading = trackHeading(WORLD.distance);
  const cos = Math.cos(currentHeading);
  const sin = Math.sin(currentHeading);
  for (const chunk of chunks.values()) {
    const point = worldPoint(chunk.userData.centerZ);
    const dx = point.x - currentPoint.x;
    const dz = point.z - currentPoint.z;
    chunk.position.set(dx * cos - dz * sin, 0, dx * sin + dz * cos);
    chunk.rotation.y = chunk.userData.heading - currentHeading;
  }
}

function createSky() {
  const skyMaterial = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      warmTop: { value: new THREE.Color(0x6d4e67) },
      warmHorizon: { value: new THREE.Color(0xff9d66) },
      coolTop: { value: new THREE.Color(0x061a32) },
      coolHorizon: { value: new THREE.Color(0x36536f) }
    },
    vertexShader: `
      varying vec3 vDirection;
      void main() {
        vDirection = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec3 vDirection;
      uniform vec3 warmTop;
      uniform vec3 warmHorizon;
      uniform vec3 coolTop;
      uniform vec3 coolHorizon;
      void main() {
        float h = smoothstep(-0.18, 0.68, vDirection.y);
        float side = smoothstep(-0.36, 0.44, vDirection.x);
        vec3 warm = mix(warmHorizon, warmTop, h);
        vec3 cool = mix(coolHorizon, coolTop, h);
        vec3 color = mix(cool, warm, side);
        float horizonGlow = exp(-abs(vDirection.y + 0.02) * 7.0) * side;
        color += vec3(0.42, 0.14, 0.04) * horizonGlow;
        gl_FragColor = vec4(color, 1.0);
      }
    `
  });
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(620, 32, 18),
    skyMaterial
  );
  scene.add(sky);

  const sunMaterial = new THREE.MeshBasicMaterial({
    color: 0xffd18a,
    toneMapped: false,
    fog: false
  });
  const sun = new THREE.Mesh(new THREE.SphereGeometry(8, 24, 12), sunMaterial);
  sun.position.set(116, 36, 318);
  scene.add(sun);

  const moonMaterial = new THREE.MeshBasicMaterial({
    color: 0xcce9ff,
    toneMapped: false,
    fog: false
  });
  const moon = new THREE.Mesh(new THREE.SphereGeometry(4.2, 20, 10), moonMaterial);
  moon.position.set(-102, 74, 304);
  scene.add(moon);

  const starPositions = [];
  for (let index = 0; index < 430; index += 1) {
    const x = -20 - hash(index * 3.7) * 240;
    const y = 38 + hash(index * 5.9 + 9) * 150;
    const z = 120 + hash(index * 7.1 + 17) * 360;
    starPositions.push(x, y, z);
  }
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(starPositions, 3)
  );
  const stars = new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({
      color: 0xd5e9ff,
      size: 0.5,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
      fog: false
    })
  );
  scene.add(stars);
  return { sky, sun, moon, stars };
}

const skyElements = createSky();

const cloudMaterialWarm = new THREE.MeshStandardMaterial({
  color: 0xb67773,
  emissive: 0x442126,
  emissiveIntensity: 0.24,
  roughness: 1,
  flatShading: true
});
const cloudMaterialCool = new THREE.MeshStandardMaterial({
  color: 0x31445d,
  emissive: 0x14223a,
  emissiveIntensity: 0.28,
  roughness: 1,
  flatShading: true
});
const clouds = new THREE.Group();
scene.add(clouds);
for (let cloudIndex = 0; cloudIndex < 13; cloudIndex += 1) {
  const cloud = new THREE.Group();
  const warm = cloudIndex < 6;
  for (let puffIndex = 0; puffIndex < 5; puffIndex += 1) {
    const puff = new THREE.Mesh(
      shared.sphere8,
      warm ? cloudMaterialWarm : cloudMaterialCool
    );
    puff.position.set(
      (puffIndex - 2) * 4.2,
      hash(cloudIndex * 23 + puffIndex) * 2.4,
      hash(cloudIndex * 31 + puffIndex) * 2.8
    );
    puff.scale.set(5.8, 2.3 + hash(puffIndex + cloudIndex) * 2.1, 3.6);
    cloud.add(puff);
  }
  cloud.position.set(
    warm ? 42 + hash(cloudIndex) * 110 : -42 - hash(cloudIndex) * 120,
    38 + hash(cloudIndex * 7) * 38,
    135 + hash(cloudIndex * 13) * 190
  );
  cloud.scale.setScalar(0.7 + hash(cloudIndex * 19) * 1.2);
  clouds.add(cloud);
}

scene.add(new THREE.HemisphereLight(0xc4d8dd, 0x554027, 1.55));
const sunsetLight = new THREE.DirectionalLight(0xffbb83, 2.4);
sunsetLight.position.set(70, 95, -35);
sunsetLight.castShadow = true;
sunsetLight.shadow.mapSize.set(2048, 2048);
sunsetLight.shadow.camera.left = -55;
sunsetLight.shadow.camera.right = 55;
sunsetLight.shadow.camera.top = 70;
sunsetLight.shadow.camera.bottom = -25;
sunsetLight.shadow.camera.near = 1;
sunsetLight.shadow.camera.far = 190;
sunsetLight.shadow.bias = -0.0004;
scene.add(sunsetLight);
const foregroundFill = new THREE.DirectionalLight(0xffcf91, 1.6);
foregroundFill.position.set(42, 32, -90);
scene.add(foregroundFill);
const cityFill = new THREE.DirectionalLight(0x4da8ff, 0.7);
cityFill.position.set(-70, 42, 80);
scene.add(cityFill);

function makeWheel(radius, z) {
  const axle = new THREE.Group();
  for (const x of [-2.12, 2.12]) {
    const wheel = new THREE.Mesh(shared.cylinder12, materials.wheel);
    wheel.position.set(x, 0, z);
    wheel.rotation.z = Math.PI * 0.5;
    wheel.scale.set(radius, 0.34, radius);
    wheel.castShadow = true;
    axle.add(wheel);
  }
  return axle;
}

function createTrain() {
  const train = new THREE.Group();
  train.position.y = 1.62;

  addUnitMesh(
    train,
    shared.cube,
    materials.locomotiveDark,
    new THREE.Vector3(0, 0.45, 1.3),
    new THREE.Vector3(4.4, 0.72, 11.5)
  );

  const boiler = new THREE.Mesh(shared.cylinder12, materials.locomotive);
  boiler.position.set(0, 2.38, 3.2);
  boiler.rotation.x = Math.PI * 0.5;
  boiler.scale.set(1.62, 6.3, 1.62);
  boiler.castShadow = true;
  train.add(boiler);

  addUnitMesh(
    train,
    shared.cube,
    materials.locomotive,
    new THREE.Vector3(0, 2.9, -2.15),
    new THREE.Vector3(4.2, 4.65, 3.6)
  );
  addUnitMesh(
    train,
    shared.cube,
    materials.brass,
    new THREE.Vector3(0, 2.75, -4.02),
    new THREE.Vector3(3.7, 0.09, 0.08)
  );
  addUnitMesh(
    train,
    shared.cube,
    materials.brass,
    new THREE.Vector3(0, 4.65, -4.02),
    new THREE.Vector3(3.7, 0.09, 0.08)
  );
  addUnitMesh(
    train,
    shared.cube,
    materials.locomotiveDark,
    new THREE.Vector3(0, 5.42, -2.15),
    new THREE.Vector3(4.8, 0.42, 4.25)
  );

  for (const x of [-1.43, 1.43]) {
    const cabWindow = new THREE.Mesh(shared.plane, materials.windowWarm);
    cabWindow.position.set(x, 3.35, -4.01);
    cabWindow.rotation.y = Math.PI;
    cabWindow.scale.set(0.82, 1.18, 1);
    train.add(cabWindow);
  }

  const chimney = new THREE.Group();
  addUnitMesh(
    chimney,
    shared.cylinder12,
    materials.locomotiveDark,
    new THREE.Vector3(0, 1.15, 0),
    new THREE.Vector3(0.6, 2.3, 0.6)
  );
  addUnitMesh(
    chimney,
    shared.cylinder12,
    materials.locomotiveDark,
    new THREE.Vector3(0, 2.25, 0),
    new THREE.Vector3(0.98, 0.52, 0.98)
  );
  chimney.position.set(0, 3.3, 5.8);
  train.add(chimney);

  const brassBands = [0.3, 2.1, 3.9];
  for (const z of brassBands) {
    const band = new THREE.Mesh(shared.cylinder12, materials.brass);
    band.position.set(0, 2.38, z);
    band.rotation.x = Math.PI * 0.5;
    band.scale.set(1.68, 0.09, 1.68);
    train.add(band);
  }

  const wheels = [];
  for (const z of [-2.2, 0.8, 4.2]) {
    const axle = makeWheel(z === 0.8 ? 1.18 : 1.02, z);
    axle.position.y = 0.42;
    train.add(axle);
    wheels.push(axle);
  }

  const rearLampHousing = new THREE.Mesh(shared.cylinder12, materials.brass);
  rearLampHousing.position.set(0, 3.9, -4.12);
  rearLampHousing.rotation.x = Math.PI * 0.5;
  rearLampHousing.scale.set(0.56, 0.32, 0.56);
  train.add(rearLampHousing);
  const rearLamp = new THREE.Mesh(shared.sphere8, materials.lamp);
  rearLamp.position.set(0, 3.9, -4.47);
  rearLamp.scale.set(0.4, 0.4, 0.2);
  train.add(rearLamp);
  const rearGlow = new THREE.PointLight(0xff9c3c, 3.8, 19, 1.8);
  rearGlow.position.copy(rearLamp.position);
  train.add(rearGlow);

  const headLamp = new THREE.Mesh(shared.sphere8, materials.lamp);
  headLamp.position.set(0, 2.6, 9.65);
  headLamp.scale.set(0.44, 0.44, 0.22);
  train.add(headLamp);
  const headTarget = new THREE.Object3D();
  headTarget.position.set(0, 0.2, 88);
  train.add(headTarget);
  const headLight = new THREE.SpotLight(0xffd69a, 14, 135, Math.PI / 8.5, 0.74, 1.35);
  headLight.position.set(0, 2.62, 9.5);
  headLight.target = headTarget;
  headLight.castShadow = true;
  headLight.shadow.mapSize.set(1024, 1024);
  train.add(headLight);

  const driver = new THREE.Group();
  addUnitMesh(
    driver,
    shared.cube,
    materials.uniform,
    new THREE.Vector3(0, 0.75, 0),
    new THREE.Vector3(0.72, 1.35, 0.52)
  );
  const head = new THREE.Mesh(shared.sphere8, materials.skin);
  head.position.y = 1.72;
  head.scale.setScalar(0.38);
  driver.add(head);
  const capCrown = new THREE.Mesh(shared.cylinder12, materials.cap);
  capCrown.position.y = 2.08;
  capCrown.scale.set(0.43, 0.22, 0.43);
  driver.add(capCrown);
  addUnitMesh(
    driver,
    shared.cube,
    materials.cap,
    new THREE.Vector3(0, 2.03, -0.2),
    new THREE.Vector3(0.62, 0.08, 0.34)
  );
  driver.position.set(0, 2.35, -2.85);
  driver.rotation.y = Math.PI;
  train.add(driver);

  return { train, wheels, chimney, driver };
}

const trainParts = createTrain();
scene.add(trainParts.train);

const smokeMaterial = new THREE.MeshStandardMaterial({
  color: 0xc7c4bd,
  emissive: 0x39363b,
  emissiveIntensity: 0.16,
  roughness: 1,
  flatShading: true,
  transparent: true,
  opacity: 0.6,
  depthWrite: false
});
const smokePuffs = [];
for (let index = 0; index < 18; index += 1) {
  const puff = new THREE.Mesh(shared.sphere8, smokeMaterial.clone());
  puff.userData.life = index / 18;
  puff.userData.seed = hash(index * 73);
  scene.add(puff);
  smokePuffs.push(puff);
}

function updateSmoke(delta) {
  for (const puff of smokePuffs) {
    puff.userData.life += delta * 0.24;
    if (puff.userData.life >= 1) {
      puff.userData.life -= 1;
      puff.userData.seed = hash(WORLD.distance * 0.17 + puff.userData.life);
    }
    const life = puff.userData.life;
    const drift = life * life;
    puff.position.set(
      Math.sin(life * 8 + puff.userData.seed * 9) * drift * 3.2,
      7 + life * 15,
      5.8 - life * 4.5
    );
    const scale = 0.35 + life * 3.4;
    puff.scale.set(scale * 1.15, scale, scale * 1.1);
    puff.material.opacity = (1 - life) * 0.55;
    puff.rotation.y += delta * 0.14;
  }
}

const rainCount = 540;
const rainPositions = new Float32Array(rainCount * 2 * 3);
const rainState = [];
for (let index = 0; index < rainCount; index += 1) {
  rainState.push({
    x: -4 - hash(index * 3.1) * 78,
    y: hash(index * 7.7 + 4) * 58,
    z: -8 + hash(index * 11.2 + 19) * 205,
    speed: 27 + hash(index * 17.3) * 24
  });
}
const rainGeometry = new THREE.BufferGeometry();
rainGeometry.setAttribute(
  "position",
  new THREE.BufferAttribute(rainPositions, 3)
);
const rain = new THREE.LineSegments(
  rainGeometry,
  new THREE.LineBasicMaterial({
    color: 0x8bc8e8,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  })
);
scene.add(rain);

function updateRain(delta) {
  for (let index = 0; index < rainCount; index += 1) {
    const drop = rainState[index];
    drop.y -= drop.speed * delta;
    drop.z -= drop.speed * delta * 0.16;
    if (drop.y < -4) {
      drop.y = 44 + hash(index + WORLD.distance) * 18;
      drop.z = 18 + hash(index * 13 + WORLD.distance) * 180;
      drop.x = -4 - hash(index * 21 + WORLD.distance) * 78;
    }
    const offset = index * 6;
    rainPositions[offset] = drop.x;
    rainPositions[offset + 1] = drop.y;
    rainPositions[offset + 2] = drop.z;
    rainPositions[offset + 3] = drop.x + 0.24;
    rainPositions[offset + 4] = drop.y + 1.7;
    rainPositions[offset + 5] = drop.z + 0.38;
  }
  rainGeometry.attributes.position.needsUpdate = true;
}

let audioContext = null;
let audioEnabled = false;
let nextClackAt = 0;
let clackStep = 0;
let clackBuffers = [];
let masterGain = null;

function makeClackBuffer(context, low) {
  const duration = low ? 0.095 : 0.072;
  const length = Math.floor(context.sampleRate * duration);
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const data = buffer.getChannelData(0);
  let filtered = 0;
  let previous = 0;
  const base = low ? 540 : 830;

  for (let index = 0; index < length; index += 1) {
    const time = index / context.sampleRate;
    const noise = Math.random() * 2 - 1;
    filtered = filtered * 0.66 + noise * 0.34;
    const grain = filtered - previous * 0.38;
    previous = filtered;
    const woodenBody =
      Math.sin(time * Math.PI * 2 * base) * 0.18 +
      Math.sin(time * Math.PI * 2 * base * 0.53) * 0.1;
    const attack = Math.min(1, time * 3200);
    const decay = Math.exp(-time * (low ? 48 : 64));
    const firstImpact = (grain * 0.74 + woodenBody) * attack * decay;
    const secondTime = time - 0.012;
    const secondImpact =
      secondTime > 0
        ? (grain * 0.32 + Math.sin(secondTime * Math.PI * 2 * base * 0.72) * 0.08) *
          Math.exp(-secondTime * 82)
        : 0;
    data[index] = (firstImpact + secondImpact) * 0.72;
  }
  return buffer;
}

function setupAudio() {
  if (audioContext) {
    return;
  }
  audioContext = new AudioContext();
  masterGain = audioContext.createGain();
  masterGain.gain.value = 0.34;
  masterGain.connect(audioContext.destination);
  clackBuffers = [
    makeClackBuffer(audioContext, false),
    makeClackBuffer(audioContext, true)
  ];
}

function scheduleClack(time, low) {
  const source = audioContext.createBufferSource();
  const gain = audioContext.createGain();
  const pan = audioContext.createStereoPanner();
  source.buffer = clackBuffers[low ? 1 : 0];
  source.playbackRate.value = 0.94 + Math.random() * 0.12;
  gain.gain.value = low ? 0.72 : 0.58;
  pan.pan.value = (Math.random() - 0.5) * 0.24;
  source.connect(gain).connect(pan).connect(masterGain);
  source.start(time);
}

function updateAudio() {
  if (!audioEnabled || !audioContext) {
    return;
  }
  const interval = 0.31;
  if (nextClackAt < audioContext.currentTime) {
    nextClackAt = audioContext.currentTime + 0.04;
  }
  while (nextClackAt < audioContext.currentTime + 0.16) {
    const pairOffset = clackStep % 2 === 0 ? 0 : 0.12;
    scheduleClack(nextClackAt + pairOffset, clackStep % 4 >= 2);
    nextClackAt += interval;
    clackStep += 1;
  }
}

audioToggle.addEventListener("click", async () => {
  setupAudio();
  audioEnabled = !audioEnabled;
  if (audioEnabled) {
    await audioContext.resume();
    nextClackAt = audioContext.currentTime + 0.04;
  } else {
    await audioContext.suspend();
  }
  audioToggle.setAttribute("aria-pressed", String(audioEnabled));
  audioStatus.textContent = audioEnabled ? "Sound On" : "Sound Off";
});

function resize() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const pixelRatio = Math.min(window.devicePixelRatio, 1.75);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(width, height, false);
  composer.setPixelRatio(pixelRatio);
  composer.setSize(width, height);
}

window.addEventListener("resize", resize);
resize();
biomeName.textContent = "Twilight Divide";

const clock = new THREE.Clock();
let elapsed = 0;

function animate() {
  requestAnimationFrame(animate);
  const delta = Math.min(clock.getDelta(), 0.05);
  elapsed += delta;
  WORLD.distance += WORLD.speed * delta;

  updateChunks();
  updateSmoke(delta);
  updateRain(delta);
  updateAudio();

  trainParts.train.position.y = 1.62 + Math.sin(elapsed * 7.5) * 0.035;
  trainParts.train.rotation.z = Math.sin(elapsed * 2.1) * 0.004;
  trainParts.driver.rotation.z = Math.sin(elapsed * 2.3) * 0.018;
  for (const wheelGroup of trainParts.wheels) {
    for (const wheel of wheelGroup.children) {
      wheel.rotation.x -= delta * WORLD.speed * 0.92;
    }
  }

  clouds.position.x = Math.sin(elapsed * 0.018) * 7;
  skyElements.sky.position.copy(camera.position);
  distanceReadout.textContent = `${Math.floor(WORLD.distance).toLocaleString()} m`;
  composer.render();
}

updateChunks();
animate();
