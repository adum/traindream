import * as THREE from "three";
import { EffectComposer } from "/vendor/three-0.165.0/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "/vendor/three-0.165.0/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "/vendor/three-0.165.0/examples/jsm/postprocessing/UnrealBloomPass.js";

const CINEMATIC_MODE =
  document.body.classList.contains("cinematic") ||
  window.location.pathname.startsWith("/cinematic");
const canvas = document.querySelector("#world");
const biomeName = document.querySelector("#biomeName");
const distanceReadout = document.querySelector("#distanceReadout");
const audioToggle = document.querySelector("#audioToggle");
const audioStatus = document.querySelector("#audioStatus");
const pauseToggle = document.querySelector("#pauseToggle");
const performanceReadout = document.querySelector("#performanceReadout");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let paused = reducedMotion;
let speedMultiplier = 1;
let simulationTime = 0;
let sceneReady = false;
let contextLost = false;
let renderRequested = true;
let adaptiveScale = 1;
let qualityLevel = 2;
let lastFrameTime = 0;
let hudTimer = 0;
let frameCount = 0;
let frameWindowStart = 0;
let slowWindows = 0;
let fastWindows = 0;
let toastTimer;
const frameSamples = [];
const windTime = { value: 0 };
const neonMaterials = new Map();

function showSceneError(message) {
  const error = document.querySelector("#sceneError");
  if (error) {
    error.hidden = false;
    document.querySelector("#errorMessage").textContent = message;
  }
}

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
} catch (error) {
  showSceneError("This journey needs WebGL. Enable hardware acceleration in your browser, then try again.");
  throw error;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.info.autoReset = false;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = CINEMATIC_MODE ? 1.1 : 1.02;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9fc2d1);
scene.fog = new THREE.FogExp2(0x9db6b6, CINEMATIC_MODE ? 0.0088 : 0.0115);

const camera = new THREE.PerspectiveCamera(CINEMATIC_MODE ? 50 : 57, 1, 0.1, 420);
camera.position.set(0, 8.6, -14.5);

const ambient = new THREE.HemisphereLight(0xbdd7ff, 0x4c3729, 2.35);
scene.add(ambient);

const sun = new THREE.DirectionalLight(0xfff1c9, 4.4);
sun.position.set(-7, 15, -8);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.normalBias = 0.035;
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 44;
sun.shadow.camera.left = -18;
sun.shadow.camera.right = 18;
sun.shadow.camera.top = 22;
sun.shadow.camera.bottom = -14;
scene.add(sun);

const composer = new EffectComposer(renderer);
composer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
composer.addPass(new RenderPass(scene, camera));
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  CINEMATIC_MODE ? 0.36 : 0.18,
  CINEMATIC_MODE ? 0.58 : 0.42,
  CINEMATIC_MODE ? 0.58 : 0.72
);
bloomPass.enabled = CINEMATIC_MODE;
composer.addPass(bloomPass);

const BIOME_LENGTH = 430;
const TRANSITION_LENGTH = 115;
const CHUNK_LENGTH = 54;
const CHUNK_WIDTH = CINEMATIC_MODE ? 86 : 70;
const TRACK_FRONT = CINEMATIC_MODE ? 285 : 230;
const TRACK_BACK = CINEMATIC_MODE ? 82 : 70;
const TRACK_SEGMENT_SPACING = 1.25;
const TRAIN_SPEED = 18.5;
const BRANCH_PERIOD = 245;
const BRIDGE_PERIOD = 760;
const SIGNAL_PERIOD = 185;
const STATION_PERIOD = 620;
const STORY_PERIOD = 520;
const TELEGRAPH_SPACING = 28;
const DAY_NIGHT_DISTANCE = 2200;
const AUDIO_EVENT_WINDOW = 120;
const AUDIO_CLACK_SPACING = 6.2;

const biomes = [
  {
    id: "forest",
    name: "Forest Verge",
    sky: 0x9fc2d1,
    fog: 0x9db6b6,
    hemi: 0xc8e6ff,
    ground: 0x2f6d45,
    ground2: 0x5e8b56,
    accent: 0x1e4f3d,
    dark: 0x16362f,
    trackBed: 0x5a5951
  },
  {
    id: "canyon",
    name: "Red Canyon",
    sky: 0xe5a56e,
    fog: 0xd1785b,
    hemi: 0xffd0a1,
    ground: 0xa75534,
    ground2: 0xcb8b54,
    accent: 0x3f754d,
    dark: 0x6b3529,
    trackBed: 0x6b5a50
  },
  {
    id: "snow",
    name: "Glass Snowfields",
    sky: 0xb4d9e9,
    fog: 0xcfe7ec,
    hemi: 0xe8f8ff,
    ground: 0xd9e8e7,
    ground2: 0xaec5cf,
    accent: 0x315668,
    dark: 0x2e4652,
    trackBed: 0x6d7780
  },
  {
    id: "mountain",
    name: "Granite Pass",
    sky: 0xa8c0c5,
    fog: 0x9aa7a2,
    hemi: 0xd7e4e5,
    ground: 0x5f6963,
    ground2: 0x8b9388,
    accent: 0x2f4d43,
    dark: 0x343b3a,
    trackBed: 0x555b5a
  },
  {
    id: "neonCity",
    name: "Neon Megacity",
    sky: 0x182438,
    fog: 0x25364a,
    hemi: 0x7ec8ff,
    ground: 0x151d25,
    ground2: 0x263341,
    accent: 0xff3ecf,
    dark: 0x080b13,
    trackBed: 0x242833
  },
  {
    id: "wetland",
    name: "Reed Delta",
    sky: 0x9cb7a3,
    fog: 0x91a884,
    hemi: 0xd9edca,
    ground: 0x45684b,
    ground2: 0x8ca66c,
    accent: 0x263f31,
    dark: 0x253a35,
    trackBed: 0x58645d
  },
  {
    id: "prairie",
    name: "Amber Prairie",
    sky: 0xd8b573,
    fog: 0xc7995d,
    hemi: 0xffe1a4,
    ground: 0x88743c,
    ground2: 0xc1a256,
    accent: 0x47694f,
    dark: 0x51452d,
    trackBed: 0x655f52
  }
];
const biomeById = new Map(biomes.map((biome) => [biome.id, biome]));

const materials = {
  rail: new THREE.MeshStandardMaterial({ color: 0xb8c4c0, roughness: 0.42, metalness: 0.7 }),
  sleeper: new THREE.MeshStandardMaterial({ color: 0x3c2d23, roughness: 0.78 }),
  ballast: new THREE.MeshStandardMaterial({ color: 0x5d615f, roughness: 0.95 }),
  trainRed: new THREE.MeshStandardMaterial({ color: 0xa8222d, roughness: 0.36, metalness: 0.22 }),
  trainCream: new THREE.MeshStandardMaterial({ color: 0xf3d7a4, roughness: 0.48 }),
  trainDark: new THREE.MeshStandardMaterial({ color: 0x1e2429, roughness: 0.44, metalness: 0.18 }),
  trainMetal: new THREE.MeshStandardMaterial({ color: 0x8c9aa0, roughness: 0.28, metalness: 0.74 }),
  trainBrass: new THREE.MeshStandardMaterial({ color: 0xc49b4a, roughness: 0.28, metalness: 0.58 }),
  headlampGlass: new THREE.MeshStandardMaterial({
    color: 0xffe4a6,
    roughness: 0.18,
    emissive: 0xffbc47,
    emissiveIntensity: 1.25
  }),
  rearLantern: new THREE.MeshStandardMaterial({
    color: 0xff755a,
    roughness: 0.18,
    emissive: 0xff321d,
    emissiveIntensity: 1.2
  }),
  headlampSoftBeam: new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(0xffdfa0) },
      uOpacity: { value: 0 }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float center = 1.0 - smoothstep(0.0, 0.5, abs(vUv.x - 0.5));
        float nearFade = smoothstep(0.0, 0.16, vUv.y);
        float farFade = 1.0 - smoothstep(0.58, 1.0, vUv.y);
        float alpha = uOpacity * pow(center, 1.8) * nearFade * farFade;
        if (alpha < 0.003) discard;
        gl_FragColor = vec4(uColor * (0.75 + center * 0.45), alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false
  }),
  headlampGlow: new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(0xffe3a8) },
      uOpacity: { value: 0 }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        vec2 centered = vUv - vec2(0.5);
        float dist = length(centered);
        float radial = 1.0 - smoothstep(0.02, 0.5, dist);
        float core = 1.0 - smoothstep(0.0, 0.1, dist);
        float horizontal = (1.0 - smoothstep(0.0, 0.025, abs(centered.y))) *
          (1.0 - smoothstep(0.08, 0.5, abs(centered.x)));
        float alpha = uOpacity * (radial * 0.18 + core * 0.08 + horizontal * 0.07);
        if (alpha < 0.003) discard;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false
  }),
  headlampPool: new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(0xffd99a) },
      uOpacity: { value: 0 }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        vec2 p = vec2((vUv.x - 0.5) * 1.15, (vUv.y - 0.36) * 1.55);
        float glow = 1.0 - smoothstep(0.08, 0.78, dot(p, p));
        float farFade = 1.0 - smoothstep(0.72, 1.0, vUv.y);
        float alpha = uOpacity * glow * farFade;
        if (alpha < 0.003) discard;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false
  }),
  driverSkin: new THREE.MeshStandardMaterial({ color: 0xd8a06a, roughness: 0.66 }),
  driverJacket: new THREE.MeshStandardMaterial({ color: 0x244f7a, roughness: 0.58 }),
  driverPants: new THREE.MeshStandardMaterial({ color: 0x20272f, roughness: 0.62 }),
  driverHat: new THREE.MeshStandardMaterial({ color: 0x12283d, roughness: 0.55 }),
  passengerCoat: new THREE.MeshStandardMaterial({ color: 0x6b4268, roughness: 0.68 }),
  passengerCoatAlt: new THREE.MeshStandardMaterial({ color: 0x5a6842, roughness: 0.7 }),
  workerVest: new THREE.MeshStandardMaterial({ color: 0xe0b23f, roughness: 0.68 }),
  mailBag: new THREE.MeshStandardMaterial({ color: 0xb99663, roughness: 0.78 }),
  roadDust: new THREE.MeshStandardMaterial({ color: 0x8f7656, roughness: 0.94 }),
  cityAsphalt: new THREE.MeshStandardMaterial({ color: 0x151b22, roughness: 0.82, metalness: 0.08 }),
  cityCurb: new THREE.MeshStandardMaterial({ color: 0x59606d, roughness: 0.42, metalness: 0.18 }),
  cityPuddle: new THREE.MeshStandardMaterial({
    color: 0x162b3a,
    roughness: 0.08,
    metalness: 0.18,
    transparent: true,
    opacity: 0.58,
    depthWrite: false,
    side: THREE.DoubleSide
  }),
  window: new THREE.MeshStandardMaterial({
    color: 0x7ed4ff,
    roughness: 0.12,
    metalness: 0.05,
    emissive: 0x163b4d,
    emissiveIntensity: 0.55
  }),
  smoke: new THREE.MeshBasicMaterial({ color: 0xe6e1d4, transparent: true, opacity: 0.18, depthWrite: false }),
  tunnelDark: new THREE.MeshBasicMaterial({ color: 0x050606 }),
  tunnelLamp: new THREE.MeshStandardMaterial({
    color: 0xffd782,
    roughness: 0.34,
    emissive: 0xffa328,
    emissiveIntensity: 1.45
  }),
  bridgeSteel: new THREE.MeshStandardMaterial({ color: 0x515b60, roughness: 0.6, metalness: 0.25 }),
  bridgeWood: new THREE.MeshStandardMaterial({ color: 0x46382f, roughness: 0.82 }),
  ravineWater: new THREE.MeshStandardMaterial({
    color: 0x395f6c,
    roughness: 0.2,
    metalness: 0.02,
    transparent: true,
    opacity: 0.72
  }),
  silhouetteFar: new THREE.MeshBasicMaterial({ color: 0x6c8587 }),
  silhouetteNear: new THREE.MeshBasicMaterial({ color: 0x395e54 }),
  cloud: new THREE.MeshBasicMaterial({ color: 0xf2f4ee, transparent: true, opacity: 0.36, depthWrite: false }),
  signalPost: new THREE.MeshStandardMaterial({ color: 0x2f3436, roughness: 0.64, metalness: 0.24 }),
  signalGreen: new THREE.MeshStandardMaterial({
    color: 0x4aff93,
    roughness: 0.22,
    emissive: 0x23d46a,
    emissiveIntensity: 1.1
  }),
  signalAmber: new THREE.MeshStandardMaterial({
    color: 0xffcf61,
    roughness: 0.24,
    emissive: 0xffa928,
    emissiveIntensity: 1.05
  }),
  signalRed: new THREE.MeshStandardMaterial({
    color: 0xff5d51,
    roughness: 0.24,
    emissive: 0xf02a26,
    emissiveIntensity: 1.08
  }),
  platform: new THREE.MeshStandardMaterial({ color: 0x6e6556, roughness: 0.84 }),
  platformEdge: new THREE.MeshStandardMaterial({ color: 0xd8c37f, roughness: 0.56 }),
  stationRoof: new THREE.MeshStandardMaterial({ color: 0x344a53, roughness: 0.68, metalness: 0.08 }),
  lampWarm: new THREE.MeshStandardMaterial({
    color: 0xffda86,
    roughness: 0.18,
    emissive: 0xffa92f,
    emissiveIntensity: 0.95
  }),
  signFace: new THREE.MeshStandardMaterial({ color: 0xf4e7bf, roughness: 0.62 }),
  weatherRain: new THREE.MeshBasicMaterial({
    color: 0xbfd9e7,
    transparent: true,
    opacity: 0,
    depthWrite: false
  }),
  weatherSnow: new THREE.PointsMaterial({
    color: 0xf5fbff,
    size: 0.22,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    sizeAttenuation: true
  }),
  weatherDust: new THREE.PointsMaterial({
    color: 0xd1ad72,
    size: 0.32,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    sizeAttenuation: true
  }),
  stars: new THREE.PointsMaterial({
    color: 0xf8fbff,
    size: 0.42,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    sizeAttenuation: true
  }),
  water: new THREE.MeshStandardMaterial({
    color: 0x5f95a0,
    roughness: 0.18,
    metalness: 0.05,
    transparent: true,
    opacity: 0.68
  })
};

const shared = {
  trunk: new THREE.CylinderGeometry(0.08, 0.12, 1.15, 6),
  pineA: new THREE.ConeGeometry(0.62, 1.55, 7),
  pineB: new THREE.ConeGeometry(0.46, 1.25, 7),
  rock: new THREE.DodecahedronGeometry(0.52, 0),
  cactusStem: new THREE.CylinderGeometry(0.16, 0.18, 1.55, 7),
  cactusArm: new THREE.CylinderGeometry(0.08, 0.1, 0.72, 7),
  reed: new THREE.CylinderGeometry(0.025, 0.035, 1.35, 5),
  crystal: new THREE.ConeGeometry(0.12, 0.9, 5),
  grass: new THREE.ConeGeometry(0.08, 0.6, 5),
  box: new THREE.BoxGeometry(1, 1, 1),
  headlampCase: new THREE.CylinderGeometry(0.25, 0.25, 0.18, 24),
  headlampGlass: new THREE.CylinderGeometry(0.2, 0.2, 0.06, 24),
  headlampGlow: new THREE.PlaneGeometry(1, 1),
  headlampPool: new THREE.PlaneGeometry(1, 1),
  driverHead: new THREE.SphereGeometry(0.18, 14, 10),
  driverHat: new THREE.CylinderGeometry(0.16, 0.18, 0.11, 14),
  driverHand: new THREE.SphereGeometry(0.055, 10, 8),
  bell: new THREE.CylinderGeometry(0.18, 0.26, 0.22, 18),
  whistlePipe: new THREE.CylinderGeometry(0.045, 0.045, 0.38, 10),
  lanternLens: new THREE.SphereGeometry(0.105, 12, 8),
  mailBag: new THREE.DodecahedronGeometry(0.24, 0),
  steeringWheel: new THREE.TorusGeometry(0.16, 0.018, 8, 20),
  branchTie: new THREE.BoxGeometry(2.35, 0.13, 0.22),
  branchRail: new THREE.BoxGeometry(0.13, 0.16, 1.34),
  branchBallast: new THREE.BoxGeometry(3.1, 0.12, 1.24),
  bridgeBeam: new THREE.BoxGeometry(0.2, 0.22, 1.55),
  bridgeTie: new THREE.BoxGeometry(3.7, 0.13, 0.28),
  bridgePier: new THREE.BoxGeometry(0.42, 1, 0.42),
  bridgeCross: new THREE.BoxGeometry(0.13, 0.13, 2.2),
  cityAntenna: new THREE.CylinderGeometry(0.035, 0.045, 1.25, 8),
  cityDish: new THREE.CylinderGeometry(0.25, 0.25, 0.035, 18),
  puddle: new THREE.CircleGeometry(1, 24),
  silhouettePeak: new THREE.ConeGeometry(1, 1, 4),
  cloudPuff: new THREE.SphereGeometry(1, 12, 8),
  signalLens: new THREE.SphereGeometry(0.13, 14, 10),
  rainStreak: new THREE.BoxGeometry(0.025, 0.72, 0.025),
  wheel: new THREE.CylinderGeometry(0.34, 0.34, 0.18, 24),
  smoke: new THREE.SphereGeometry(0.65, 16, 12)
};

const propMaterials = {
  trunk: new THREE.MeshStandardMaterial({ color: 0x5c3825, roughness: 0.86 }),
  forestLeaf: new THREE.MeshStandardMaterial({ color: 0x1f563f, roughness: 0.72 }),
  snowLeaf: new THREE.MeshStandardMaterial({ color: 0xc7dfe0, roughness: 0.62 }),
  cactus: new THREE.MeshStandardMaterial({ color: 0x2d7c58, roughness: 0.82 }),
  reed: new THREE.MeshStandardMaterial({ color: 0x8b814d, roughness: 0.76 }),
  prairieGrass: new THREE.MeshStandardMaterial({ color: 0xc6b45f, roughness: 0.82 }),
  mountainPine: new THREE.MeshStandardMaterial({ color: 0x2f5a49, roughness: 0.78 }),
  mountainRock: new THREE.MeshStandardMaterial({ color: 0x646b67, roughness: 0.96 }),
  mountainSnow: new THREE.MeshStandardMaterial({ color: 0xd9e4e0, roughness: 0.68 }),
  rockWarm: new THREE.MeshStandardMaterial({ color: 0x8e4d3c, roughness: 0.95 }),
  rockCool: new THREE.MeshStandardMaterial({ color: 0x9ca7a7, roughness: 0.92 }),
  ice: new THREE.MeshStandardMaterial({
    color: 0xd8fbff,
    roughness: 0.14,
    metalness: 0,
    transparent: true,
    opacity: 0.76
  }),
  cityTower: new THREE.MeshStandardMaterial({ color: 0x1c2632, roughness: 0.44, metalness: 0.22 }),
  cityTowerDark: new THREE.MeshStandardMaterial({ color: 0x0b1018, roughness: 0.5, metalness: 0.28 }),
  cityGlass: new THREE.MeshStandardMaterial({ color: 0x1b4458, roughness: 0.18, metalness: 0.35 }),
  cityVehicle: new THREE.MeshStandardMaterial({ color: 0x3b4a5c, roughness: 0.32, metalness: 0.42 }),
  cityWindowCyan: new THREE.MeshStandardMaterial({
    color: 0x83f7ff,
    roughness: 0.18,
    emissive: 0x04d8ff,
    emissiveIntensity: 1.8
  }),
  cityWindowPink: new THREE.MeshStandardMaterial({
    color: 0xff6bd8,
    roughness: 0.18,
    emissive: 0xff2fc8,
    emissiveIntensity: 1.65
  }),
  cityWindowAmber: new THREE.MeshStandardMaterial({
    color: 0xffcf6f,
    roughness: 0.22,
    emissive: 0xff9b22,
    emissiveIntensity: 1.4
  }),
  neonCyan: new THREE.MeshBasicMaterial({ color: 0x35f7ff, toneMapped: false }),
  neonPink: new THREE.MeshBasicMaterial({ color: 0xff39cb, toneMapped: false }),
  neonAmber: new THREE.MeshBasicMaterial({ color: 0xffc84a, toneMapped: false }),
  neonGreen: new THREE.MeshBasicMaterial({ color: 0x48ff8f, toneMapped: false }),
  citySkybridge: new THREE.MeshStandardMaterial({ color: 0x202a36, roughness: 0.34, metalness: 0.38 })
};

function buildJourneySky() {
  const material = new THREE.ShaderMaterial({
    uniforms: {
      uHorizon: { value: new THREE.Color(0xa7c7d0) },
      uZenith: { value: new THREE.Color(0x467da1) },
      uNight: { value: 0 }, uTime: { value: 0 }
    },
    vertexShader: `varying vec3 vDirection;
      void main() { vDirection = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `
      uniform vec3 uHorizon, uZenith; uniform float uNight, uTime;
      varying vec3 vDirection;
      void main() {
        vec3 d = normalize(vDirection);
        vec3 color = mix(uHorizon, uZenith, smoothstep(-0.03, 0.72, d.y));
        vec3 sun = normalize(vec3(-0.6, 0.31, 0.85));
        float sunDot = max(0.0, dot(d, sun));
        color += vec3(1.0, 0.72, 0.35) * pow(sunDot, 18.0) * 0.16 * (1.0 - uNight);
        color += vec3(1.0, 0.86, 0.58) * smoothstep(0.9984, 0.9990, sunDot) * (1.0 - uNight);
        float moonDot = max(0.0, dot(d, normalize(vec3(0.52, 0.48, 0.84))));
        color += vec3(0.62, 0.8, 1.0) * (pow(moonDot, 100.0) * 0.1 + smoothstep(0.9986, 0.9991, moonDot)) * uNight;
        gl_FragColor = vec4(color, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    side: THREE.BackSide, depthWrite: false, fog: false
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(350, 24, 12), material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -1000;
  scene.add(mesh);
  return mesh;
}

function buildBirds() {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0.25, 1.1, 0, -0.22, 0.25, 0, -0.13], 3));
  const mesh = new THREE.InstancedMesh(geometry, new THREE.MeshBasicMaterial({ color: 0x1f3542, side: THREE.DoubleSide }), 28);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.frustumCulled = false;
  return mesh;
}

function buildFireflies() {
  const positions = new Float32Array(90 * 3);
  for (let i = 0; i < 90; i++) {
    positions[i * 3] = (seeded(i, 103) > 0.5 ? 1 : -1) * (4 + seeded(i, 105) * 22);
    positions[i * 3 + 1] = 0.8 + seeded(i, 104) * 5;
    positions[i * 3 + 2] = seeded(i, 106) * 120;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const material = new THREE.ShaderMaterial({
    uniforms: { uTime: windTime, uTravel: { value: 0 }, uOpacity: { value: 0 }, uRatio: { value: 1 } },
    vertexShader: `uniform float uTime, uTravel, uRatio; varying float vPulse;
      void main() {
        vec3 p = position;
        p.z = mod(p.z - uTravel, 120.0) - 15.0;
        p.x += sin(uTime + p.y * 4.0) * 0.8;
        p.y += sin(uTime * 0.6 + p.x) * 0.4;
        vPulse = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(uTime * 2.0 + position.z), 3.0);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(80.0 / -mv.z, 1.5, 5.0) * uRatio;
      }`,
    fragmentShader: `uniform float uOpacity; varying float vPulse;
      void main() { float r = length(gl_PointCoord - 0.5) * 2.0;
        gl_FragColor = vec4(0.85, 1.0, 0.46, (1.0 - smoothstep(0.0, 1.0, r)) * uOpacity * vPulse); }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
  });
  const mesh = new THREE.Points(geometry, material);
  mesh.frustumCulled = false;
  return mesh;
}

function updateWildlife(elapsed, currentBiome) {
  const nature = currentBiome.id === "forest" || currentBiome.id === "wetland" || currentBiome.id === "prairie";
  birds.visible = nature && lightingState.night < 0.7;
  if (birds.visible) {
    for (let i = 0; i < 14; i++) {
      const phase = elapsed * 0.085 + i * 0.16;
      const x = Math.sin(phase) * 20 + Math.sin(i * 2.7) * 10;
      const y = 14 + Math.sin(i * 3.1) * 3 + Math.sin(elapsed * 0.4 + i) * 0.8;
      const z = 64 + Math.cos(phase) * 26 + i * 1.4;
      for (let wing = 0; wing < 2; wing++) {
        const flap = Math.sin(elapsed * 5.2 + i * 0.7) * 0.6;
        tmpEuler.set(0, phase + Math.PI / 2, wing === 0 ? flap : Math.PI - flap);
        tmpQuaternion.setFromEuler(tmpEuler);
        tmpMatrix.compose(tmpPosition.set(x, y, z), tmpQuaternion, tmpScale);
        birds.setMatrixAt(i * 2 + wing, tmpMatrix);
      }
    }
    birds.instanceMatrix.needsUpdate = true;
  }
  fireflies.visible = nature && lightingState.night > 0.15;
  fireflies.material.uniforms.uOpacity.value = lightingState.night * 0.8;
  fireflies.material.uniforms.uTravel.value = distance % 120;
}

function buildCinematicSky() {
  const material = new THREE.ShaderMaterial({
    vertexShader: `
      varying vec3 vDirection;
      void main() {
        vDirection = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec3 vDirection;
      void main() {
        vec3 direction = normalize(vDirection);
        float height = smoothstep(-0.16, 0.78, direction.y);
        float citySide = 1.0 - smoothstep(-0.22, 0.52, direction.x);
        float horizon = pow(1.0 - abs(direction.y), 3.2);

        vec3 warmHorizon = vec3(0.56, 0.24, 0.14);
        vec3 warmZenith = vec3(0.13, 0.09, 0.2);
        vec3 coolHorizon = vec3(0.1, 0.2, 0.34);
        vec3 coolZenith = vec3(0.018, 0.045, 0.105);
        vec3 warmSky = mix(warmHorizon, warmZenith, height);
        vec3 coolSky = mix(coolHorizon, coolZenith, height);
        vec3 color = mix(warmSky, coolSky, citySide);

        vec3 sunDirection = normalize(vec3(0.58, 0.02, 0.82));
        float sunDisc = pow(max(dot(direction, sunDirection), 0.0), 1700.0);
        float sunGlow = pow(max(dot(direction, sunDirection), 0.0), 58.0);
        color += vec3(0.85, 0.32, 0.1) * sunGlow * 0.12;
        color += vec3(1.0, 0.7, 0.34) * sunDisc * 0.92;

        vec3 moonDirection = normalize(vec3(-0.52, 0.3, 0.8));
        float moonDisc = pow(max(dot(direction, moonDirection), 0.0), 920.0);
        float moonGlow = pow(max(dot(direction, moonDirection), 0.0), 120.0);
        color += vec3(0.64, 0.78, 1.0) * moonGlow * 0.18;
        color += vec3(0.88, 0.94, 1.0) * moonDisc * 1.25;

        float cloudGrain =
          sin(direction.x * 36.0 + direction.y * 17.0) *
          sin(direction.z * 29.0 - direction.y * 21.0);
        color += vec3(0.12, 0.1, 0.14) * cloudGrain * horizon * 0.08;
        gl_FragColor = vec4(color, 1.0);
      }
    `,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(355, 40, 22), material);
  sky.frustumCulled = false;
  sky.renderOrder = -1000;
  scene.add(sky);

  const warmFill = new THREE.DirectionalLight(0xff9a62, 1.05);
  warmFill.position.set(-10, 7, 5);
  const coolFill = new THREE.DirectionalLight(0x67a8ff, 0.48);
  coolFill.position.set(10, 9, 7);
  scene.add(warmFill, coolFill);
}

function applyCinematicArtDirection() {
  materials.trainRed.color.setHex(0x263b32);
  materials.trainRed.roughness = 0.48;
  materials.trainCream.color.setHex(0xd8ad62);
  materials.trainDark.color.setHex(0x111817);
  materials.trainMetal.color.setHex(0x77827e);
  materials.trainBrass.color.setHex(0xe1ae54);
  materials.trainBrass.roughness = 0.22;
  materials.rail.color.setHex(0xd0d4ca);
  materials.sleeper.color.setHex(0x35241c);
  materials.ballast.color.setHex(0x4e5350);
  materials.smoke.color.setHex(0xe9dcc5);

  propMaterials.forestLeaf.color.setHex(0x17432e);
  propMaterials.mountainPine.color.setHex(0x204c39);
  propMaterials.mountainRock.color.setHex(0x59605d);
  propMaterials.mountainSnow.color.setHex(0xe5e2d5);
  propMaterials.cityTower.color.setHex(0x172633);
  propMaterials.cityTowerDark.color.setHex(0x080f18);
  propMaterials.cityGlass.color.setHex(0x143d52);

  [...Object.values(materials), ...Object.values(propMaterials)].forEach((material) => {
    if (material?.isMeshStandardMaterial || material?.isMeshLambertMaterial) {
      material.flatShading = true;
      material.needsUpdate = true;
    }
  });
}

if (CINEMATIC_MODE) {
  applyCinematicArtDirection();
  buildCinematicSky();
}

const journeySky = CINEMATIC_MODE ? null : buildJourneySky();
if (!CINEMATIC_MODE) {
  materials.trainRed.color.setHex(0x7f2330);
  materials.trainCream.color.setHex(0xf1cf91);
  for (const material of [propMaterials.forestLeaf, propMaterials.mountainPine, propMaterials.reed, propMaterials.prairieGrass]) {
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uWindTime = windTime;
      shader.vertexShader = "uniform float uWindTime;\n" + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", `
        #include <begin_vertex>
        float windPhase = 0.0;
        #ifdef USE_INSTANCING
          windPhase = instanceMatrix[3].x * 0.17 + instanceMatrix[3].z * 0.09;
        #endif
        transformed.x += sin(uWindTime * 1.2 + windPhase) * max(position.y, 0.0) * 0.035;
      `);
    };
    material.customProgramCacheKey = () => "traindream-wind-v1";
  }
}

const root = new THREE.Group();
scene.add(root);

const world = new THREE.Group();
root.add(world);

const track = buildTrack();
root.add(track.group);

const train = buildTrain();
root.add(train.group);

const smoke = buildSmokeSystem();
root.add(smoke.group);

const weather = buildWeatherSystem();
root.add(weather.group);

const stars = buildStarField();
scene.add(stars);

const silhouettes = buildDistantSilhouettes();
root.add(silhouettes.group);

const clouds = buildCloudLayer();
root.add(clouds.group);

const flyingTraffic = buildFlyingTraffic();
root.add(flyingTraffic.group);
const birds = buildBirds();
root.add(birds);
const fireflies = buildFireflies();
root.add(fireflies);

const chunks = new Map();
const chunkJobs = new Map();
let chunkPumpScheduled = false;
const tmpMatrix = new THREE.Matrix4();
const tmpEuler = new THREE.Euler();
const tmpQuaternion = new THREE.Quaternion();
const tmpPosition = new THREE.Vector3();
const tmpScale = new THREE.Vector3(1, 1, 1);
const tmpColor = new THREE.Color();
const tmpColorB = new THREE.Color();
const trackBedColor = new THREE.Color();
const lookTarget = new THREE.Vector3(0, 1.25, 5.5);
const skyColor = new THREE.Color();
const fogColor = new THREE.Color();
const nextSky = new THREE.Color();
const nextFog = new THREE.Color();
const nightSkyColor = new THREE.Color(0x07111f);
const nightFogColor = new THREE.Color(0x121821);
const moonLightColor = new THREE.Color(0xb8cef2);
const sunLightColor = new THREE.Color(0xfff1c9);
const blendedColors = {
  name: "", id: "", sky: new THREE.Color(), fog: new THREE.Color(),
  hemi: new THREE.Color(), accent: new THREE.Color(), dark: new THREE.Color(), trackBed: 0
};
const lightingState = { day: 1, night: 0, phase: 0 };
const requestedStart = Number(new URLSearchParams(window.location.search).get("start"));
const startDistance = Math.max(
  0,
  Number.isFinite(requestedStart) && requestedStart > 0
    ? Math.min(requestedStart, 10000000)
    : CINEMATIC_MODE
      ? 1635
      : 0
);
let distance = startDistance;
let lastBiomeId = "";
const audioState = {
  supported: false,
  initialized: false,
  enabled: false,
  ctx: null,
  master: null,
  railGain: null,
  bridgeGain: null,
  eventGain: null,
  noiseBuffer: null,
  railBuffers: null,
  lastWheelStep: -1,
  lastSignalIndex: -1,
  lastStationIndex: -1,
  lastBranchIndex: -1,
  lastWhistleIndex: -1,
  lastToggleAt: -1000
};

function seeded(index, salt = 0) {
  const value = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453123;
  return value - Math.floor(value);
}

function smoothstep(edge0, edge1, value) {
  const x = THREE.MathUtils.clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return x * x * (3 - 2 * x);
}

function positiveModulo(value, divisor) {
  return ((value % divisor) + divisor) % divisor;
}

function setAudioButtonState(label) {
  if (!audioToggle || !audioStatus) {
    return;
  }

  audioToggle.setAttribute("aria-pressed", audioState.enabled ? "true" : "false");
  audioStatus.textContent = label ?? (audioState.enabled ? "Sound on" : "Sound off");
}

function createNoiseBuffer(ctx, seconds = 2) {
  const sampleRate = ctx.sampleRate;
  const buffer = ctx.createBuffer(1, Math.floor(sampleRate * seconds), sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < data.length; i += 1) {
    data[i] = (Math.random() * 2 - 1) * 0.72;
  }

  return buffer;
}

function createRailImpactBuffer(ctx, variant) {
  const isTock = variant === "tock";
  const duration = isTock ? 0.15 : 0.105;
  const sampleRate = ctx.sampleRate;
  const buffer = ctx.createBuffer(1, Math.ceil(sampleRate * duration), sampleRate);
  const data = buffer.getChannelData(0);
  let randomState = isTock ? 0x64f12c9d : 0x2a6b7e15;
  let previousNoise = 0;
  let lowNoise = 0;

  const nextNoise = () => {
    randomState = (Math.imul(randomState, 1664525) + 1013904223) >>> 0;
    return (randomState / 0xffffffff) * 2 - 1;
  };

  for (let i = 0; i < data.length; i += 1) {
    const time = i / sampleRate;
    const noise = nextNoise();
    const brightNoise = noise - previousNoise * 0.72;
    previousNoise = noise;
    lowNoise += (noise - lowNoise) * (isTock ? 0.038 : 0.055);

    const strikeEnvelope = Math.exp(-time * (isTock ? 54 : 78));
    const bodyEnvelope = Math.exp(-time * (isTock ? 24 : 34));
    const scrapeEnvelope = Math.exp(-time * (isTock ? 38 : 52));
    const bodyFrequency = isTock ? 88 : 126;
    const railFrequency = isTock ? 410 : 635;
    const body =
      Math.sin(Math.PI * 2 * bodyFrequency * time + Math.sin(time * 31) * 0.08) *
      bodyEnvelope *
      (isTock ? 0.2 : 0.13);
    const railRing =
      Math.sin(Math.PI * 2 * railFrequency * time + 0.4) *
      Math.exp(-time * (isTock ? 47 : 63)) *
      (isTock ? 0.075 : 0.09);
    const grit =
      brightNoise * strikeEnvelope * (isTock ? 0.48 : 0.62) +
      lowNoise * bodyEnvelope * (isTock ? 0.42 : 0.28) +
      noise * scrapeEnvelope * 0.035;
    const microStrikeTime = isTock ? 0.009 : 0.006;
    const microStrike =
      time >= microStrikeTime
        ? brightNoise *
          Math.exp(-(time - microStrikeTime) * 155) *
          (isTock ? 0.12 : 0.16)
        : 0;
    const fadeOut = 1 - smoothstep(duration * 0.78, duration, time);

    data[i] = Math.tanh((grit + body + railRing + microStrike) * 1.35) * fadeOut * 0.78;
  }

  return buffer;
}

function rampAudioParam(param, value, time = 0.08) {
  if (!param || !audioState.ctx) {
    return;
  }

  const now = audioState.ctx.currentTime;
  param.cancelScheduledValues(now);
  param.linearRampToValueAtTime(value, now + time);
}

function playNoiseBurst(options) {
  if (!audioState.enabled || !audioState.ctx) {
    return;
  }

  const ctx = audioState.ctx;
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  const duration = options.duration ?? 0.08;
  const now = ctx.currentTime + (options.delay ?? 0);
  const attack = options.attack ?? 0.003;
  source.buffer = audioState.noiseBuffer;
  filter.type = options.filterType ?? "bandpass";
  filter.frequency.value = options.frequency ?? 1200;
  filter.Q.value = options.q ?? 2.5;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(options.gain ?? 0.08, now + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(options.destination ?? audioState.eventGain);
  source.start(now);
  source.stop(now + duration + 0.02);
}

function playTone(options) {
  if (!audioState.enabled || !audioState.ctx) {
    return;
  }

  const ctx = audioState.ctx;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const now = ctx.currentTime + (options.delay ?? 0);
  const duration = options.duration ?? 0.18;
  const attack = options.attack ?? 0.008;
  osc.type = options.type ?? "sine";
  osc.frequency.setValueAtTime(options.frequency, now);

  if (options.frequencyEnd) {
    osc.frequency.exponentialRampToValueAtTime(options.frequencyEnd, now + duration);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(options.gain ?? 0.08, now + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(options.destination ?? audioState.eventGain);
  osc.start(now);
  osc.stop(now + duration + 0.04);
}

function playRailImpact(variant, options = {}) {
  if (!audioState.enabled || !audioState.ctx || !audioState.railBuffers) {
    return;
  }

  const ctx = audioState.ctx;
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  const panner = typeof ctx.createStereoPanner === "function" ? ctx.createStereoPanner() : null;
  const now = ctx.currentTime + (options.delay ?? 0);
  const buffer = audioState.railBuffers[variant];
  const playbackRate = options.playbackRate ?? 1;

  source.buffer = buffer;
  source.playbackRate.setValueAtTime(playbackRate, now);
  filter.type = "lowpass";
  filter.frequency.value = options.cutoff ?? (variant === "tock" ? 4300 : 5800);
  filter.Q.value = 0.42;
  gain.gain.setValueAtTime(options.gain ?? (variant === "tock" ? 0.27 : 0.235), now);

  source.connect(filter);
  if (panner) {
    panner.pan.value = options.pan ?? 0;
    filter.connect(panner);
    panner.connect(gain);
  } else {
    filter.connect(gain);
  }
  gain.connect(options.destination ?? audioState.railGain);
  source.start(now);
  source.stop(now + buffer.duration / playbackRate + 0.025);
}

function playRailTickTock(stepIndex, bridgeAmount, tunnelAmount) {
  const pitchJitter = (seeded(stepIndex, 71) - 0.5) * 0.055;
  const timingJitter = (seeded(stepIndex, 72) - 0.5) * 0.014;
  const pairGap = 0.102 + timingJitter;
  const gainLift = 1 + bridgeAmount * 0.12 + tunnelAmount * 0.07;

  playRailImpact("tick", {
    gain: 0.225 * gainLift,
    playbackRate: 1 + pitchJitter,
    cutoff: THREE.MathUtils.lerp(5900, 4100, tunnelAmount),
    pan: -0.1
  });
  playRailImpact("tock", {
    delay: pairGap,
    gain: 0.265 * gainLift,
    playbackRate: 0.985 - pitchJitter * 0.45,
    cutoff: THREE.MathUtils.lerp(4400, 3300, tunnelAmount),
    pan: 0.1
  });

  if (bridgeAmount > 0.1) {
    playRailImpact("tock", {
      delay: pairGap + 0.047,
      gain: 0.035 * bridgeAmount,
      playbackRate: 0.76,
      cutoff: 1800,
      destination: audioState.bridgeGain
    });
  }

  if (tunnelAmount > 0.16) {
    playRailImpact("tick", {
      delay: 0.082,
      gain: 0.025 * tunnelAmount,
      playbackRate: 0.91,
      cutoff: 2600
    });
    playRailImpact("tock", {
      delay: pairGap + 0.12,
      gain: 0.018 * tunnelAmount,
      playbackRate: 0.88,
      cutoff: 2200
    });
  }
}

function playSignalTone(event) {
  const frequency = event.color === "red" ? 330 : event.color === "amber" ? 440 : 590;
  playTone({ frequency, frequencyEnd: frequency * 0.82, duration: 0.18, gain: 0.045, type: "triangle" });
}

function playStationBell() {
  playTone({ frequency: 880, duration: 0.58, gain: 0.08, type: "sine" });
  playTone({ frequency: 1320, duration: 0.42, gain: 0.045, type: "sine", delay: 0.04 });
}

function playWhistle(nightAmount) {
  const gain = 0.105 - nightAmount * 0.025;
  playTone({ frequency: 520, frequencyEnd: 680, duration: 0.55, gain, type: "sine" });
  playTone({ frequency: 1040, frequencyEnd: 1180, duration: 0.5, gain: gain * 0.35, type: "sine", delay: 0.015 });
}

function playBranchClank() {
  playRailImpact("tick", { gain: 0.18, playbackRate: 1.08, cutoff: 6200 });
  playRailImpact("tock", { delay: 0.07, gain: 0.16, playbackRate: 0.9, cutoff: 4400 });
  playNoiseBurst({ delay: 0.01, duration: 0.008, gain: 0.007, frequency: 1600, q: 10, filterType: "bandpass", attack: 0.001 });
}

function initAudioEngine() {
  if (audioState.initialized) {
    return audioState.ctx;
  }

  const AudioContextType = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextType) {
    setAudioButtonState("Unavailable");
    if (audioToggle) {
      audioToggle.disabled = true;
    }
    return null;
  }

  const ctx = new AudioContextType();
  const compressor = ctx.createDynamicsCompressor();
  compressor.threshold.value = -18;
  compressor.knee.value = 14;
  compressor.ratio.value = 4;
  compressor.attack.value = 0.012;
  compressor.release.value = 0.24;

  audioState.ctx = ctx;
  audioState.noiseBuffer = createNoiseBuffer(ctx, 2.5);
  audioState.railBuffers = {
    tick: createRailImpactBuffer(ctx, "tick"),
    tock: createRailImpactBuffer(ctx, "tock")
  };
  audioState.master = ctx.createGain();
  audioState.master.gain.value = 0;
  audioState.master.connect(compressor);
  compressor.connect(ctx.destination);

  audioState.railGain = ctx.createGain();
  audioState.bridgeGain = ctx.createGain();
  audioState.eventGain = ctx.createGain();

  [audioState.railGain, audioState.bridgeGain, audioState.eventGain].forEach((gain) => {
    gain.gain.value = 0;
    gain.connect(audioState.master);
  });
  audioState.railGain.gain.value = 0.82;
  audioState.eventGain.gain.value = 1;
  audioState.bridgeGain.gain.value = 0.62;

  audioState.initialized = true;
  return ctx;
}

async function toggleAudio() {
  const ctx = initAudioEngine();
  if (!ctx) {
    return;
  }

  if (ctx.state === "suspended" && !paused && !document.hidden) {
    await ctx.resume();
  }

  audioState.enabled = !audioState.enabled;
  rampAudioParam(audioState.master.gain, audioState.enabled ? 0.68 : 0, 0.22);
  setAudioButtonState();

  if (audioState.enabled && !paused && !document.hidden) {
    const tunnel = tunnelInfluence(distance + 8);
    const bridge = bridgeInfluence(distance + 8).amount;
    const wheelStep = Math.floor(distance / AUDIO_CLACK_SPACING);
    audioState.lastWheelStep = wheelStep;
    playRailTickTock(wheelStep, bridge, tunnel);
  }
}

function requestAudioToggle(event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }

  const now = window.performance ? window.performance.now() : Date.now();
  if (now - audioState.lastToggleAt < 240) {
    return;
  }

  audioState.lastToggleAt = now;
  toggleAudio().catch(() => {
    audioState.enabled = false;
    setAudioButtonState("Sound Off");
  });
}

function stationProximity(worldZ) {
  const baseIndex = Math.floor(worldZ / STATION_PERIOD);
  let amount = 0;

  for (let eventIndex = baseIndex - 1; eventIndex <= baseIndex + 1; eventIndex += 1) {
    const event = stationEvent(eventIndex);

    if (!event) {
      continue;
    }

    const local = smoothstep(event.start - 58, event.start + 12, worldZ) * (1 - smoothstep(event.start + event.length + 12, event.start + event.length + 68, worldZ));
    amount = Math.max(amount, local);
  }

  return amount;
}

function updateAudioEvents() {
  const tunnel = tunnelInfluence(distance + 8);
  const bridge = bridgeInfluence(distance + 8).amount;
  const wheelStep = Math.floor(distance / AUDIO_CLACK_SPACING);
  if (wheelStep !== audioState.lastWheelStep) {
    audioState.lastWheelStep = wheelStep;
    playRailTickTock(wheelStep, bridge, tunnel);
  }

  const signalBase = Math.floor(distance / SIGNAL_PERIOD);
  for (let eventIndex = signalBase - 1; eventIndex <= signalBase + 1; eventIndex += 1) {
    const event = signalEvent(eventIndex);
    if (event && eventIndex !== audioState.lastSignalIndex && Math.abs(distance - event.worldZ) < 16) {
      audioState.lastSignalIndex = eventIndex;
      playSignalTone(event);
    }
  }

  const stationBase = Math.floor(distance / STATION_PERIOD);
  for (let eventIndex = stationBase - 1; eventIndex <= stationBase + 1; eventIndex += 1) {
    const event = stationEvent(eventIndex);
    if (event && eventIndex !== audioState.lastStationIndex && distance > event.start - 24 && distance < event.start + event.length * 0.35) {
      audioState.lastStationIndex = eventIndex;
      playStationBell();
    }
  }

  const branchBase = Math.floor(distance / BRANCH_PERIOD);
  for (let eventIndex = branchBase - 1; eventIndex <= branchBase + 1; eventIndex += 1) {
    const event = branchEvent(eventIndex);
    if (event && eventIndex !== audioState.lastBranchIndex && Math.abs(distance - event.start) < 12) {
      audioState.lastBranchIndex = eventIndex;
      playBranchClank();
    }
  }

  const whistleIndex = Math.floor(distance / 680);
  const whistleLocal = positiveModulo(distance, 680);
  if (whistleIndex !== audioState.lastWhistleIndex && whistleLocal < 26 && isClearForWayside(distance + 20)) {
    audioState.lastWhistleIndex = whistleIndex;
    playWhistle(lightingState.night);
  }
}

function updateAudio(delta, elapsed, currentBiome) {
  if (!audioState.initialized || !audioState.ctx) {
    return;
  }

  if (!audioState.enabled) {
    return;
  }

  const ctx = audioState.ctx;
  if (ctx.state === "suspended") {
    return;
  }

  const tunnel = tunnelInfluence(distance + 8);
  const bridge = bridgeInfluence(distance + 8).amount;
  const curve = THREE.MathUtils.clamp(Math.abs(trackTangentAngle(distance)) * 2.6, 0, 1);
  const cityDamping = currentBiome.id === "neonCity" ? 0.9 : 1;

  rampAudioParam(audioState.eventGain.gain, (0.92 + tunnel * 0.08 + curve * 0.04) * cityDamping, 0.08);
  rampAudioParam(audioState.railGain.gain, (0.8 + bridge * 0.08 + tunnel * 0.05) * cityDamping, 0.08);
  rampAudioParam(audioState.bridgeGain.gain, 0.54 + bridge * 0.24, 0.08);

  updateAudioEvents();
  void delta;
  void elapsed;
}

function bendEnvelope(worldZ) {
  const primary = 0.5 + Math.sin(worldZ * 0.008 + Math.sin(worldZ * 0.0019) * 2.1) * 0.5;
  return 0.34 + smoothstep(0.32, 0.86, primary) * 0.66;
}

function trackCenterX(worldZ) {
  const broad =
    Math.sin(worldZ * 0.010 + 0.9) * 5.8 +
    Math.sin(worldZ * 0.0047 - 1.4) * 6.5 +
    Math.sin(worldZ * 0.014 + 2.4) * 4.2 +
    Math.sin(worldZ * 0.020 + 1.6) * 1.35;
  return broad * bendEnvelope(worldZ) * 0.78;
}

function trackTangentAngle(worldZ) {
  const sampleDistance = 1.2;
  const dx = trackCenterX(worldZ + sampleDistance) - trackCenterX(worldZ - sampleDistance);
  return Math.atan2(dx, sampleDistance * 2);
}

function transformPathPoint(worldX, worldZ, originX, originZ, viewAngle) {
  const dx = worldX - originX;
  const dz = worldZ - originZ;
  const cos = Math.cos(viewAngle);
  const sin = Math.sin(viewAngle);
  return {
    x: cos * dx + sin * dz,
    z: -sin * dx + cos * dz
  };
}

function composePathMatrix(worldX, y, worldZ, yaw, originX, originZ, viewAngle) {
  const transformed = transformPathPoint(worldX, worldZ, originX, originZ, viewAngle);
  tmpPosition.set(transformed.x, y, transformed.z);
  tmpQuaternion.setFromEuler(tmpEuler.set(0, yaw + viewAngle, 0));
  tmpMatrix.compose(tmpPosition, tmpQuaternion, tmpScale);
  return tmpMatrix;
}

function biomeAt(worldZ) {
  const normalized = Math.max(0, worldZ);
  const raw = normalized / BIOME_LENGTH;
  const index = Math.floor(raw) % biomes.length;
  const nextIndex = (index + 1) % biomes.length;
  const local = normalized % BIOME_LENGTH;
  const mix = smoothstep(BIOME_LENGTH - TRANSITION_LENGTH, BIOME_LENGTH, local);
  return { current: biomes[index], next: biomes[nextIndex], mix, index };
}

function biomeInfluence(worldZ, id) {
  const sample = biomeAt(worldZ);
  return (sample.current.id === id ? 1 - sample.mix : 0) + (sample.next.id === id ? sample.mix : 0);
}

function biomeCycleInfo(worldZ, id) {
  const normalized = Math.max(0, worldZ);
  const rawIndex = Math.floor(normalized / BIOME_LENGTH);
  const biomeIndex = rawIndex % biomes.length;

  if (biomes[biomeIndex].id !== id) {
    return null;
  }

  const start = rawIndex * BIOME_LENGTH;
  return {
    start,
    end: start + BIOME_LENGTH,
    local: normalized - start
  };
}

function tunnelBoundsFor(worldZ) {
  const info = biomeCycleInfo(worldZ, "mountain");

  if (!info) {
    return null;
  }

  return {
    start: info.start + BIOME_LENGTH * 0.3,
    end: info.start + BIOME_LENGTH * 0.69
  };
}

function tunnelInfluence(worldZ) {
  const bounds = tunnelBoundsFor(worldZ);

  if (!bounds) {
    return 0;
  }

  return smoothstep(bounds.start - 18, bounds.start + 18, worldZ) * (1 - smoothstep(bounds.end - 18, bounds.end + 18, worldZ));
}

function bridgeEvent(eventIndex) {
  if (eventIndex < 0 || seeded(eventIndex, 151) < 0.34) {
    return null;
  }

  const start = eventIndex * BRIDGE_PERIOD + 150 + seeded(eventIndex, 152) * 225;
  const length = 58 + seeded(eventIndex, 153) * 54;
  const center = start + length * 0.5;

  if (tunnelInfluence(center) > 0.05 || tunnelInfluence(start) > 0.05 || tunnelInfluence(start + length) > 0.05) {
    return null;
  }

  return {
    index: eventIndex,
    start,
    length,
    depth: 5.8 + seeded(eventIndex, 154) * 6.8,
    width: 14 + seeded(eventIndex, 155) * 8,
    water: seeded(eventIndex, 156) > 0.28
  };
}

function bridgePulse(event, worldZ) {
  return (
    smoothstep(event.start - 8, event.start + 14, worldZ) *
    (1 - smoothstep(event.start + event.length - 14, event.start + event.length + 8, worldZ))
  );
}

function bridgeInfluence(worldZ) {
  const baseIndex = Math.floor(worldZ / BRIDGE_PERIOD);
  let strongestEvent = null;
  let strongestAmount = 0;

  for (let eventIndex = baseIndex - 1; eventIndex <= baseIndex + 1; eventIndex += 1) {
    const event = bridgeEvent(eventIndex);

    if (!event) {
      continue;
    }

    const amount = bridgePulse(event, worldZ);
    if (amount > strongestAmount) {
      strongestAmount = amount;
      strongestEvent = event;
    }
  }

  return { event: strongestEvent, amount: strongestAmount };
}

function tracksideSideAt(worldZ) {
  return seeded(Math.floor(Math.max(0, worldZ) / 420), 301) > 0.5 ? 1 : -1;
}

function isClearForWayside(worldZ) {
  const bridge = bridgeInfluence(worldZ);
  return tunnelInfluence(worldZ) < 0.04 && bridge.amount < 0.08;
}

function signalEvent(eventIndex) {
  if (eventIndex < 0 || seeded(eventIndex, 321) < 0.12) {
    return null;
  }

  const worldZ = eventIndex * SIGNAL_PERIOD + 62 + seeded(eventIndex, 322) * 55;

  if (!isClearForWayside(worldZ)) {
    return null;
  }

  const roll = seeded(eventIndex, 323);
  return {
    index: eventIndex,
    worldZ,
    side: -tracksideSideAt(worldZ),
    color: roll < 0.18 ? "red" : roll < 0.38 ? "amber" : "green"
  };
}

function stationEvent(eventIndex) {
  if (eventIndex < 0 || seeded(eventIndex, 341) < 0.28) {
    return null;
  }

  const start = eventIndex * STATION_PERIOD + 210 + seeded(eventIndex, 342) * 150;
  const length = 44 + seeded(eventIndex, 343) * 34;
  const center = start + length * 0.5;

  if (!isClearForWayside(start) || !isClearForWayside(center) || !isClearForWayside(start + length)) {
    return null;
  }

  return {
    index: eventIndex,
    start,
    length,
    side: seeded(eventIndex, 344) > 0.5 ? 1 : -1,
    roof: seeded(eventIndex, 345) > 0.34
  };
}

function storyEvent(eventIndex) {
  if (eventIndex < 0 || (eventIndex > 0 && seeded(eventIndex, 401) < 0.16)) {
    return null;
  }

  const worldZ = eventIndex * STORY_PERIOD + 340 + seeded(eventIndex, 402) * 92;

  if (!isClearForWayside(worldZ - 18) || !isClearForWayside(worldZ) || !isClearForWayside(worldZ + 18)) {
    return null;
  }

  const roll = seeded(eventIndex, 403);
  return {
    index: eventIndex,
    worldZ,
    kind: roll < 0.34 ? "crossing" : roll < 0.68 ? "workCrew" : "mailPickup",
    side: tracksideSideAt(worldZ + 17),
    length: roll < 0.34 ? 24 : 34
  };
}

function blendedBiome(worldZ) {
  const sample = biomeAt(worldZ);
  for (const key of ["sky", "fog", "hemi", "accent", "dark"]) {
    blendedColors[key].set(sample.current[key]).lerp(tmpColorB.set(sample.next[key]), sample.mix);
  }
  const label = sample.mix > 0.58 ? sample.next : sample.current;
  blendedColors.name = label.name;
  blendedColors.id = label.id;
  blendedColors.trackBed = label.trackBed;
  return blendedColors;
}

function buildTrack() {
  const group = new THREE.Group();
  const segmentCount = Math.ceil((TRACK_FRONT + TRACK_BACK) / TRACK_SEGMENT_SPACING) + 6;
  const ballastGeometry = new THREE.BoxGeometry(3.8, 0.16, TRACK_SEGMENT_SPACING + 0.24);
  const ballastSegments = new THREE.InstancedMesh(ballastGeometry, materials.ballast, segmentCount);
  ballastSegments.receiveShadow = true;
  group.add(ballastSegments);

  const railGeometry = new THREE.BoxGeometry(0.16, 0.18, TRACK_SEGMENT_SPACING + 0.34);
  const railSegments = new THREE.InstancedMesh(railGeometry, materials.rail, segmentCount * 2);
  railSegments.castShadow = true;
  railSegments.receiveShadow = true;
  group.add(railSegments);

  const tieCount = Math.ceil((TRACK_FRONT + TRACK_BACK) / 1.05) + 8;
  const tieGeometry = new THREE.BoxGeometry(2.75, 0.15, 0.24);
  const ties = new THREE.InstancedMesh(tieGeometry, materials.sleeper, tieCount);
  ties.castShadow = true;
  ties.receiveShadow = true;
  group.add(ties);
  for (const mesh of [ties, railSegments, ballastSegments]) {
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false;
  }

  return { group, ties, tieCount, ballastSegments, railSegments, segmentCount };
}

function addBox(parent, size, position, material, cast = true) {
  const mesh = new THREE.Mesh(shared.box, material);
  mesh.scale.set(size[0], size[1], size[2]);
  mesh.position.set(position[0], position[1], position[2]);
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function makeAnimatedNeonMaterial(seed, offset = 0, baseOpacity = 0.92) {
  const base = neonMaterialFor(seed, offset);
  const phase = Math.floor(seeded(seed, offset + 921) * 3);
  const key = `${base.id}:${phase}`;
  if (neonMaterials.has(key)) return neonMaterials.get(key);
  const material = base.clone();
  material.transparent = true;
  material.opacity = baseOpacity;
  material.depthWrite = false;
  material.blending = THREE.AdditiveBlending;
  material.toneMapped = false;
  material.userData.phase = phase * 2.1;
  neonMaterials.set(key, material);
  return material;
}

function registerAnimatedNeon(mesh, seed, options = {}) {
  mesh.userData.neonPulse = {
    seed,
    baseOpacity: options.baseOpacity ?? mesh.material.opacity ?? 0.9,
    speed: options.speed ?? (1.7 + seeded(seed, 911) * 3.8),
    depth: options.depth ?? (0.18 + seeded(seed, 912) * 0.26),
    phase: seeded(seed, 913) * Math.PI * 2,
    flicker: options.flicker ?? 0.08
  };
  // A bounded palette of shared neon materials can be instanced and never grows with distance.
  mesh.renderOrder = options.renderOrder ?? 2;
  return mesh;
}

function addNeonBox(parent, size, position, seed, offset = 0, options = {}) {
  const material = makeAnimatedNeonMaterial(seed, offset, options.baseOpacity ?? 0.92);
  const mesh = addBox(parent, size, position, material, false);
  return registerAnimatedNeon(mesh, seed + offset * 7, options);
}

function buildDriver() {
  const group = new THREE.Group();
  group.position.set(0, 0, 0);

  addBox(group, [0.52, 0.16, 0.46], [0, 1.86, -0.62], materials.trainDark);
  addBox(group, [0.44, 0.6, 0.28], [0, 2.16, -0.48], materials.driverJacket);
  addBox(group, [0.46, 0.1, 0.34], [0, 2.48, -0.48], materials.driverJacket);

  const head = new THREE.Mesh(shared.driverHead, materials.driverSkin);
  head.position.set(0, 2.66, -0.42);
  head.castShadow = true;
  group.add(head);

  const hat = new THREE.Mesh(shared.driverHat, materials.driverHat);
  hat.position.set(0, 2.84, -0.42);
  hat.castShadow = true;
  group.add(hat);

  addBox(group, [0.26, 0.035, 0.16], [0, 2.83, -0.24], materials.driverHat);
  addBox(group, [0.16, 0.34, 0.22], [-0.16, 1.88, -0.36], materials.driverPants);
  addBox(group, [0.16, 0.34, 0.22], [0.16, 1.88, -0.36], materials.driverPants);

  const leftArm = addBox(group, [0.11, 0.13, 0.42], [-0.29, 2.2, -0.2], materials.driverJacket);
  leftArm.rotation.x = -0.4;
  leftArm.rotation.z = -0.22;

  const rightArm = addBox(group, [0.11, 0.13, 0.42], [0.29, 2.2, -0.2], materials.driverJacket);
  rightArm.rotation.x = -0.4;
  rightArm.rotation.z = 0.22;

  const leftHand = new THREE.Mesh(shared.driverHand, materials.driverSkin);
  leftHand.position.set(-0.2, 2.12, 0.02);
  leftHand.castShadow = true;
  group.add(leftHand);

  const rightHand = new THREE.Mesh(shared.driverHand, materials.driverSkin);
  rightHand.position.set(0.2, 2.12, 0.02);
  rightHand.castShadow = true;
  group.add(rightHand);

  const wheel = new THREE.Mesh(shared.steeringWheel, materials.trainMetal);
  wheel.position.set(0, 2.1, 0.1);
  wheel.rotation.x = Math.PI / 2.7;
  wheel.castShadow = true;
  group.add(wheel);

  const lever = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.36, 8), materials.trainMetal);
  lever.position.set(0.42, 2.05, 0.02);
  lever.rotation.x = -0.52;
  lever.castShadow = true;
  group.add(lever);

  const leverKnob = new THREE.Mesh(shared.driverHand, materials.driverHat);
  leverKnob.position.set(0.42, 2.22, 0.11);
  leverKnob.scale.setScalar(0.78);
  leverKnob.castShadow = true;
  group.add(leverKnob);

  return { group, head, wheel, leftHand, rightHand, lever };
}

function createHeadlampBeamGeometry(nearWidth, farWidth, length, yDrop) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(
      [
        -nearWidth * 0.5,
        0,
        0,
        nearWidth * 0.5,
        0,
        0,
        -farWidth * 0.5,
        -yDrop,
        length,
        farWidth * 0.5,
        -yDrop,
        length
      ],
      3
    )
  );
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 1, 1], 2));
  geometry.setIndex([0, 2, 1, 2, 3, 1]);
  geometry.computeVertexNormals();
  return geometry;
}

function buildHeadlamp() {
  const group = new THREE.Group();

  const caseMesh = new THREE.Mesh(shared.headlampCase, materials.trainDark);
  caseMesh.position.set(0, 1.02, 3.82);
  caseMesh.rotation.x = Math.PI / 2;
  caseMesh.castShadow = true;
  group.add(caseMesh);

  const glass = new THREE.Mesh(shared.headlampGlass, materials.headlampGlass);
  glass.position.set(0, 1.02, 3.93);
  glass.rotation.x = Math.PI / 2;
  group.add(glass);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.025, 8, 24), materials.trainMetal);
  rim.position.set(0, 1.02, 3.97);
  rim.rotation.x = Math.PI / 2;
  rim.castShadow = true;
  group.add(rim);

  const glow = new THREE.Mesh(shared.headlampGlow, materials.headlampGlow.clone());
  glow.position.set(0, 1.02, 4.04);
  glow.scale.set(0.38, 0.38, 1);
  glow.visible = false;
  glow.renderOrder = 5;
  group.add(glow);

  const beam = new THREE.Group();
  const beams = [
    { nearWidth: 0.22, farWidth: 7.6, length: 34, yDrop: 1.04, yaw: 0, opacity: 0.13 },
    { nearWidth: 0.16, farWidth: 4.9, length: 31, yDrop: 0.82, yaw: -0.07, opacity: 0.08 },
    { nearWidth: 0.16, farWidth: 4.9, length: 31, yDrop: 0.82, yaw: 0.07, opacity: 0.08 },
    { nearWidth: 0.14, farWidth: 2.8, length: 25, yDrop: 1.16, yaw: 0, opacity: 0.06 }
  ].map((config) => {
    const material = materials.headlampSoftBeam.clone();
    const plane = new THREE.Mesh(
      createHeadlampBeamGeometry(config.nearWidth, config.farWidth, config.length, config.yDrop),
      material
    );
    plane.position.set(0, 1.02, 4.08);
    plane.rotation.y = config.yaw;
    plane.userData.baseOpacity = config.opacity;
    plane.visible = false;
    plane.renderOrder = 4;
    beam.add(plane);
    return plane;
  });
  beam.visible = false;
  group.add(beam);

  const pool = new THREE.Mesh(shared.headlampPool, materials.headlampPool.clone());
  pool.position.set(0, -0.34, 18.2);
  pool.rotation.x = Math.PI / 2;
  pool.scale.set(7.8, 25, 1);
  pool.visible = false;
  pool.renderOrder = 1;
  group.add(pool);

  const spot = new THREE.SpotLight(0xffdfa0, 0, 86, 0.36, 0.76, 1.15);
  spot.position.set(0, 1.02, 3.96);
  spot.castShadow = false;
  const target = new THREE.Object3D();
  target.position.set(0, -0.18, 38);
  spot.target = target;
  const aura = new THREE.PointLight(0xffd9a3, 0, 3.4, 1.8);
  aura.position.set(0, 1.02, 4.02);
  group.add(spot, target, aura);

  return { group, glass, glow, beam, beams, pool, spot, aura };
}

function buildRearGuard() {
  const group = new THREE.Group();
  group.position.set(0.42, 0, -6.98);

  addBox(group, [0.24, 0.34, 0.18], [0, 0.92, 0], materials.driverPants);
  addBox(group, [0.3, 0.48, 0.2], [0, 1.22, 0], materials.driverJacket);
  addBox(group, [0.34, 0.08, 0.22], [0, 1.48, 0], materials.driverJacket);

  const head = new THREE.Mesh(shared.driverHead, materials.driverSkin);
  head.position.set(0, 1.64, 0);
  head.scale.setScalar(0.82);
  head.castShadow = true;
  group.add(head);

  const hat = new THREE.Mesh(shared.driverHat, materials.driverHat);
  hat.position.set(0, 1.78, 0);
  hat.scale.setScalar(0.8);
  hat.castShadow = true;
  group.add(hat);

  const wavingArm = addBox(group, [0.08, 0.34, 0.08], [0.25, 1.38, -0.02], materials.driverJacket);
  wavingArm.rotation.z = -0.72;

  const lanternArm = addBox(group, [0.08, 0.28, 0.08], [-0.24, 1.26, -0.03], materials.driverJacket);
  lanternArm.rotation.z = 0.38;

  const lantern = new THREE.Mesh(shared.lanternLens, materials.rearLantern);
  lantern.position.set(-0.33, 1.05, -0.08);
  lantern.scale.set(1, 1.18, 1);
  group.add(lantern);

  return { group, head, wavingArm, lantern };
}

function buildTrain() {
  const group = new THREE.Group();
  group.position.y = 0.42;

  addBox(group, [1.8, 0.72, 4.1], [0, 0.74, 0.8], materials.trainRed);
  addBox(group, [1.96, 0.28, 4.35], [0, 0.32, 0.8], materials.trainDark);
  addBox(group, [1.55, 0.98, 1.12], [0, 1.35, -0.35], materials.trainRed);
  addBox(group, [1.18, 0.44, 0.16], [0, 1.46, 2.96], materials.trainCream);
  addBox(group, [1.94, 0.12, 4.22], [0, 1.13, 0.86], materials.trainCream);
  addBox(group, [0.44, 0.42, 0.08], [-0.52, 1.48, 0.23], materials.window);
  addBox(group, [0.44, 0.42, 0.08], [0.52, 1.48, 0.23], materials.window);

  const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.57, 0.57, 2.7, 32), materials.trainRed);
  boiler.rotation.x = Math.PI / 2;
  boiler.position.set(0, 0.97, 1.63);
  boiler.castShadow = true;
  boiler.receiveShadow = true;
  group.add(boiler);

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.58, 0.72, 32), materials.trainMetal);
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, 0.97, 3.38);
  nose.castShadow = true;
  group.add(nose);

  const headlamp = buildHeadlamp();
  group.add(headlamp.group);

  const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.72, 18), materials.trainDark);
  chimney.position.set(0, 1.61, 2.43);
  chimney.castShadow = true;
  group.add(chimney);

  const bell = new THREE.Mesh(shared.bell, materials.trainBrass);
  bell.position.set(0, 1.66, 1.58);
  bell.castShadow = true;
  group.add(bell);

  const bellBracket = new THREE.Mesh(shared.whistlePipe, materials.trainBrass);
  bellBracket.position.set(0, 1.73, 1.58);
  bellBracket.rotation.z = Math.PI / 2;
  bellBracket.castShadow = true;
  group.add(bellBracket);

  const whistle = new THREE.Mesh(shared.whistlePipe, materials.trainBrass);
  whistle.position.set(-0.34, 1.83, 2.05);
  whistle.castShadow = true;
  group.add(whistle);

  addBox(group, [1.64, 0.56, 2.35], [0, 0.72, -3.0], materials.trainCream);
  addBox(group, [1.72, 0.18, 2.42], [0, 1.08, -3.0], materials.trainRed);
  addBox(group, [0.34, 0.3, 0.08], [-0.58, 0.82, -2.46], materials.window);
  addBox(group, [0.34, 0.3, 0.08], [0.58, 0.82, -2.46], materials.window);

  addBox(group, [1.55, 0.52, 2.2], [0, 0.68, -5.65], materials.trainRed);
  addBox(group, [1.65, 0.16, 2.28], [0, 1.02, -5.65], materials.trainCream);
  addBox(group, [1.32, 0.08, 0.42], [0, 0.74, -6.98], materials.trainDark);
  addBox(group, [0.34, 0.28, 0.08], [-0.42, 0.76, -6.8], materials.window);
  addBox(group, [0.34, 0.28, 0.08], [0.42, 0.76, -6.8], materials.window);

  const passengers = [];
  [
    [-0.42, 0.8, -6.9, materials.passengerCoat],
    [0.42, 0.8, -6.9, materials.passengerCoatAlt],
    [-0.58, 0.83, -2.56, materials.passengerCoatAlt],
    [0.58, 0.83, -2.56, materials.passengerCoat]
  ].forEach((passenger, index) => {
    const head = new THREE.Mesh(shared.driverHead, materials.driverSkin);
    head.position.set(passenger[0], passenger[1] + 0.2, passenger[2]);
    head.scale.setScalar(index < 2 ? 0.54 : 0.42);
    head.castShadow = true;
    group.add(head);
    passengers.push(head);

    addBox(group, [0.2, 0.22, 0.08], [passenger[0], passenger[1] - 0.02, passenger[2] + 0.04], passenger[3], false);
  });

  [
    [-0.46, 1.26, -5.45],
    [0.1, 1.28, -5.8],
    [0.54, 1.25, -5.22]
  ].forEach((position, index) => {
    const bag = new THREE.Mesh(shared.mailBag, index === 1 ? materials.mailBag : materials.trainCream);
    bag.position.set(position[0], position[1], position[2]);
    bag.scale.set(1.1, 0.62, 0.82);
    bag.rotation.y = index * 0.75;
    bag.castShadow = true;
    group.add(bag);
  });

  const rearLanterns = [];
  [-0.68, 0.68].forEach((x) => {
    const lantern = new THREE.Mesh(shared.lanternLens, materials.rearLantern);
    lantern.position.set(x, 0.9, -6.98);
    lantern.scale.set(0.86, 1, 0.86);
    group.add(lantern);
    rearLanterns.push(lantern);
  });

  const wheelMeshes = [];
  const wheelPositions = [
    [-0.95, 0.31, 2.35],
    [0.95, 0.31, 2.35],
    [-0.95, 0.31, 1.22],
    [0.95, 0.31, 1.22],
    [-0.95, 0.31, -0.2],
    [0.95, 0.31, -0.2],
    [-0.9, 0.27, -2.35],
    [0.9, 0.27, -2.35],
    [-0.9, 0.27, -3.58],
    [0.9, 0.27, -3.58],
    [-0.88, 0.27, -5.05],
    [0.88, 0.27, -5.05],
    [-0.88, 0.27, -6.25],
    [0.88, 0.27, -6.25]
  ];

  wheelPositions.forEach((position) => {
    const wheel = new THREE.Mesh(shared.wheel, materials.trainDark);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(position[0], position[1], position[2]);
    wheel.castShadow = true;
    group.add(wheel);
    wheelMeshes.push(wheel);
  });

  const driver = buildDriver();
  group.add(driver.group);

  const guard = buildRearGuard();
  group.add(guard.group);

  return { group, wheelMeshes, chimney, driver, headlamp, bell, guard, passengers, rearLanterns };
}

function buildSmokeSystem() {
  const group = new THREE.Group();
  const count = 36;
  const meshes = [];

  for (let i = 0; i < count; i += 1) {
    const mesh = new THREE.Mesh(shared.smoke, materials.smoke.clone());
    mesh.visible = false;
    mesh.renderOrder = 2;
    group.add(mesh);
    meshes.push({
      mesh,
      life: 0,
      age: 0,
      velocity: new THREE.Vector3(),
      origin: new THREE.Vector3()
    });
  }

  return { group, meshes, cursor: 0, spawnTimer: 0 };
}

function buildWeatherSystem() {
  const group = new THREE.Group();
  const rainCount = 240;
  const pointCount = 430;
  const rain = new THREE.InstancedMesh(shared.rainStreak, materials.weatherRain, rainCount);
  rain.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  rain.frustumCulled = false;
  rain.visible = false;
  rain.renderOrder = 4;
  group.add(rain);

  const snowPositions = new Float32Array(pointCount * 3);
  const snowGeometry = new THREE.BufferGeometry();
  snowGeometry.setAttribute("position", new THREE.BufferAttribute(snowPositions, 3).setUsage(THREE.DynamicDrawUsage));
  const snow = new THREE.Points(snowGeometry, materials.weatherSnow);
  snow.frustumCulled = false;
  snow.visible = false;
  snow.renderOrder = 4;
  group.add(snow);

  const dustPositions = new Float32Array(pointCount * 3);
  const dustGeometry = new THREE.BufferGeometry();
  dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3).setUsage(THREE.DynamicDrawUsage));
  const dust = new THREE.Points(dustGeometry, materials.weatherDust);
  dust.frustumCulled = false;
  dust.visible = false;
  dust.renderOrder = 4;
  group.add(dust);

  return {
    group,
    rain,
    rainCount,
    snow,
    snowPositions,
    dust,
    dustPositions,
    pointCount,
    intensity: 0,
    kind: "clear"
  };
}

function buildStarField() {
  const starCount = 520;
  const positions = new Float32Array(starCount * 3);

  for (let i = 0; i < starCount; i += 1) {
    const index = i * 3;
    const radius = 70 + seeded(i, 72) * 120;
    const angle = seeded(i, 73) * Math.PI * 2;
    positions[index] = Math.cos(angle) * radius;
    positions[index + 1] = 34 + seeded(i, 74) * 90;
    positions[index + 2] = -80 + seeded(i, 75) * 310;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const points = new THREE.Points(geometry, materials.stars);
  points.renderOrder = -1;
  return points;
}

function buildDistantSilhouettes() {
  const group = new THREE.Group();
  group.position.z = 0;

  for (let i = 0; i < 24; i += 1) {
    const height = 9 + seeded(i, 201) * 22;
    const width = 6 + seeded(i, 202) * 11;
    const depth = 4 + seeded(i, 203) * 5;
    const x = -142 + i * 12.4 + (seeded(i, 204) - 0.5) * 10;
    const z = 300 + seeded(i, 205) * 82;
    const peak = new THREE.Mesh(shared.silhouettePeak, materials.silhouetteFar);
    peak.position.set(x, height * 0.5 - 2.2, z);
    peak.rotation.y = Math.PI * 0.25 + seeded(i, 206) * 0.4;
    peak.scale.set(width, height, depth);
    group.add(peak);
  }

  for (let i = 0; i < 22; i += 1) {
    const width = 10 + seeded(i, 211) * 20;
    const height = 4.5 + seeded(i, 212) * 10.5;
    const x = -138 + i * 13.8 + (seeded(i, 213) - 0.5) * 8;
    const z = 246 + seeded(i, 214) * 56;
    const hill = new THREE.Mesh(shared.silhouettePeak, materials.silhouetteNear);
    hill.position.set(x, height * 0.5 - 1.6, z);
    hill.scale.set(width, height, 5 + seeded(i, 215) * 7);
    hill.rotation.y = Math.PI * 0.25 + (seeded(i, 216) - 0.5) * 0.24;
    group.add(hill);
  }

  return { group };
}

function buildCloudLayer() {
  const group = new THREE.Group();

  for (let i = 0; i < 18; i += 1) {
    const cluster = new THREE.Group();
    const puffCount = 3 + Math.floor(seeded(i, 231) * 4);

    for (let j = 0; j < puffCount; j += 1) {
      const puff = new THREE.Mesh(shared.cloudPuff, materials.cloud);
      puff.position.set((j - puffCount * 0.5) * (3.2 + seeded(i, j + 232) * 2.5), seeded(i, j + 233) * 1.2, (seeded(i, j + 234) - 0.5) * 3.4);
      puff.scale.set(4.5 + seeded(i, j + 235) * 5.5, 0.82 + seeded(i, j + 236) * 0.7, 2.4 + seeded(i, j + 237) * 2.5);
      puff.renderOrder = -1;
      cluster.add(puff);
    }

    cluster.position.set(-78 + seeded(i, 238) * 156, 20 + seeded(i, 239) * 13, 42 + seeded(i, 240) * 190);
    cluster.rotation.y = (seeded(i, 241) - 0.5) * 0.5;
    cluster.userData.drift = 0.4 + seeded(i, 242) * 0.9;
    group.add(cluster);
  }

  return { group };
}

function buildFlyingTraffic() {
  const group = new THREE.Group();
  const vehicles = [];

  for (let i = 0; i < 26; i += 1) {
    const vehicle = new THREE.Group();
    const bodyLength = 1.85 + seeded(i, 621) * 1.05;
    const bodyWidth = 0.62 + seeded(i, 622) * 0.36;
    const bodyHeight = 0.26 + seeded(i, 623) * 0.16;

    addBox(vehicle, [bodyWidth, bodyHeight, bodyLength], [0, 0, 0], propMaterials.cityVehicle, false);
    addBox(vehicle, [bodyWidth * 0.64, bodyHeight * 0.7, bodyLength * 0.42], [0, bodyHeight * 0.7, -bodyLength * 0.1], propMaterials.cityGlass, false);
    addNeonBox(vehicle, [bodyWidth * 0.5, 0.045, 0.12], [0, bodyHeight * 0.15, bodyLength * 0.53], i + 620, 1, { baseOpacity: 1, speed: 5.2, depth: 0.25 });
    addNeonBox(vehicle, [bodyWidth * 0.44, 0.045, 0.12], [0, bodyHeight * 0.08, -bodyLength * 0.54], i + 620, 2, { baseOpacity: 0.9, speed: 4.1, depth: 0.18 });
    addNeonBox(vehicle, [bodyWidth * 0.76, 0.035, bodyLength * 0.46], [0, -bodyHeight * 0.72, 0], i + 620, 3, { baseOpacity: 0.62, speed: 2.2, depth: 0.16, flicker: 0.03 });
    addNeonBox(vehicle, [bodyWidth * 0.82, 0.045, bodyLength * 0.52], [0, bodyHeight * 1.08, 0], i + 620, 4, { baseOpacity: 0.74, speed: 1.8, depth: 0.2, flicker: 0.04 });
    if (i < 4) {
      addNeonBox(vehicle, [2.8, 0.06, 0.18], [0, bodyHeight * 1.44, 0], i + 620, 5, { baseOpacity: 0.88, speed: 1.4, depth: 0.18, flicker: 0.03 });
    }

    vehicle.userData.flight = {
      mode: seeded(i, 624) > 0.48 ? "cross" : "flow",
      phase: seeded(i, 625) * Math.PI * 2,
      zOffset: seeded(i, 626) * 260,
      crossSpeed: 0.16 + seeded(i, 627) * 0.18,
      forwardSpeed: 4.8 + seeded(i, 628) * 8.4,
      height: 5.8 + seeded(i, 629) * 10.5,
      span: 15 + seeded(i, 630) * 15,
      side: seeded(i, 631) > 0.5 ? 1 : -1
    };

    vehicle.visible = false;
    group.add(vehicle);
    vehicles.push(vehicle);
  }

  return { group, vehicles };
}

function dayNightAt(worldDistance) {
  const phase = positiveModulo(worldDistance, DAY_NIGHT_DISTANCE) / DAY_NIGHT_DISTANCE;
  const rawDay = 0.5 + Math.cos(phase * Math.PI * 2) * 0.5;
  const day = smoothstep(0.18, 0.82, rawDay);
  const night = 1 - day;
  const dawnDusk = Math.sin(phase * Math.PI * 2) ** 2 * (1 - Math.abs(day - 0.5) * 2);

  return { phase, day, night, dawnDusk };
}

function spawnSmoke() {
  const particle = smoke.meshes[smoke.cursor];
  smoke.cursor = (smoke.cursor + 1) % smoke.meshes.length;
  particle.age = 0;
  particle.life = 2.4 + seeded(Math.floor(distance), smoke.cursor) * 1.2;
  particle.origin.set(
    (seeded(distance, smoke.cursor) - 0.5) * 0.18,
    2.42 + seeded(distance, smoke.cursor + 2) * 0.16,
    2.46 - seeded(distance, smoke.cursor + 4) * 0.12
  );
  particle.velocity.set(
    (seeded(distance, smoke.cursor + 7) - 0.5) * 0.28,
    1.02 + seeded(distance, smoke.cursor + 8) * 0.42,
    -0.72 - seeded(distance, smoke.cursor + 9) * 0.52
  );
  particle.mesh.visible = true;
  particle.mesh.position.copy(particle.origin);
  particle.mesh.scale.setScalar(0.01);
  particle.mesh.material.opacity = 0;
}

function terrainProfile(lateral, absoluteZ, chunkIndex) {
  const side = Math.abs(lateral);
  const trackBlend = smoothstep(2.2, 8.5, side);
  const ridge = Math.pow(smoothstep(8, CHUNK_WIDTH / 2, side), 1.4);
  const noiseA =
    Math.sin(lateral * 0.22 + absoluteZ * 0.031) * 0.58 +
    Math.cos(absoluteZ * 0.085 + lateral * 0.11) * 0.78 +
    Math.sin((absoluteZ + lateral) * 0.033 + Math.sin(absoluteZ * 0.006) * 2.1) * 1.25;
  const ridgeStrength = 1.45 + (Math.sin(absoluteZ * 0.018) * 0.5 + 0.5) * 1.95;
  const baseHeight = noiseA * 0.42 * trackBlend + ridge * ridgeStrength;
  const corridor = smoothstep(1.65, 3.2, side);
  const reliefLength = 185;
  const reliefBlock = Math.floor(absoluteZ / reliefLength);
  const reliefLocal = positiveModulo(absoluteZ, reliefLength) / reliefLength;
  const reliefPulse = smoothstep(0.14, 0.34, reliefLocal) * (1 - smoothstep(0.68, 0.92, reliefLocal));
  const reliefActive = seeded(reliefBlock, 88) > 0.36 ? 1 : 0;
  const flank = smoothstep(7.5, CHUNK_WIDTH / 2, side);
  const reliefWave = 0.62 + Math.sin(lateral * 0.16 + reliefBlock * 1.73) * 0.28 + seeded(reliefBlock, side) * 0.12;
  const occasionalRelief = reliefActive * reliefPulse * flank * reliefWave * (1.15 + seeded(reliefBlock, 89) * 2.6);
  const longRoll = Math.sin(absoluteZ * 0.032 + lateral * 0.075) * 0.34 * smoothstep(12, CHUNK_WIDTH / 2, side);
  const hillLength = 620;
  const hillBlock = Math.floor(absoluteZ / hillLength);
  const hillLocal = positiveModulo(absoluteZ, hillLength) / hillLength;
  const hillCenter = 0.18 + seeded(hillBlock, 131) * 0.64;
  const hillWidth = 0.12 + seeded(hillBlock, 132) * 0.11;
  const hillPulse =
    smoothstep(hillCenter - hillWidth, hillCenter - hillWidth * 0.34, hillLocal) *
    (1 - smoothstep(hillCenter + hillWidth * 0.34, hillCenter + hillWidth, hillLocal));
  const hillActive = seeded(hillBlock, 133) > 0.26 ? 1 : 0;
  const hillSide = 0.82 + Math.sin(lateral * 0.115 + hillBlock * 1.9) * 0.34;
  const tallHill =
    hillActive *
    hillPulse *
    smoothstep(8.5, CHUNK_WIDTH / 2, side) *
    hillSide *
    (9.5 + seeded(hillBlock, 134) * 12.5);
  const mountain = biomeInfluence(absoluteZ, "mountain");
  const mountainWave =
    0.78 +
    Math.sin(absoluteZ * 0.021 + lateral * 0.12) * 0.32 +
    Math.cos(absoluteZ * 0.013 - lateral * 0.07) * 0.22;
  const mountainRise = mountain * flank * mountainWave * (2.9 + seeded(Math.floor(absoluteZ / 90), 118) * 3.9);
  const tunnel = tunnelInfluence(absoluteZ);
  const tunnelShoulder = tunnel * smoothstep(2.7, 12.5, side) * (1 - smoothstep(23, 35, side)) * (2.8 + mountain * 1.9);
  let height =
    baseHeight * corridor -
    (1 - corridor) * 0.1 +
    occasionalRelief +
    longRoll +
    tallHill * (1 - tunnel * 0.72) +
    mountainRise +
    tunnelShoulder;
  const city = biomeInfluence(absoluteZ, "neonCity");
  if (city > 0) {
    const cityShape = CINEMATIC_MODE && lateral > 0 ? city * 0.12 : city;
    const cityTexture = Math.sin(absoluteZ * 0.13 + lateral * 0.21) * 0.06 + Math.cos(lateral * 0.42) * 0.05;
    const cityGrade = cityTexture * trackBlend + ridge * 0.16;
    height = THREE.MathUtils.lerp(height, cityGrade, cityShape * 0.88);
  }
  const bridge = bridgeInfluence(absoluteZ);

  if (bridge.event && bridge.amount > 0) {
    const ravineWidth = bridge.event.width;
    const ravineCore = 1 - smoothstep(ravineWidth, ravineWidth + 11, side);
    const bank = smoothstep(ravineWidth - 2.5, ravineWidth + 4.5, side) * (1 - smoothstep(ravineWidth + 4.5, ravineWidth + 17, side));
    const carvedTexture = 0.82 + Math.sin(absoluteZ * 0.21 + lateral * 0.28) * 0.12 + Math.cos(lateral * 0.43) * 0.08;
    height += bridge.amount * bank * (1.1 + bridge.event.depth * 0.18);
    height -= bridge.amount * ravineCore * bridge.event.depth * carvedTexture;
  }

  return { height, noiseA, ridge, trackBlend };
}

function terrainNormal(lateral, absoluteZ, chunkIndex) {
  const xStep = 0.85;
  const zStep = 0.85;
  const hLeft = terrainProfile(lateral - xStep, absoluteZ, chunkIndex).height;
  const hRight = terrainProfile(lateral + xStep, absoluteZ, chunkIndex).height;
  const hBack = terrainProfile(lateral, absoluteZ - zStep, chunkIndex).height;
  const hForward = terrainProfile(lateral, absoluteZ + zStep, chunkIndex).height;
  const dx = (hRight - hLeft) / (xStep * 2);
  const dz = (hForward - hBack) / (zStep * 2);
  const length = Math.hypot(dx, 1, dz);

  return {
    x: -dx / length,
    y: 1 / length,
    z: -dz / length
  };
}

function* buildTerrainGeometry(chunkIndex, biome) {
  const xSegments = 32;
  const zSegments = 36;
  const positions = [];
  const normals = [];
  const colors = [];
  const indices = [];
  const ground = new THREE.Color();
  const ground2 = new THREE.Color();
  const dark = new THREE.Color();

  for (let iz = 0; iz <= zSegments; iz += 1) {
    const z = -CHUNK_LENGTH / 2 + (iz / zSegments) * CHUNK_LENGTH;
    for (let ix = 0; ix <= xSegments; ix += 1) {
      const lateral = -CHUNK_WIDTH / 2 + (ix / xSegments) * CHUNK_WIDTH;
      const absoluteZ = chunkIndex * CHUNK_LENGTH + CHUNK_LENGTH / 2 + z;
      const worldX = trackCenterX(absoluteZ) + lateral;
      const profile = terrainProfile(lateral, absoluteZ, chunkIndex);
      positions.push(worldX, profile.height, z);
      const normal = terrainNormal(lateral, absoluteZ, chunkIndex);
      normals.push(normal.x, normal.y, normal.z);

      const sample = biomeAt(absoluteZ);
      ground.set(sample.current.ground).lerp(tmpColorB.set(sample.next.ground), sample.mix);
      ground2.set(sample.current.ground2).lerp(tmpColorB.set(sample.next.ground2), sample.mix);
      dark.set(sample.current.dark).lerp(tmpColorB.set(sample.next.dark), sample.mix);
      const mix = THREE.MathUtils.clamp(0.48 + profile.noiseA * 0.16 + profile.ridge * 0.24, 0, 1);
      tmpColor.copy(ground).lerp(ground2, mix).lerp(dark, profile.ridge * 0.16);
      const mountain = biomeInfluence(absoluteZ, "mountain");
      if (mountain > 0) {
        const peakSnow = mountain * smoothstep(2.2, 6.8, profile.height) * smoothstep(10, CHUNK_WIDTH / 2, Math.abs(lateral));
        tmpColor.lerp(tmpColorB.set(0x6f7772), mountain * 0.32).lerp(tmpColorB.set(0xdce4df), peakSnow * 0.56);
      }
      const snow = biomeInfluence(absoluteZ, "snow");
      if (snow > 0) {
        tmpColor.lerp(tmpColorB.set(0xffffff), snow * (0.2 + (1 - profile.trackBlend) * 0.2));
      }
      const city = biomeInfluence(absoluteZ, "neonCity");
      if (city > 0) {
        const cityColorAmount =
          CINEMATIC_MODE && lateral > 0
            ? city * 0.08
            : CINEMATIC_MODE
              ? Math.min(1, city * 1.65)
              : city;
        const laneGlow = 1 - smoothstep(0.24, 0.95, Math.abs(Math.sin(lateral * 1.15 + absoluteZ * 0.04)));
        tmpColor
          .lerp(tmpColorB.set(0x121922), cityColorAmount * 0.68)
          .lerp(tmpColorB.set(0x273242), cityColorAmount * laneGlow * 0.12);
        if (CINEMATIC_MODE && lateral > 0) {
          const mountainNature = biomeInfluence(absoluteZ, "mountain");
          const natureAmount =
            Math.min(1, city * 1.7 + mountainNature * 0.42) *
            smoothstep(1.5, 16, lateral);
          tmpColor
            .lerp(tmpColorB.set(0x28583a), natureAmount * 0.68)
            .lerp(tmpColorB.set(0x183827), profile.ridge * natureAmount * 0.38);
        }
      }
      colors.push(tmpColor.r, tmpColor.g, tmpColor.b);
    }
    if (iz % 3 === 2) yield;
  }

  const row = xSegments + 1;
  for (let iz = 0; iz < zSegments; iz += 1) {
    for (let ix = 0; ix < xSegments; ix += 1) {
      const a = iz * row + ix;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  return geometry;
}

function terrainHeight(lateral, absoluteZ, chunkIndex) {
  return terrainProfile(lateral, absoluteZ, chunkIndex).height;
}

function* createTerrainChunk(chunkIndex) {
  const sample = biomeAt(chunkIndex * CHUNK_LENGTH + CHUNK_LENGTH / 2);
  const biome = sample.mix > 0.52 ? sample.next : sample.current;
  const group = new THREE.Group();
  group.userData.chunkIndex = chunkIndex;

  const terrainMaterial = new THREE.MeshLambertMaterial({
    vertexColors: true,
    flatShading: true
  });
  const terrainGeometry = yield* buildTerrainGeometry(chunkIndex, biome);
  const terrain = new THREE.Mesh(terrainGeometry, terrainMaterial);
  terrain.receiveShadow = true;
  terrain.userData.disposableGeometry = true;
  terrain.userData.disposableMaterial = true;
  group.add(terrain);

  const basePropCount = biome.id === "neonCity" ? 68 : biome.id === "wetland" ? 44 : biome.id === "mountain" ? 30 : 36;
  const chunkCityAmount = biomeInfluence(
    chunkIndex * CHUNK_LENGTH + CHUNK_LENGTH / 2,
    "neonCity"
  );
  const propCount =
    CINEMATIC_MODE && chunkCityAmount > 0.08
      ? 92
      : CINEMATIC_MODE
        ? Math.round(basePropCount * 1.38)
        : basePropCount;
  for (let i = 0; i < propCount; i += 1) {
    const side = seeded(chunkIndex, i * 9.1) > 0.5 ? 1 : -1;
    const z = -CHUNK_LENGTH / 2 + seeded(chunkIndex, i * 5.67) * CHUNK_LENGTH;
    const absoluteZ = chunkIndex * CHUNK_LENGTH + CHUNK_LENGTH / 2 + z;
    const cityAmount = biomeInfluence(absoluteZ, "neonCity");
    let propBiome = biome;

    if (CINEMATIC_MODE && cityAmount > 0.08) {
      propBiome =
        side < 0
          ? biomeById.get("neonCity")
          : biomeById.get("forest");
    }

    const isCityProp = propBiome.id === "neonCity";
    const lateral =
      isCityProp
        ? side * (6.4 + seeded(chunkIndex, i * 2.33) * 26.2)
        : side * (4.8 + seeded(chunkIndex, i * 2.33) * 28.5);
    const y = terrainHeight(lateral, absoluteZ, chunkIndex);
    const worldX = trackCenterX(absoluteZ) + lateral;
    const prop = createBiomeProp(propBiome, chunkIndex, i);
    prop.position.set(worldX, y, z);
    prop.rotation.y =
      isCityProp
        ? Math.round(seeded(chunkIndex, i * 4.12) * 3) * (Math.PI / 2)
        : seeded(chunkIndex, i * 4.12) * Math.PI * 2;
    const scale = isCityProp
      ? (CINEMATIC_MODE ? 0.86 : 0.72) + seeded(chunkIndex, i * 12.4) * (CINEMATIC_MODE ? 0.78 : 0.62)
      : (CINEMATIC_MODE ? 0.88 : 0.72) + seeded(chunkIndex, i * 12.4) * (CINEMATIC_MODE ? 1.82 : 1.55);
    prop.scale.setScalar(scale);
    group.add(prop);
    if (i % 6 === 5) yield;
  }

  if (biome.id === "wetland") {
    addWaterPatches(group, chunkIndex);
  }

  if (biome.id === "neonCity" || (CINEMATIC_MODE && biomeInfluence(chunkIndex * CHUNK_LENGTH + CHUNK_LENGTH / 2, "neonCity") > 0.2)) {
    addCityTracksideDetails(group, chunkIndex);
  }

  addTracksideDetails(group, chunkIndex);
  yield;
  addStationStops(group, chunkIndex);
  addStoryEvents(group, chunkIndex);
  yield;
  addBridgeStructures(group, chunkIndex);
  addBranchTracks(group, chunkIndex);
  addTunnelStructures(group, chunkIndex);
  yield;
  batchChunk(group);
  return group;
}

function batchChunk(group) {
  // Bake immutable child transforms once. Each repeated geometry/material needs one draw call.
  group.updateMatrixWorld(true);
  const batches = new Map();
  const singles = [];
  group.traverse((mesh) => {
    if (!mesh.isMesh) return;
    if (mesh.userData.disposableGeometry || mesh.userData.disposableMaterial ||
        (mesh.material.transparent && mesh.material.blending !== THREE.AdditiveBlending)) {
      singles.push(mesh);
      return;
    }
    const key = `${mesh.geometry.id}:${mesh.material.id}:${mesh.castShadow}:${mesh.receiveShadow}:${mesh.renderOrder}`;
    if (!batches.has(key)) batches.set(key, []);
    batches.get(key).push(mesh);
  });
  group.clear();
  for (const meshes of batches.values()) {
    if (meshes.length === 1) { singles.push(meshes[0]); continue; }
    const first = meshes[0];
    const batch = new THREE.InstancedMesh(first.geometry, first.material, meshes.length);
    meshes.forEach((mesh, index) => batch.setMatrixAt(index, mesh.matrixWorld));
    batch.castShadow = first.castShadow;
    batch.receiveShadow = first.receiveShadow;
    batch.renderOrder = first.renderOrder;
    batch.computeBoundingSphere();
    batch.matrixAutoUpdate = false;
    batch.userData.originalCastShadow = batch.castShadow;
    group.add(batch);
  }
  for (const mesh of singles) {
    mesh.matrix.copy(mesh.matrixWorld);
    mesh.matrixAutoUpdate = false;
    mesh.userData.originalCastShadow = mesh.castShadow;
    group.add(mesh);
  }
}

function disposeChunk(chunk) {
  chunk.traverse((child) => {
    if (child.isInstancedMesh) child.dispose();
    if (child.userData.disposableGeometry) child.geometry?.dispose();
    if (child.userData.disposableMaterial) child.material?.dispose();
  });
}

function scheduleChunkWork() {
  if (chunkPumpScheduled || chunkJobs.size === 0 || document.hidden || contextLost) return;
  chunkPumpScheduled = true;
  const run = () => {
    chunkPumpScheduled = false;
    if (document.hidden || contextLost) return;
    // A small, fixed work allowance prevents a new landscape monopolizing a frame.
    const deadline = performance.now() + (sceneReady ? 2 : 7);
    while (chunkJobs.size && performance.now() < deadline) {
      const [index, generator] = chunkJobs.entries().next().value;
      const result = generator.next();
      if (result.done) {
        chunkJobs.delete(index);
        chunks.set(index, result.value);
        world.add(result.value);
        renderRequested = true;
      }
    }
    scheduleChunkWork();
  };
  if ("requestIdleCallback" in window) window.requestIdleCallback(run, { timeout: 100 });
  else window.setTimeout(run, 8);
}

function neonMaterialFor(seed, offset = 0) {
  const roll = seeded(seed, offset);
  if (roll < 0.26) {
    return propMaterials.neonPink;
  }
  if (roll < 0.52) {
    return propMaterials.neonCyan;
  }
  if (roll < 0.76) {
    return propMaterials.neonAmber;
  }
  return propMaterials.neonGreen;
}

function windowMaterialFor(seed, offset = 0) {
  const roll = seeded(seed, offset);
  if (roll < 0.38) {
    return propMaterials.cityWindowCyan;
  }
  if (roll < 0.7) {
    return propMaterials.cityWindowPink;
  }
  return propMaterials.cityWindowAmber;
}

function addCityWindowRows(group, width, depth, height, seed) {
  const rows = Math.min(10, Math.max(3, Math.floor(height / 1.7)));
  const frontZ = -depth * 0.5 - 0.018;
  const backZ = depth * 0.5 + 0.018;
  const stripWidth = Math.max(0.22, width * (0.48 + seeded(seed, 61) * 0.3));

  for (let row = 0; row < rows; row += 1) {
    if (seeded(seed + row, 62) < 0.18) {
      continue;
    }

    const y = 0.95 + row * (height - 1.5) / rows;
    const material = windowMaterialFor(seed + row, 63);
    addBox(group, [stripWidth, 0.055, 0.028], [0, y, frontZ], material, false);

    if (seeded(seed + row, 64) > 0.42) {
      addBox(group, [stripWidth * 0.74, 0.045, 0.028], [0, y + 0.42, backZ], material, false);
    }
  }
}

function addNeonSignStack(group, width, depth, height, seed, side) {
  const signHeight = Math.min(height * (0.36 + seeded(seed, 71) * 0.28), 8.4);
  const signWidth = 0.42 + seeded(seed, 72) * 0.42;
  const signY = Math.max(2.0, height * (0.34 + seeded(seed, 73) * 0.32));
  const x = side * (width * 0.5 + 0.08);

  addNeonBox(group, [0.08, signHeight, signWidth], [x, signY, 0], seed, 74, { baseOpacity: 0.78, depth: 0.18, speed: 1.2 + seeded(seed, 741) * 1.5 });

  const glyphCount = 4 + Math.floor(seeded(seed, 76) * 5);
  for (let i = 0; i < glyphCount; i += 1) {
    const glyphY = signY - signHeight * 0.38 + (i / Math.max(1, glyphCount - 1)) * signHeight * 0.76;
    const glyphZ = (seeded(seed + i, 77) - 0.5) * signWidth * 0.42;
    addNeonBox(
      group,
      [0.105, 0.06 + seeded(seed + i, 78) * 0.06, signWidth * (0.32 + seeded(seed + i, 79) * 0.38)],
      [x + side * 0.035, glyphY, glyphZ],
      seed + i * 13,
      75,
      { baseOpacity: 0.92, depth: 0.34, speed: 2.2 + seeded(seed + i, 742) * 4.8, flicker: 0.16 }
    );
  }
}

function addCityRoofDetail(group, width, depth, height, seed) {
  if (seeded(seed, 81) > 0.58) {
    const antenna = new THREE.Mesh(shared.cityAntenna, materials.signalPost);
    antenna.position.set((seeded(seed, 82) - 0.5) * width * 0.42, height + 0.62, (seeded(seed, 83) - 0.5) * depth * 0.42);
    antenna.castShadow = true;
    group.add(antenna);
  }

  if (seeded(seed, 84) > 0.66) {
    const dish = new THREE.Mesh(shared.cityDish, propMaterials.citySkybridge);
    dish.position.set((seeded(seed, 85) - 0.5) * width * 0.5, height + 0.22, (seeded(seed, 86) - 0.5) * depth * 0.5);
    dish.rotation.x = Math.PI / 2.7;
    dish.rotation.z = seeded(seed, 87) * Math.PI * 2;
    dish.castShadow = true;
    group.add(dish);
  }
}

function buildCityTower(chunkIndex, propIndex, roll) {
  const group = new THREE.Group();
  const seed = chunkIndex * 131 + propIndex * 17;
  const isMegaTower = roll > 0.34;
  const width = isMegaTower ? 1.4 + seeded(seed, 11) * 2.2 : 1.0 + seeded(seed, 11) * 1.2;
  const depth = isMegaTower ? 1.4 + seeded(seed, 12) * 2.4 : 0.9 + seeded(seed, 12) * 1.0;
  const height = isMegaTower ? 7.5 + seeded(seed, 13) * 18 : 2.6 + seeded(seed, 13) * 5.2;
  const baseMaterial = seeded(seed, 14) > 0.42 ? propMaterials.cityTower : propMaterials.cityTowerDark;

  addBox(group, [width, height, depth], [0, height * 0.5, 0], baseMaterial);

  if (CINEMATIC_MODE) {
    const canopyCount = isMegaTower ? 3 : 2;
    for (let level = 0; level < canopyCount; level += 1) {
      const canopyY = height * (0.38 + level * (isMegaTower ? 0.22 : 0.3));
      const taper = 1 - level * 0.1;
      addBox(
        group,
        [width * 1.22 * taper, 0.1, depth * 1.2 * taper],
        [0, canopyY, 0],
        propMaterials.cityTowerDark
      );
    }
  }

  if (isMegaTower && seeded(seed, 15) > 0.5) {
    const capHeight = 1.2 + seeded(seed, 16) * 2.2;
    addBox(group, [width * 0.72, capHeight, depth * 0.74], [0, height + capHeight * 0.5, 0], propMaterials.cityGlass);
  }

  addCityWindowRows(group, width, depth, height, seed);
  if (seeded(seed, 17) > 0.24) {
    addNeonSignStack(group, width, depth, height, seed, seeded(seed, 18) > 0.5 ? 1 : -1);
  }
  if (seeded(seed, 19) > 0.62) {
    addNeonSignStack(group, width, depth, height, seed + 7, seeded(seed, 20) > 0.5 ? 1 : -1);
  }
  addCityRoofDetail(group, width, depth, height, seed);

  if (!isMegaTower && seeded(seed, 21) > 0.48) {
    addNeonBox(group, [width * 0.9, 0.1, depth * 1.06], [0, height + 0.12, 0], seed, 22, { baseOpacity: 0.7, depth: 0.2, speed: 1.4 });
  }

  return group;
}

function createBiomeProp(biome, chunkIndex, propIndex) {
  const group = new THREE.Group();
  const roll = seeded(chunkIndex, propIndex);

  if (biome.id === "forest") {
    const trunk = new THREE.Mesh(shared.trunk, propMaterials.trunk);
    trunk.position.y = 0.54;
    trunk.castShadow = true;
    const leafA = new THREE.Mesh(shared.pineA, propMaterials.forestLeaf);
    leafA.position.y = 1.45;
    leafA.castShadow = true;
    const leafB = new THREE.Mesh(shared.pineB, propMaterials.forestLeaf);
    leafB.position.y = 2.08;
    leafB.castShadow = true;
    group.add(trunk, leafA, leafB);
  } else if (biome.id === "canyon") {
    if (roll < 0.58) {
      const stem = new THREE.Mesh(shared.cactusStem, propMaterials.cactus);
      stem.position.y = 0.78;
      stem.castShadow = true;
      const left = new THREE.Mesh(shared.cactusArm, propMaterials.cactus);
      left.position.set(-0.22, 1.12, 0);
      left.rotation.z = Math.PI / 2.5;
      left.castShadow = true;
      const right = new THREE.Mesh(shared.cactusArm, propMaterials.cactus);
      right.position.set(0.24, 0.96, 0);
      right.rotation.z = -Math.PI / 2.7;
      right.castShadow = true;
      group.add(stem, left, right);
    } else {
      const rock = new THREE.Mesh(shared.rock, propMaterials.rockWarm);
      rock.position.y = 0.3;
      rock.scale.set(1.4, 0.7, 1.0);
      rock.castShadow = true;
      group.add(rock);
    }
  } else if (biome.id === "snow") {
    if (roll < 0.45) {
      const trunk = new THREE.Mesh(shared.trunk, propMaterials.trunk);
      trunk.position.y = 0.45;
      trunk.scale.set(0.8, 0.8, 0.8);
      trunk.castShadow = true;
      const leaf = new THREE.Mesh(shared.pineA, propMaterials.snowLeaf);
      leaf.position.y = 1.28;
      leaf.castShadow = true;
      group.add(trunk, leaf);
    } else {
      const crystal = new THREE.Mesh(shared.crystal, propMaterials.ice);
      crystal.position.y = 0.48;
      crystal.castShadow = true;
      group.add(crystal);
    }
  } else if (biome.id === "neonCity") {
    return buildCityTower(chunkIndex, propIndex, roll);
  } else if (biome.id === "wetland") {
    for (let i = 0; i < 3; i += 1) {
      const reed = new THREE.Mesh(shared.reed, propMaterials.reed);
      reed.position.set((seeded(propIndex, i) - 0.5) * 0.62, 0.62, (seeded(propIndex, i + 3) - 0.5) * 0.62);
      reed.rotation.z = (seeded(propIndex, i + 5) - 0.5) * 0.24;
      reed.castShadow = true;
      group.add(reed);
    }
  } else if (biome.id === "mountain") {
    if (roll < 0.5) {
      const rock = new THREE.Mesh(shared.rock, propMaterials.mountainRock);
      rock.position.y = 0.42;
      rock.scale.set(1.65, 0.9, 1.25);
      rock.castShadow = true;
      group.add(rock);
    } else if (roll < 0.82) {
      const trunk = new THREE.Mesh(shared.trunk, propMaterials.trunk);
      trunk.position.y = 0.44;
      trunk.scale.set(0.82, 0.82, 0.82);
      trunk.castShadow = true;
      const leaf = new THREE.Mesh(shared.pineA, propMaterials.mountainPine);
      leaf.position.y = 1.27;
      leaf.castShadow = true;
      group.add(trunk, leaf);
    } else {
      const snow = new THREE.Mesh(shared.rock, propMaterials.mountainSnow);
      snow.position.y = 0.28;
      snow.scale.set(1.15, 0.38, 0.92);
      snow.castShadow = true;
      group.add(snow);
    }
  } else {
    if (roll < 0.7) {
      const grass = new THREE.Mesh(shared.grass, propMaterials.prairieGrass);
      grass.position.y = 0.3;
      grass.castShadow = true;
      group.add(grass);
    } else {
      const rock = new THREE.Mesh(shared.rock, propMaterials.rockCool);
      rock.position.y = 0.24;
      rock.scale.set(1.0, 0.45, 0.78);
      rock.castShadow = true;
      group.add(rock);
    }
  }

  return group;
}

function addWaterPatches(group, chunkIndex) {
  for (let i = 0; i < 3; i += 1) {
    const side = seeded(chunkIndex, i + 20) > 0.5 ? 1 : -1;
    const lateral = side * (8 + seeded(chunkIndex, i + 22) * 18);
    const z = -CHUNK_LENGTH / 2 + seeded(chunkIndex, i + 24) * CHUNK_LENGTH;
    const absoluteZ = chunkIndex * CHUNK_LENGTH + CHUNK_LENGTH / 2 + z;
    const y = terrainHeight(lateral, absoluteZ, chunkIndex) + 0.035;
    const worldX = trackCenterX(absoluteZ) + lateral;
    const water = new THREE.Mesh(new THREE.CircleGeometry(2.2 + seeded(chunkIndex, i + 26) * 2.4, 22), materials.water);
    water.rotation.x = -Math.PI / 2;
    water.scale.z = 0.45 + seeded(chunkIndex, i + 28) * 0.55;
    water.position.set(worldX, y, z);
    water.receiveShadow = true;
    water.userData.disposableGeometry = true;
    group.add(water);
  }
}

function pathPointWithLateral(worldZ, lateral) {
  const yaw = trackTangentAngle(worldZ);
  return {
    x: trackCenterX(worldZ) + lateral * Math.cos(yaw),
    z: worldZ - lateral * Math.sin(yaw),
    yaw
  };
}

function addPathBox(group, chunkCenterZ, worldZ, lateral, y, size, material, cast = true) {
  const point = pathPointWithLateral(worldZ, lateral);
  const mesh = new THREE.Mesh(shared.box, material);
  mesh.scale.set(size[0], size[1], size[2]);
  mesh.position.set(point.x, y, point.z - chunkCenterZ);
  mesh.rotation.y = point.yaw;
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

function addPathNeonBox(group, chunkCenterZ, worldZ, lateral, y, size, seed, offset = 0, options = {}) {
  const material = makeAnimatedNeonMaterial(seed, offset, options.baseOpacity ?? 0.9);
  const mesh = addPathBox(group, chunkCenterZ, worldZ, lateral, y, size, material, false);
  return registerAnimatedNeon(mesh, seed + offset * 11, options);
}

function addCityPuddle(group, chunkCenterZ, worldZ, lateral, y, seed, scale = 1) {
  const point = pathPointWithLateral(worldZ, lateral);
  const material = materials.cityPuddle.clone();
  material.opacity = 0.38 + seeded(seed, 721) * 0.24;
  const puddle = new THREE.Mesh(shared.puddle, material);
  puddle.position.set(point.x, y + 0.018, point.z - chunkCenterZ);
  puddle.rotation.x = -Math.PI / 2;
  puddle.rotation.z = point.yaw + (seeded(seed, 722) - 0.5) * 0.45;
  puddle.scale.set(0.82 * scale + seeded(seed, 723) * 1.2 * scale, 0.32 * scale + seeded(seed, 724) * 0.64 * scale, 1);
  puddle.userData.disposableGeometry = false;
  puddle.userData.disposableMaterial = true;
  puddle.receiveShadow = true;
  group.add(puddle);

  const reflection = addPathNeonBox(
    group,
    chunkCenterZ,
    worldZ + (seeded(seed, 725) - 0.5) * 0.7,
    lateral + (seeded(seed, 726) - 0.5) * 0.5,
    y + 0.04,
    [0.55 + seeded(seed, 727) * 1.35, 0.012, 0.08 + seeded(seed, 728) * 0.18],
    seed,
    729,
    { baseOpacity: 0.28 + seeded(seed, 730) * 0.18, depth: 0.28, speed: 1.1 + seeded(seed, 731) * 1.2, flicker: 0.03, renderOrder: 1 }
  );
  reflection.scale.z *= 1.4;
  return puddle;
}

function addPathMesh(group, geometry, material, chunkCenterZ, worldZ, lateral, y, scale, yawOffset = 0, cast = true) {
  const point = pathPointWithLateral(worldZ, lateral);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.scale.set(scale[0], scale[1], scale[2]);
  mesh.position.set(point.x, y, point.z - chunkCenterZ);
  mesh.rotation.y = point.yaw + yawOffset;
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

function addTinyPerson(group, chunkIndex, worldZ, lateral, coatMaterial, poseSeed = 0, options = {}) {
  const chunkCenterZ = chunkIndex * CHUNK_LENGTH + CHUNK_LENGTH / 2;
  const groundY = options.groundY ?? terrainHeight(lateral, worldZ, chunkIndex);
  const facing = options.facing ?? (lateral >= 0 ? -1 : 1);
  const headTurn = (seeded(poseSeed, 51) - 0.5) * 0.28;
  const wave = options.wave ? 0.62 : (seeded(poseSeed, 52) - 0.5) * 0.3;

  addPathBox(group, chunkCenterZ, worldZ, lateral, groundY + 0.18, [0.16, 0.36, 0.12], materials.driverPants);
  addPathBox(group, chunkCenterZ, worldZ, lateral, groundY + 0.5, [0.24, 0.38, 0.16], coatMaterial);

  const head = addPathMesh(group, shared.driverHead, materials.driverSkin, chunkCenterZ, worldZ, lateral, groundY + 0.79, [0.64, 0.64, 0.64], 0, true);
  head.rotation.y += headTurn;

  const hatMaterial = options.worker ? materials.workerVest : materials.driverHat;
  addPathMesh(group, shared.driverHat, hatMaterial, chunkCenterZ, worldZ, lateral, groundY + 0.93, [0.62, 0.52, 0.62], 0, true);

  const arm = addPathBox(group, chunkCenterZ, worldZ, lateral + facing * 0.19, groundY + 0.55, [0.07, 0.26, 0.07], coatMaterial);
  arm.rotation.z += facing * (0.36 + wave);

  if (options.bag) {
    addMailBag(group, chunkIndex, worldZ + 0.16, lateral - facing * 0.22, groundY, 0.72);
  }

  return head;
}

function addMailBag(group, chunkIndex, worldZ, lateral, groundY, scale = 1) {
  const chunkCenterZ = chunkIndex * CHUNK_LENGTH + CHUNK_LENGTH / 2;
  const bag = addPathMesh(group, shared.mailBag, materials.mailBag, chunkCenterZ, worldZ, lateral, groundY + 0.15 * scale, [scale, scale * 0.7, scale * 0.88], 0, true);
  bag.rotation.x += 0.18;
  bag.rotation.z += seeded(worldZ, lateral) * 0.9 - 0.45;
  return bag;
}

function addTracksideCrate(group, chunkIndex, worldZ, lateral, groundY, material = materials.platform) {
  const chunkCenterZ = chunkIndex * CHUNK_LENGTH + CHUNK_LENGTH / 2;
  addPathBox(group, chunkCenterZ, worldZ, lateral, groundY + 0.14, [0.42, 0.28, 0.34], material);
  addPathBox(group, chunkCenterZ, worldZ + 0.28, lateral + 0.16, groundY + 0.38, [0.34, 0.22, 0.28], material);
}

function addCityTracksideDetails(group, chunkIndex) {
  const chunkCenterZ = chunkIndex * CHUNK_LENGTH + CHUNK_LENGTH / 2;
  const chunkStart = chunkIndex * CHUNK_LENGTH;
  const chunkEnd = chunkStart + CHUNK_LENGTH;
  const cityStep = 6.2;
  const start = Math.ceil(chunkStart / cityStep) * cityStep;
  const citySides = CINEMATIC_MODE ? [-1] : [-1, 1];

  for (let worldZ = start; worldZ <= chunkEnd; worldZ += cityStep) {
    if (biomeInfluence(worldZ, "neonCity") < 0.34) {
      continue;
    }

    citySides.forEach((side) => {
      const roadLateral = side * 4.92;
      const roadY = terrainHeight(roadLateral, worldZ, chunkIndex);
      addPathBox(group, chunkCenterZ, worldZ, roadLateral, roadY + 0.035, [2.5, 0.055, cityStep * 0.92], materials.cityAsphalt, false);

      const curbLateral = side * 3.44;
      const curbY = terrainHeight(curbLateral, worldZ, chunkIndex);
      addPathNeonBox(group, chunkCenterZ, worldZ, curbLateral, curbY + 0.105, [0.08, 0.055, cityStep * 0.78], worldZ + side * 17, side > 0 ? 2 : 3, {
        baseOpacity: 0.7,
        depth: 0.16,
        speed: 1.2,
        flicker: 0.02,
        renderOrder: 1
      });

      if (Math.floor(worldZ / 12.4) !== Math.floor((worldZ - cityStep) / 12.4)) {
        addCityPuddle(group, chunkCenterZ, worldZ + seeded(worldZ, side + 701) * 1.8, side * (4.4 + seeded(worldZ, side + 702) * 2.2), roadY, worldZ + side * 31, 0.9);
      }
    });

    if (Math.floor(worldZ / 18.6) !== Math.floor((worldZ - cityStep) / 18.6)) {
      citySides.forEach((side) => {
        const poleLateral = side * 3.9;
        const poleY = terrainHeight(poleLateral, worldZ, chunkIndex);
        addPathBox(group, chunkCenterZ, worldZ, poleLateral, poleY + 1.2, [0.08, 2.4, 0.08], materials.signalPost);
        addPathNeonBox(group, chunkCenterZ, worldZ + 0.08, poleLateral - side * 0.44, poleY + 2.28, [0.82, 0.08, 0.08], worldZ + side * 53, side > 0 ? 4 : 5, {
          baseOpacity: 0.86,
          depth: 0.24,
          speed: 2.8,
          flicker: 0.05
        });

        addPathNeonBox(group, chunkCenterZ, worldZ + 0.72, side * 4.65, poleY + 1.58, [0.12, 1.22, 0.72], worldZ + side * 67, side, {
          baseOpacity: 0.78,
          depth: 0.22,
          speed: 1.6,
          flicker: 0.08
        });
        for (let glyph = 0; glyph < 3; glyph += 1) {
          addPathNeonBox(
            group,
            chunkCenterZ,
            worldZ + 0.72 + glyph * 0.045,
            side * 4.59,
            poleY + 1.22 + glyph * 0.28,
            [0.14, 0.045, 0.38 - glyph * 0.06],
            worldZ + side * 79 + glyph * 11,
            glyph % 2 === 0 ? 6 : 7,
            { baseOpacity: 0.95, depth: 0.34, speed: 3.5 + glyph * 0.7, flicker: 0.18 }
          );
        }
      });
    }

    if (Math.floor(worldZ / 37.2) !== Math.floor((worldZ - cityStep) / 37.2)) {
      const bridgeY = 10.2 + seeded(worldZ, 501) * 3.2;
      addPathBox(group, chunkCenterZ, worldZ, -5.82, bridgeY * 0.5, [0.16, bridgeY, 0.18], materials.signalPost);
      addPathBox(group, chunkCenterZ, worldZ, 5.82, bridgeY * 0.5, [0.16, bridgeY, 0.18], materials.signalPost);
      addPathBox(group, chunkCenterZ, worldZ, 0, bridgeY, [11.8, 0.36, 1.22], propMaterials.citySkybridge);
      addPathNeonBox(group, chunkCenterZ, worldZ + 0.08, 0, bridgeY - 0.28, [9.4, 0.06, 0.08], worldZ, 502, {
        baseOpacity: 0.75,
        depth: 0.18,
        speed: 1.1,
        flicker: 0.04
      });
    }
  }
}

function addSignal(group, chunkIndex, event) {
  const chunkCenterZ = chunkIndex * CHUNK_LENGTH + CHUNK_LENGTH / 2;
  const lateral = event.side * 4.35;
  const baseY = terrainHeight(lateral, event.worldZ, chunkIndex);
  const lightMaterial = event.color === "red" ? materials.signalRed : event.color === "amber" ? materials.signalAmber : materials.signalGreen;

  addPathBox(group, chunkCenterZ, event.worldZ, lateral, baseY + 1.12, [0.13, 2.24, 0.13], materials.signalPost);
  addPathBox(group, chunkCenterZ, event.worldZ, lateral - event.side * 0.28, baseY + 2.24, [0.64, 0.5, 0.18], materials.signalPost);
  addPathMesh(group, shared.signalLens, lightMaterial, chunkCenterZ, event.worldZ - 0.04, lateral - event.side * 0.44, baseY + 2.25, [1, 1, 0.55], 0, false);
  addPathBox(group, chunkCenterZ, event.worldZ + 0.18, lateral + event.side * 0.42, baseY + 1.28, [0.74, 0.42, 0.1], materials.signFace, false);
}

function addTracksideDetails(group, chunkIndex) {
  const chunkCenterZ = chunkIndex * CHUNK_LENGTH + CHUNK_LENGTH / 2;
  const chunkStart = chunkIndex * CHUNK_LENGTH;
  const chunkEnd = chunkStart + CHUNK_LENGTH;
  const firstPole = Math.ceil(chunkStart / TELEGRAPH_SPACING);
  const lastPole = Math.floor(chunkEnd / TELEGRAPH_SPACING);

  for (let poleIndex = firstPole; poleIndex <= lastPole; poleIndex += 1) {
    const worldZ = poleIndex * TELEGRAPH_SPACING;

    if (!isClearForWayside(worldZ)) {
      continue;
    }

    const side = tracksideSideAt(worldZ);
    const lateral = side * 6.2;
    const baseY = terrainHeight(lateral, worldZ, chunkIndex);
    addPathBox(group, chunkCenterZ, worldZ, lateral, baseY + 1.22, [0.11, 2.44, 0.11], materials.signalPost);
    addPathBox(group, chunkCenterZ, worldZ, lateral, baseY + 2.36, [1.04, 0.08, 0.08], materials.signalPost);

    const wireZ = worldZ + TELEGRAPH_SPACING * 0.5;
    if (wireZ <= chunkEnd && tracksideSideAt(wireZ) === side && isClearForWayside(wireZ)) {
      const wireY = terrainHeight(lateral, wireZ, chunkIndex) + 2.52;
      addPathBox(group, chunkCenterZ, wireZ, lateral, wireY, [0.035, 0.035, TELEGRAPH_SPACING * 0.82], materials.signalPost, false);
    }
  }

  const firstSignal = Math.floor((chunkStart - SIGNAL_PERIOD) / SIGNAL_PERIOD);
  const lastSignal = Math.floor((chunkEnd + SIGNAL_PERIOD) / SIGNAL_PERIOD);
  for (let signalIndex = firstSignal; signalIndex <= lastSignal; signalIndex += 1) {
    const event = signalEvent(signalIndex);

    if (event && event.worldZ >= chunkStart && event.worldZ <= chunkEnd) {
      addSignal(group, chunkIndex, event);
    }
  }
}

function addStationStop(group, chunkIndex, event) {
  const chunkCenterZ = chunkIndex * CHUNK_LENGTH + CHUNK_LENGTH / 2;
  const chunkStart = chunkCenterZ - CHUNK_LENGTH / 2;
  const chunkEnd = chunkCenterZ + CHUNK_LENGTH / 2;
  const start = Math.max(chunkStart, event.start);
  const end = Math.min(chunkEnd, event.start + event.length);
  const step = 4.6;

  for (let worldZ = start; worldZ <= end; worldZ += step) {
    const platformLateral = event.side * 4.15;
    const edgeLateral = event.side * 2.62;
    const baseY = terrainHeight(platformLateral, worldZ, chunkIndex);
    addPathBox(group, chunkCenterZ, worldZ, platformLateral, baseY + 0.18, [2.55, 0.28, 4.35], materials.platform);
    addPathBox(group, chunkCenterZ, worldZ, edgeLateral, baseY + 0.38, [0.12, 0.09, 4.25], materials.platformEdge, false);

    if (Math.floor((worldZ - event.start) / 13.8) !== Math.floor((worldZ - event.start - step) / 13.8)) {
      const lampLateral = event.side * 5.55;
      addPathBox(group, chunkCenterZ, worldZ, lampLateral, baseY + 1.16, [0.1, 2.18, 0.1], materials.signalPost);
      addPathMesh(group, shared.signalLens, materials.lampWarm, chunkCenterZ, worldZ, lampLateral, baseY + 2.34, [1.25, 1.25, 1.25], 0, false);
    }

    if (event.roof && worldZ > event.start + event.length * 0.18 && worldZ < event.start + event.length * 0.78) {
      addPathBox(group, chunkCenterZ, worldZ, event.side * 4.85, baseY + 2.48, [3.2, 0.16, 4.35], materials.stationRoof);
      if (Math.floor((worldZ - event.start) / 9.2) !== Math.floor((worldZ - event.start - step) / 9.2)) {
        addPathBox(group, chunkCenterZ, worldZ, event.side * 3.52, baseY + 1.35, [0.1, 2.1, 0.1], materials.signalPost);
        addPathBox(group, chunkCenterZ, worldZ, event.side * 6.05, baseY + 1.35, [0.1, 2.1, 0.1], materials.signalPost);
      }
    }
  }

  const centerZ = event.start + event.length * 0.52;
  if (centerZ >= chunkStart && centerZ <= chunkEnd) {
    const signLateral = event.side * 5.86;
    const baseY = terrainHeight(signLateral, centerZ, chunkIndex);
    addPathBox(group, chunkCenterZ, centerZ, signLateral, baseY + 1.55, [1.65, 0.48, 0.1], materials.signFace, false);
    addPathBox(group, chunkCenterZ, centerZ, signLateral, baseY + 1.25, [1.85, 0.08, 0.12], materials.signalPost);
  }

  const platformPeople = 2 + Math.floor(seeded(event.index, 347) * 3);
  for (let i = 0; i < platformPeople; i += 1) {
    const worldZ = event.start + event.length * (0.18 + i * 0.18 + seeded(event.index, i + 348) * 0.08);

    if (worldZ < chunkStart || worldZ > chunkEnd) {
      continue;
    }

    const lateral = event.side * (4.5 + seeded(event.index, i + 349) * 0.78);
    const baseY = terrainHeight(lateral, worldZ, chunkIndex) + 0.33;
    const coat = i % 2 === 0 ? materials.passengerCoat : materials.passengerCoatAlt;
    addTinyPerson(group, chunkIndex, worldZ, lateral, coat, event.index * 11 + i, {
      groundY: baseY,
      bag: seeded(event.index, i + 350) > 0.44,
      wave: i === 0 && seeded(event.index, 351) > 0.35
    });
  }

  const baggageZ = event.start + event.length * 0.74;
  if (baggageZ >= chunkStart && baggageZ <= chunkEnd) {
    const baggageLateral = event.side * 5.05;
    const groundY = terrainHeight(baggageLateral, baggageZ, chunkIndex) + 0.33;
    addMailBag(group, chunkIndex, baggageZ, baggageLateral, groundY, 0.92);
    addMailBag(group, chunkIndex, baggageZ + 0.42, baggageLateral + event.side * 0.34, groundY, 0.74);
    addTracksideCrate(group, chunkIndex, baggageZ - 0.45, baggageLateral - event.side * 0.2, groundY, materials.mailBag);
  }
}

function addStationStops(group, chunkIndex) {
  const chunkStart = chunkIndex * CHUNK_LENGTH;
  const chunkEnd = chunkStart + CHUNK_LENGTH;
  const firstStation = Math.floor((chunkStart - STATION_PERIOD) / STATION_PERIOD);
  const lastStation = Math.floor((chunkEnd + STATION_PERIOD) / STATION_PERIOD);

  for (let eventIndex = firstStation; eventIndex <= lastStation; eventIndex += 1) {
    const event = stationEvent(eventIndex);

    if (!event) {
      continue;
    }

    if (chunkEnd >= event.start && chunkStart <= event.start + event.length) {
      addStationStop(group, chunkIndex, event);
    }
  }
}

function addCrossingScene(group, chunkIndex, event) {
  const chunkCenterZ = chunkIndex * CHUNK_LENGTH + CHUNK_LENGTH / 2;
  const baseY = terrainHeight(0, event.worldZ, chunkIndex);
  addPathBox(group, chunkCenterZ, event.worldZ, 0, baseY + 0.035, [15.5, 0.055, 3.15], materials.roadDust, false);
  addPathBox(group, chunkCenterZ, event.worldZ - 2.45, 0, baseY + 0.07, [3.6, 0.07, 0.28], materials.platformEdge, false);
  addPathBox(group, chunkCenterZ, event.worldZ + 2.45, 0, baseY + 0.07, [3.6, 0.07, 0.28], materials.platformEdge, false);

  [-1, 1].forEach((side) => {
    const lateral = side * 5.35;
    const groundY = terrainHeight(lateral, event.worldZ, chunkIndex);
    addPathBox(group, chunkCenterZ, event.worldZ, lateral, groundY + 0.82, [0.12, 1.64, 0.12], materials.signalPost);
    addPathMesh(group, shared.signalLens, materials.signalRed, chunkCenterZ, event.worldZ - 0.05, lateral - side * 0.28, groundY + 1.55, [0.86, 0.86, 0.65], 0, false);

    const gate = addPathBox(group, chunkCenterZ, event.worldZ + 0.1, lateral - side * 1.1, groundY + 1.18, [2.25, 0.08, 0.08], materials.signFace, false);
    gate.rotation.z += side * 0.12;

    const crossA = addPathBox(group, chunkCenterZ, event.worldZ - 0.48, lateral, groundY + 2.0, [0.86, 0.08, 0.08], materials.signFace, false);
    const crossB = addPathBox(group, chunkCenterZ, event.worldZ - 0.48, lateral, groundY + 2.0, [0.86, 0.08, 0.08], materials.signFace, false);
    crossA.rotation.z += 0.72;
    crossB.rotation.z -= 0.72;
  });
}

function addWorkCrewScene(group, chunkIndex, event) {
  const side = event.side;
  const crewZ = event.worldZ;
  const lateralA = side * 6.05;
  const lateralB = side * 7.08;
  const groundA = terrainHeight(lateralA, crewZ, chunkIndex);
  const groundB = terrainHeight(lateralB, crewZ + 1.2, chunkIndex);

  addTinyPerson(group, chunkIndex, crewZ, lateralA, materials.workerVest, event.index * 17 + 1, { groundY: groundA, worker: true, wave: true });
  addTinyPerson(group, chunkIndex, crewZ + 1.2, lateralB, materials.driverJacket, event.index * 17 + 2, { groundY: groundB, worker: true });
  addTracksideCrate(group, chunkIndex, crewZ - 1.1, side * 6.62, terrainHeight(side * 6.62, crewZ - 1.1, chunkIndex), materials.bridgeWood);

  for (let i = 0; i < 3; i += 1) {
    const coneZ = crewZ - 2.6 + i * 2.1;
    const coneLateral = side * (3.2 + i * 0.16);
    const coneY = terrainHeight(coneLateral, coneZ, chunkIndex) + 0.25;
    addPathMesh(group, shared.crystal, materials.workerVest, chunkIndex * CHUNK_LENGTH + CHUNK_LENGTH / 2, coneZ, coneLateral, coneY, [0.42, 0.56, 0.42], 0, true);
  }

  const signZ = crewZ + 3.3;
  const signLateral = side * 4.62;
  const signY = terrainHeight(signLateral, signZ, chunkIndex);
  addPathBox(group, chunkIndex * CHUNK_LENGTH + CHUNK_LENGTH / 2, signZ, signLateral, signY + 0.9, [0.1, 1.4, 0.1], materials.signalPost);
  addPathBox(group, chunkIndex * CHUNK_LENGTH + CHUNK_LENGTH / 2, signZ, signLateral - side * 0.12, signY + 1.62, [0.72, 0.44, 0.08], materials.signFace, false);
}

function addMailPickupScene(group, chunkIndex, event) {
  const chunkCenterZ = chunkIndex * CHUNK_LENGTH + CHUNK_LENGTH / 2;
  const side = event.side;
  const lateral = side * 5.25;
  const groundY = terrainHeight(lateral, event.worldZ, chunkIndex);
  addPathBox(group, chunkCenterZ, event.worldZ, lateral, groundY + 0.98, [0.1, 1.96, 0.1], materials.signalPost);
  addPathBox(group, chunkCenterZ, event.worldZ + 0.1, lateral - side * 0.45, groundY + 1.82, [0.9, 0.08, 0.08], materials.signalPost);
  addPathMesh(group, shared.mailBag, materials.mailBag, chunkCenterZ, event.worldZ - 0.18, lateral - side * 0.85, groundY + 1.48, [0.62, 0.52, 0.62], 0, true);
  addMailBag(group, chunkIndex, event.worldZ + 0.72, lateral + side * 0.4, groundY, 0.86);
  addMailBag(group, chunkIndex, event.worldZ + 1.18, lateral + side * 0.74, groundY, 0.72);
  addTinyPerson(group, chunkIndex, event.worldZ + 2.2, lateral + side * 0.95, materials.passengerCoatAlt, event.index * 23, {
    groundY,
    bag: true,
    wave: true
  });
}

function addStoryEvents(group, chunkIndex) {
  const chunkStart = chunkIndex * CHUNK_LENGTH;
  const chunkEnd = chunkStart + CHUNK_LENGTH;
  const firstEvent = Math.floor((chunkStart - STORY_PERIOD) / STORY_PERIOD);
  const lastEvent = Math.floor((chunkEnd + STORY_PERIOD) / STORY_PERIOD);

  for (let eventIndex = firstEvent; eventIndex <= lastEvent; eventIndex += 1) {
    const event = storyEvent(eventIndex);

    if (!event || event.worldZ < chunkStart - event.length || event.worldZ > chunkEnd + event.length) {
      continue;
    }

    if (event.kind === "crossing") {
      addCrossingScene(group, chunkIndex, event);
    } else if (event.kind === "workCrew") {
      addWorkCrewScene(group, chunkIndex, event);
    } else {
      addMailPickupScene(group, chunkIndex, event);
    }
  }
}

function addBridgeTrackStructure(group, chunkIndex, event) {
  const chunkCenterZ = chunkIndex * CHUNK_LENGTH + CHUNK_LENGTH / 2;
  const chunkStart = chunkCenterZ - CHUNK_LENGTH / 2;
  const chunkEnd = chunkCenterZ + CHUNK_LENGTH / 2;
  const start = Math.max(chunkStart, event.start);
  const end = Math.min(chunkEnd, event.start + event.length);
  const step = 2.35;

  for (let worldZ = start; worldZ <= end; worldZ += step) {
    const amount = bridgePulse(event, worldZ);

    if (amount <= 0.02) {
      continue;
    }

    addPathMesh(group, shared.bridgeBeam, materials.bridgeSteel, chunkCenterZ, worldZ, -1.42, -0.16, [1, 1, 1.46]);
    addPathMesh(group, shared.bridgeBeam, materials.bridgeSteel, chunkCenterZ, worldZ, 1.42, -0.16, [1, 1, 1.46]);
    addPathMesh(group, shared.bridgeTie, materials.bridgeWood, chunkCenterZ, worldZ, 0, 0.09, [1, 1, 1], 0, false);
    addPathBox(group, chunkCenterZ, worldZ, -2.05, -0.02, [0.16, 0.12, 1.9], materials.bridgeSteel);
    addPathBox(group, chunkCenterZ, worldZ, 2.05, -0.02, [0.16, 0.12, 1.9], materials.bridgeSteel);
    addPathBox(group, chunkCenterZ, worldZ, -2.24, 1.02, [0.14, 0.12, 1.95], materials.bridgeSteel);
    addPathBox(group, chunkCenterZ, worldZ, 2.24, 1.02, [0.14, 0.12, 1.95], materials.bridgeSteel);

    const postStep = 4.7;
    if (Math.floor((worldZ - event.start) / postStep) !== Math.floor((worldZ - event.start - step) / postStep)) {
      addPathBox(group, chunkCenterZ, worldZ, -2.24, 0.5, [0.16, 0.96, 0.16], materials.bridgeSteel);
      addPathBox(group, chunkCenterZ, worldZ, 2.24, 0.5, [0.16, 0.96, 0.16], materials.bridgeSteel);
      addPathBox(group, chunkCenterZ, worldZ, -2.24, 0.56, [0.13, 0.12, 1.25], materials.bridgeSteel);
      addPathBox(group, chunkCenterZ, worldZ, 2.24, 0.56, [0.13, 0.12, 1.25], materials.bridgeSteel);
    }

    const pierStep = 10.5;
    if (Math.floor((worldZ - event.start) / pierStep) !== Math.floor((worldZ - event.start - step) / pierStep)) {
      const pierHeight = event.depth * 0.92 + 1.4;
      const pierY = -0.42 - pierHeight * 0.5;
      addPathMesh(group, shared.bridgePier, materials.bridgeSteel, chunkCenterZ, worldZ, -1.72, pierY, [1, pierHeight, 1]);
      addPathMesh(group, shared.bridgePier, materials.bridgeSteel, chunkCenterZ, worldZ, 1.72, pierY, [1, pierHeight, 1]);
      addPathMesh(group, shared.bridgeCross, materials.bridgeSteel, chunkCenterZ, worldZ, 0, -1.18, [1, 1, 1.72], Math.PI / 2);
      addPathMesh(group, shared.bridgeCross, materials.bridgeSteel, chunkCenterZ, worldZ + 0.45, 0, -1.82, [1, 1, 1.46], Math.PI / 2);
    }

    if (event.water && Math.floor((worldZ - event.start) / 4.7) !== Math.floor((worldZ - event.start - step) / 4.7)) {
      addPathBox(group, chunkCenterZ, worldZ, 0, -event.depth * 0.78 - 0.08, [event.width * 1.2, 0.025, 4.2], materials.ravineWater, false);
    }
  }
}

function addBridgeStructures(group, chunkIndex) {
  const chunkStart = chunkIndex * CHUNK_LENGTH;
  const chunkEnd = chunkStart + CHUNK_LENGTH;
  const firstEvent = Math.floor((chunkStart - BRIDGE_PERIOD) / BRIDGE_PERIOD);
  const lastEvent = Math.floor((chunkEnd + BRIDGE_PERIOD) / BRIDGE_PERIOD);

  for (let eventIndex = firstEvent; eventIndex <= lastEvent; eventIndex += 1) {
    const event = bridgeEvent(eventIndex);

    if (!event) {
      continue;
    }

    if (chunkEnd >= event.start && chunkStart <= event.start + event.length) {
      addBridgeTrackStructure(group, chunkIndex, event);
    }
  }
}

function addTunnelPortal(group, chunkCenterZ, worldZ, facing) {
  addPathBox(group, chunkCenterZ, worldZ + facing * 0.08, 0, 1.48, [3.25, 2.6, 0.2], materials.tunnelDark, false);
  addPathBox(group, chunkCenterZ, worldZ, -2.35, 1.45, [0.92, 2.95, 0.9], propMaterials.mountainRock);
  addPathBox(group, chunkCenterZ, worldZ, 2.35, 1.45, [0.92, 2.95, 0.9], propMaterials.mountainRock);
  addPathBox(group, chunkCenterZ, worldZ, 0, 3.05, [5.5, 0.9, 0.95], propMaterials.mountainRock);
  addPathBox(group, chunkCenterZ, worldZ - facing * 1.2, -3.05, 1.25, [1.2, 2.2, 2.1], propMaterials.mountainRock);
  addPathBox(group, chunkCenterZ, worldZ - facing * 1.2, 3.05, 1.25, [1.2, 2.2, 2.1], propMaterials.mountainRock);
}

function addTunnelStructures(group, chunkIndex) {
  const chunkCenterZ = chunkIndex * CHUNK_LENGTH + CHUNK_LENGTH / 2;
  const chunkStart = chunkCenterZ - CHUNK_LENGTH / 2;
  const chunkEnd = chunkCenterZ + CHUNK_LENGTH / 2;
  const bounds = tunnelBoundsFor(chunkCenterZ);

  if (!bounds || chunkEnd < bounds.start - 18 || chunkStart > bounds.end + 18) {
    return;
  }

  const segmentStart = Math.max(chunkStart, bounds.start);
  const segmentEnd = Math.min(chunkEnd, bounds.end);

  for (let worldZ = segmentStart + 2.5; worldZ < segmentEnd; worldZ += 5) {
    addPathBox(group, chunkCenterZ, worldZ, -2.8, 1.55, [0.72, 3.1, 5.8], propMaterials.mountainRock);
    addPathBox(group, chunkCenterZ, worldZ, 2.8, 1.55, [0.72, 3.1, 5.8], propMaterials.mountainRock);
    if (Math.floor((worldZ - bounds.start) / 5) % 3 === 0) {
      addPathBox(group, chunkCenterZ, worldZ, 0, 3.12, [5.55, 0.82, 1.18], propMaterials.mountainRock);
    }
  }

  for (let worldZ = bounds.start + 20; worldZ < bounds.end - 12; worldZ += 24) {
    if (worldZ >= chunkStart && worldZ <= chunkEnd) {
      addPathBox(group, chunkCenterZ, worldZ, -2.05, 2.35, [0.14, 0.14, 0.18], materials.tunnelLamp, false);
      addPathBox(group, chunkCenterZ, worldZ, 2.05, 2.35, [0.14, 0.14, 0.18], materials.tunnelLamp, false);
    }
  }

  if (bounds.start >= chunkStart - 2 && bounds.start <= chunkEnd + 2) {
    addTunnelPortal(group, chunkCenterZ, bounds.start, -1);
  }

  if (bounds.end >= chunkStart - 2 && bounds.end <= chunkEnd + 2) {
    addTunnelPortal(group, chunkCenterZ, bounds.end, 1);
  }
}

function branchEvent(eventIndex) {
  if (eventIndex < 0 || seeded(eventIndex, 42) < 0.22) {
    return null;
  }

  const start = eventIndex * BRANCH_PERIOD + 82 + seeded(eventIndex, 43) * 54;

  if (tunnelInfluence(start + 32) > 0.05) {
    return null;
  }

  return {
    index: eventIndex,
    start,
    length: 58 + seeded(eventIndex, 44) * 30,
    side: seeded(eventIndex, 45) > 0.5 ? 1 : -1,
    spread: 10.5 + seeded(eventIndex, 46) * 6.5
  };
}

function branchOffsetAt(event, t) {
  return event.side * (smoothstep(0, 1, t) * event.spread + Math.sin(t * Math.PI) * 1.4);
}

function branchPointAt(event, t) {
  const clamped = THREE.MathUtils.clamp(t, 0, 1);
  const worldZ = event.start + clamped * event.length;
  return {
    x: trackCenterX(worldZ) + branchOffsetAt(event, clamped),
    z: worldZ
  };
}

function branchYawAt(event, t) {
  const before = branchPointAt(event, t - 0.015);
  const after = branchPointAt(event, t + 0.015);
  return Math.atan2(after.x - before.x, after.z - before.z);
}

function addBranchMesh(group, geometry, material, chunkCenterZ, x, y, worldZ, yaw, scale, cast = true) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.scale.set(scale[0], scale[1], scale[2]);
  mesh.position.set(x, y, worldZ - chunkCenterZ);
  mesh.rotation.y = yaw;
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  group.add(mesh);
}

function addBranchTrack(group, chunkIndex, event) {
  const chunkCenterZ = chunkIndex * CHUNK_LENGTH + CHUNK_LENGTH / 2;
  const chunkStart = chunkCenterZ - CHUNK_LENGTH / 2;
  const chunkEnd = chunkCenterZ + CHUNK_LENGTH / 2;
  const start = Math.max(chunkStart, event.start);
  const end = Math.min(chunkEnd, event.start + event.length);

  for (let worldZ = start; worldZ <= end; worldZ += TRACK_SEGMENT_SPACING) {
    const t = (worldZ - event.start) / event.length;
    const center = branchPointAt(event, t);
    const yaw = branchYawAt(event, t);
    const normalX = Math.cos(yaw);
    const normalZ = -Math.sin(yaw);

    addBranchMesh(group, shared.branchBallast, materials.ballast, chunkCenterZ, center.x, 0.04, center.z, yaw, [1, 1, 1], false);
    addBranchMesh(group, shared.branchRail, materials.rail, chunkCenterZ, center.x - 0.74 * normalX, 0.28, center.z - 0.74 * normalZ, yaw, [1, 1, 1]);
    addBranchMesh(group, shared.branchRail, materials.rail, chunkCenterZ, center.x + 0.74 * normalX, 0.28, center.z + 0.74 * normalZ, yaw, [1, 1, 1]);

    if (Math.floor((worldZ - event.start) / 1.35) !== Math.floor((worldZ - event.start - TRACK_SEGMENT_SPACING) / 1.35)) {
      addBranchMesh(group, shared.branchTie, materials.sleeper, chunkCenterZ, center.x, 0.16, center.z, yaw, [1, 1, 1]);
    }
  }
}

function addBranchTracks(group, chunkIndex) {
  const chunkStart = chunkIndex * CHUNK_LENGTH;
  const chunkEnd = chunkStart + CHUNK_LENGTH;
  const firstEvent = Math.floor((chunkStart - BRANCH_PERIOD) / BRANCH_PERIOD);
  const lastEvent = Math.floor((chunkEnd + BRANCH_PERIOD) / BRANCH_PERIOD);

  for (let eventIndex = firstEvent; eventIndex <= lastEvent; eventIndex += 1) {
    const event = branchEvent(eventIndex);

    if (!event) {
      continue;
    }

    if (chunkEnd >= event.start && chunkStart <= event.start + event.length) {
      addBranchTrack(group, chunkIndex, event);
    }
  }
}

function updateChunks(originX, viewAngle) {
  const minIndex = Math.floor((distance - TRACK_BACK) / CHUNK_LENGTH) - 1;
  const maxIndex = Math.floor((distance + TRACK_FRONT) / CHUNK_LENGTH) + 2;

  for (let index = minIndex; index <= maxIndex; index += 1) {
    if (!chunks.has(index) && !chunkJobs.has(index)) {
      chunkJobs.set(index, createTerrainChunk(index));
    }
  }
  scheduleChunkWork();

  for (const [index, chunk] of chunks) {
    if (index < minIndex - 1 || index > maxIndex + 1) {
      world.remove(chunk);
      disposeChunk(chunk);
      chunks.delete(index);
    } else {
      const chunkWorldZ = index * CHUNK_LENGTH + CHUNK_LENGTH / 2;
      const transformed = transformPathPoint(0, chunkWorldZ, originX, distance, viewAngle);
      chunk.position.set(transformed.x, 0, transformed.z);
      chunk.rotation.y = viewAngle;
      const nearEnoughForShadow = Math.abs(chunkWorldZ - distance) < 65;
      for (const mesh of chunk.children) {
        mesh.castShadow = mesh.userData.originalCastShadow && nearEnoughForShadow;
      }
    }
  }
}

function updateTrack(originX, viewAngle) {
  const anchor = Math.floor(distance / 27) * 27;
  const transformed = transformPathPoint(0, anchor, originX, distance, viewAngle);
  track.group.position.set(transformed.x, 0, transformed.z);
  track.group.rotation.y = viewAngle;
  if (track.anchor === anchor) return;
  track.anchor = anchor;
  const spacing = 1.05;
  const offset = positiveModulo(anchor, spacing);
  for (let i = 0; i < track.tieCount; i += 1) {
    const z = -TRACK_BACK + i * spacing - offset;
    const worldZ = anchor + z;
    const centerX = trackCenterX(worldZ);
    const yaw = trackTangentAngle(worldZ);
    composePathMatrix(centerX, 0.16, worldZ, yaw, 0, anchor, 0);
    track.ties.setMatrixAt(i, tmpMatrix);
  }
  track.ties.instanceMatrix.needsUpdate = true;

  const segmentOffset = positiveModulo(anchor, TRACK_SEGMENT_SPACING);
  for (let i = 0; i < track.segmentCount; i += 1) {
    const z = -TRACK_BACK + i * TRACK_SEGMENT_SPACING - segmentOffset;
    const worldZ = anchor + z;
    const centerX = trackCenterX(worldZ);
    const yaw = trackTangentAngle(worldZ);
    const normalX = Math.cos(yaw);
    const normalZ = -Math.sin(yaw);

    composePathMatrix(centerX, 0.02, worldZ, yaw, 0, anchor, 0);
    track.ballastSegments.setMatrixAt(i, tmpMatrix);

    const leftRailX = centerX - 0.86 * normalX;
    const leftRailZ = worldZ - 0.86 * normalZ;
    const rightRailX = centerX + 0.86 * normalX;
    const rightRailZ = worldZ + 0.86 * normalZ;
    composePathMatrix(leftRailX, 0.28, leftRailZ, yaw, 0, anchor, 0);
    track.railSegments.setMatrixAt(i * 2, tmpMatrix);
    composePathMatrix(rightRailX, 0.28, rightRailZ, yaw, 0, anchor, 0);
    track.railSegments.setMatrixAt(i * 2 + 1, tmpMatrix);
  }
  track.ballastSegments.instanceMatrix.needsUpdate = true;
  track.railSegments.instanceMatrix.needsUpdate = true;
}

function updateDistantSilhouettes(currentBiome, elapsed) {
  materials.silhouetteFar.color.copy(tmpColor.set(currentBiome.dark).lerp(currentBiome.fog, 0.58).lerp(nightSkyColor, lightingState.night * 0.66));
  materials.silhouetteNear.color.copy(tmpColor.set(currentBiome.accent).lerp(currentBiome.fog, 0.38).lerp(nightFogColor, lightingState.night * 0.52));
  silhouettes.group.position.x = Math.sin(distance * 0.0016) * 9.5 + Math.sin(distance * 0.0038) * 2.2;
  silhouettes.group.position.y = Math.sin(elapsed * 0.08) * 0.16;
}

function updateCloudLayer(currentBiome, elapsed) {
  materials.cloud.color.copy(tmpColor.set(0xf4f2e7).lerp(currentBiome.sky, 0.16).lerp(nightFogColor, lightingState.night * 0.58));
  materials.cloud.opacity = THREE.MathUtils.clamp(0.12 + lightingState.day * 0.31 + weather.intensity * 0.14, 0.08, 0.5);
  clouds.group.position.x = Math.sin(distance * 0.001 + elapsed * 0.025) * 12;
  clouds.group.position.z = Math.sin(distance * 0.0008 + elapsed * 0.018) * 5;

  clouds.group.children.forEach((cluster, index) => {
    cluster.position.x += Math.sin(elapsed * 0.02 + index) * 0.002 * cluster.userData.drift;
    cluster.position.z += Math.cos(elapsed * 0.018 + index * 0.7) * 0.0015 * cluster.userData.drift;
  });
}

function setShaderOpacity(mesh, opacity) {
  if (mesh.material?.uniforms?.uOpacity) {
    mesh.material.uniforms.uOpacity.value = opacity;
  } else if (mesh.material) {
    mesh.material.opacity = opacity;
  }
  mesh.visible = opacity > 0.004;
}

function updateAnimatedNeon(elapsed) {
  for (const material of neonMaterials.values()) {
    const phase = material.userData.phase;
    const wave = 0.5 + Math.sin(elapsed * (1.8 + phase * 0.25) + phase) * 0.5;
    const flicker = Math.sin(elapsed * 19 + phase) > 0.995 ? 0.24 : 0;
    material.opacity = 0.68 + wave * 0.28 - flicker;
  }
}

function updateFlyingTraffic(elapsed, originX, viewAngle) {
  const cityAmount = biomeInfluence(distance + 48, "neonCity");
  flyingTraffic.group.visible = cityAmount > 0.08;

  if (!flyingTraffic.group.visible) {
    return;
  }

  flyingTraffic.vehicles.forEach((vehicle, index) => {
    if (index >= (qualityLevel === 2 ? 26 : qualityLevel === 1 ? 16 : 8)) {
      vehicle.visible = false;
      return;
    }
    const flight = vehicle.userData.flight;
    const zAhead =
      index < 4
        ? 30 + index * 34 + Math.sin(elapsed * 0.44 + flight.phase) * 8
        : -42 + positiveModulo(flight.zOffset + elapsed * flight.forwardSpeed * 6.2, 220);
    let worldZ = distance + zAhead;
    let lateral;
    let directionOffset = 0;

    if (index < 4) {
      const phase = elapsed * (0.22 + index * 0.035) + flight.phase;
      lateral = index === 0 ? Math.sin(phase) * 4.2 : Math.sin(phase) * (12 + index * 3.2);
      directionOffset = Math.atan2(Math.cos(phase) * (4.4 + index), 4.2);
    } else if (flight.mode === "cross") {
      const phase = elapsed * flight.crossSpeed + flight.phase;
      lateral = Math.sin(phase) * flight.span;
      worldZ += Math.cos(phase * 0.7) * 10.5;
      directionOffset = Math.atan2(Math.cos(phase) * flight.span * flight.crossSpeed, 5.2);
    } else {
      const laneWave = Math.sin(elapsed * 0.34 + flight.phase);
      lateral = flight.side * (12 + seeded(index, 632) * 12 + laneWave * 2.8);
      directionOffset = laneWave * 0.08;
    }

    const worldX = trackCenterX(worldZ) + lateral;
    const transformed = transformPathPoint(worldX, worldZ, originX, distance, viewAngle);
    const flightHeight = index < 4 ? 6.2 + index * 1.35 : flight.height;
    vehicle.position.set(transformed.x, flightHeight + Math.sin(elapsed * 1.5 + flight.phase) * 0.35, transformed.z);
    vehicle.rotation.y = viewAngle + trackTangentAngle(worldZ) + directionOffset;
    vehicle.rotation.z = THREE.MathUtils.clamp(-directionOffset * 0.24, -0.22, 0.22);
    vehicle.scale.setScalar((index < 4 ? 1.85 : 0.9) + cityAmount * 0.22);
    vehicle.visible = transformed.z > -72 && transformed.z < 240;
  });
}

function updateAtmosphere(currentBiome, elapsed) {
  const cycle = dayNightAt(distance);
  const cityAmount = biomeInfluence(distance + 36, "neonCity");

  if (CINEMATIC_MODE) {
    const twilightBreath = 0.5 + Math.sin(distance * 0.0017) * 0.5;
    lightingState.day = 0.54 + twilightBreath * 0.08;
    lightingState.night = 0.66 + (1 - twilightBreath) * 0.1;
    lightingState.phase = cycle.phase;

    scene.background.setHex(0x111a29);
    scene.fog.color
      .copy(currentBiome.fog)
      .lerp(tmpColor.setHex(0x273548), 0.56 + cityAmount * 0.18);
    renderer.toneMappingExposure = 1.08 - cityAmount * 0.04;

    ambient.color.setHex(0xa9c7e3);
    ambient.groundColor.setHex(0x342d2b);
    ambient.intensity = 1.56 + cityAmount * 0.12;

    sun.color.setHex(0xffb06f);
    sun.intensity = 3.35;
    sun.position.set(-11, 9.5, -6);

    materials.stars.opacity = 0.38 + cityAmount * 0.18;
    materials.window.emissiveIntensity = 1.35;
    materials.tunnelLamp.emissiveIntensity = 2.2;
    materials.signalGreen.emissiveIntensity = 2.7;
    materials.signalAmber.emissiveIntensity = 2.65;
    materials.signalRed.emissiveIntensity = 2.8;
    materials.lampWarm.emissiveIntensity = 2.45;
    materials.rearLantern.emissiveIntensity = 3.25;
    propMaterials.cityWindowCyan.emissiveIntensity = 3.5 + cityAmount * 1.1;
    propMaterials.cityWindowPink.emissiveIntensity = 3.35 + cityAmount * 1.15;
    propMaterials.cityWindowAmber.emissiveIntensity = 2.75 + cityAmount * 0.9;

    bloomPass.enabled = true;
    bloomPass.threshold = THREE.MathUtils.lerp(0.62, 0.38, cityAmount);
    bloomPass.strength = THREE.MathUtils.clamp(
      0.28 + cityAmount * 0.48 + weather.intensity * 0.13,
      0.28,
      0.78
    );
    bloomPass.radius = 0.48 + cityAmount * 0.14;
    materials.ballast.color.lerp(trackBedColor.set(currentBiome.trackBed), 0.018);
    updateDistantSilhouettes(currentBiome, elapsed);
    updateCloudLayer(currentBiome, elapsed);
    return;
  }

  const skyNightBlend = Math.max(cycle.night * 0.88, cityAmount * 0.52 + cycle.night * 0.22);
  const fogNightBlend = Math.max(cycle.night * 0.74, cityAmount * 0.48 + cycle.night * 0.16);
  lightingState.day = cycle.day;
  lightingState.night = cycle.night;
  lightingState.phase = cycle.phase;

  scene.background.copy(currentBiome.sky).lerp(nightSkyColor, skyNightBlend);
  scene.fog.color.copy(currentBiome.fog).lerp(nightFogColor, fogNightBlend);
  renderer.toneMappingExposure = THREE.MathUtils.lerp(0.68, 1.04, cycle.day) - cityAmount * 0.12;

  ambient.color.copy(currentBiome.hemi).lerp(moonLightColor, cycle.night * 0.72);
  ambient.groundColor.set(currentBiome.trackBed).lerp(nightFogColor, cycle.night * 0.5);
  ambient.intensity = THREE.MathUtils.lerp(0.58, 2.35, cycle.day) * (1 - cityAmount * 0.28) + cityAmount * 0.34;

  sun.color.copy(sunLightColor).lerp(moonLightColor, cycle.night);
  sun.intensity = THREE.MathUtils.lerp(0.28, 4.4, cycle.day);
  const orbit = cycle.phase * Math.PI * 2;
  sun.position.x = Math.sin(orbit) * 12;
  sun.position.y = 5 + Math.cos(orbit) * 10;
  sun.position.z = -8 + Math.cos(elapsed * 0.05) * 2.5;

  materials.stars.opacity = Math.max(0, cycle.night - 0.18) * 0.86;
  materials.window.emissiveIntensity = 0.55 + cycle.night * 1.1;
  materials.tunnelLamp.emissiveIntensity = 1.45 + cycle.night * 0.9;
  materials.signalGreen.emissiveIntensity = 1.1 + cycle.night * 2.6;
  materials.signalAmber.emissiveIntensity = 1.05 + cycle.night * 2.5;
  materials.signalRed.emissiveIntensity = 1.08 + cycle.night * 2.7;
  materials.lampWarm.emissiveIntensity = 0.95 + cycle.night * 2.3;
  materials.rearLantern.emissiveIntensity = 1.2 + cycle.night * 3.1;
  propMaterials.cityWindowCyan.emissiveIntensity = 1.8 + cycle.night * 1.8 + cityAmount * 1.4;
  propMaterials.cityWindowPink.emissiveIntensity = 1.65 + cycle.night * 1.9 + cityAmount * 1.5;
  propMaterials.cityWindowAmber.emissiveIntensity = 1.4 + cycle.night * 1.4 + cityAmount * 1.0;
  bloomPass.enabled = qualityLevel > 0 && (cityAmount > 0.035 || cycle.night > 0.72);
  bloomPass.threshold = THREE.MathUtils.lerp(0.84, 0.48, cityAmount);
  bloomPass.strength = THREE.MathUtils.clamp(cityAmount * (0.42 + cycle.night * 0.34 + weather.intensity * 0.22) + cycle.night * 0.05, 0, 0.9);
  bloomPass.radius = 0.28 + cityAmount * 0.38;
  materials.ballast.color.lerp(trackBedColor.set(currentBiome.trackBed), 0.025);
  updateDistantSilhouettes(currentBiome, elapsed);
  updateCloudLayer(currentBiome, elapsed);
  if (journeySky) {
    journeySky.material.uniforms.uHorizon.value.copy(scene.fog.color);
    journeySky.material.uniforms.uZenith.value.copy(scene.background).multiplyScalar(0.68);
    journeySky.material.uniforms.uNight.value = Math.max(cycle.night, cityAmount * 0.75);
  }
}

function updateTrain(delta, elapsed) {
  train.group.position.x = Math.sin(distance * 0.035) * 0.045;
  train.group.position.y = 0.42 + Math.sin(elapsed * 8.2) * 0.018;
  train.group.rotation.z = Math.sin(elapsed * 6.1) * 0.005;
  train.wheelMeshes.forEach((wheel) => {
    wheel.rotation.x -= delta * TRAIN_SPEED * speedMultiplier * 2.55;
  });
  train.driver.head.rotation.y = Math.sin(elapsed * 1.35) * 0.12;
  train.driver.head.position.y = 2.66 + Math.sin(elapsed * 8.2 + 0.6) * 0.012;
  train.driver.wheel.rotation.z = Math.sin(distance * 0.055) * 0.28;
  train.driver.leftHand.position.y = 2.12 + Math.sin(elapsed * 8.2) * 0.01;
  train.driver.rightHand.position.y = 2.12 + Math.sin(elapsed * 8.2 + 1.4) * 0.01;

  const stationAmount = stationProximity(distance + 20);
  train.bell.rotation.z = Math.sin(elapsed * 13.2) * (0.02 + stationAmount * 0.11);
  train.guard.head.rotation.y = Math.sin(elapsed * 1.1 + 0.8) * 0.16;
  train.guard.wavingArm.rotation.z = -0.72 + Math.sin(elapsed * 3.1) * 0.32;
  train.guard.lantern.position.y = 1.05 + Math.sin(elapsed * 4.4 + 0.5) * 0.035;
  train.passengers.forEach((passenger, index) => {
    passenger.position.y = (index < 2 ? 1 : 1.03) + Math.sin(elapsed * 1.6 + index) * 0.01;
    passenger.rotation.y = Math.sin(elapsed * 0.8 + index * 0.7) * 0.11;
  });

  const nightPower = THREE.MathUtils.smoothstep(lightingState.night, 0.18, 0.86);
  const tunnelPower = tunnelInfluence(distance + 14) * 0.95;
  const cityPower = biomeInfluence(distance + 36, "neonCity") * 0.28;
  const lampFlicker = 1 + Math.sin(elapsed * 9.7) * 0.018 + Math.sin(elapsed * 21.3) * 0.011;
  const lampPower = THREE.MathUtils.clamp(Math.max(nightPower, tunnelPower, cityPower) * lampFlicker, 0, 1.15);
  train.headlamp.spot.intensity = 0.2 + lampPower * 17.5;
  train.headlamp.spot.angle = 0.24 + lampPower * 0.1;
  train.headlamp.aura.intensity = lampPower * 0.95;
  materials.headlampGlass.emissiveIntensity = 0.85 + lampPower * 3.2;
  train.headlamp.beam.visible = lampPower > 0.035;
  train.headlamp.beams.forEach((beam) => {
    setShaderOpacity(beam, lampPower * beam.userData.baseOpacity * (1 + weather.intensity * 0.32));
  });
  setShaderOpacity(train.headlamp.pool, lampPower * (0.22 + weather.intensity * 0.14));
  setShaderOpacity(train.headlamp.glow, lampPower * 0.16);
}

function updateSmoke(delta) {
  smoke.spawnTimer -= delta;
  while (smoke.spawnTimer <= 0) {
    spawnSmoke();
    smoke.spawnTimer += 0.13;
  }

  smoke.meshes.forEach((particle) => {
    if (!particle.mesh.visible) {
      return;
    }
    particle.age += delta;
    const t = particle.age / particle.life;
    if (t >= 1) {
      particle.mesh.visible = false;
      return;
    }
    particle.mesh.position.copy(particle.origin).addScaledVector(particle.velocity, particle.age);
    particle.mesh.position.x += Math.sin(distance * 0.08 + particle.age * 2.7) * 0.12;
    const scale = THREE.MathUtils.lerp(
      CINEMATIC_MODE ? 0.08 : 0.1,
      CINEMATIC_MODE ? 0.96 : 1.32,
      t
    );
    particle.mesh.scale.set(scale * (1.08 + t * 0.48), scale * (0.66 + t * 0.18), scale * (0.96 + t * 0.36));
    particle.mesh.rotation.y += delta * (0.18 + particle.velocity.x * 0.2);
    particle.mesh.material.opacity =
      smoothstep(0.02, 0.2, t) * (1 - t) * (CINEMATIC_MODE ? 0.12 : 0.18);
  });
}

function weatherAt(worldZ, biomeId) {
  const period = 300;
  const segment = Math.floor(worldZ / period);
  const local = positiveModulo(worldZ, period) / period;
  const pulse = smoothstep(0.08, 0.22, local) * (1 - smoothstep(0.72, 0.94, local));
  const active = segment === 0 || seeded(segment, 33) > 0.24;
  const intensity = active ? pulse * (0.48 + seeded(segment, 34) * 0.42) : 0;
  let kind = "rain";

  if (biomeId === "neonCity") {
    kind = "rain";
    return { kind, intensity: Math.max(intensity, 0.18 + pulse * 0.48) };
  }

  if (biomeId === "snow" || biomeId === "mountain") {
    kind = "snow";
  } else if (biomeId === "canyon" || biomeId === "prairie") {
    kind = "dust";
  }

  return { kind, intensity };
}

function updateRain(delta, elapsed, intensity) {
  materials.weatherRain.opacity = Math.min(0.52, intensity * 0.6);
  weather.rain.visible = intensity > 0.035;
  tmpQuaternion.setFromEuler(tmpEuler.set(0, 0, 0.22));

  for (let i = 0; i < weather.rainCount; i += 1) {
    const speed = 16 + seeded(i, 4) * 12;
    const x = (seeded(i, 1) - 0.5) * 68 + Math.sin(elapsed * 0.8 + i) * 0.2;
    const z = -34 + seeded(i, 2) * 172;
    const y = 2 + positiveModulo(seeded(i, 3) * 23 - elapsed * speed, 23);
    tmpPosition.set(x, y, z);
    tmpMatrix.compose(tmpPosition, tmpQuaternion, tmpScale);
    weather.rain.setMatrixAt(i, tmpMatrix);
  }

  weather.rain.instanceMatrix.needsUpdate = true;
}

function updatePointWeather(elapsed, intensity, kind) {
  const isSnow = kind === "snow";
  const points = isSnow ? weather.snow : weather.dust;
  const positions = isSnow ? weather.snowPositions : weather.dustPositions;
  const material = isSnow ? materials.weatherSnow : materials.weatherDust;

  material.opacity = isSnow ? Math.min(0.78, intensity * 0.86) : Math.min(0.42, intensity * 0.48);
  points.visible = intensity > 0.035;

  for (let i = 0; i < weather.pointCount; i += 1) {
    const index = i * 3;
    const drift = Math.sin(elapsed * (0.4 + seeded(i, 8) * 0.5) + i * 0.17);
    const baseX = (seeded(i, 5) - 0.5) * 72;
    const baseZ = -30 + seeded(i, 6) * 168;

    if (isSnow) {
      positions[index] = baseX + drift * 1.2;
      positions[index + 1] = 2 + positiveModulo(seeded(i, 7) * 22 - elapsed * (1.2 + seeded(i, 9) * 1.8), 22);
      positions[index + 2] = baseZ + Math.cos(elapsed * 0.32 + i) * 0.7;
    } else {
      const lowSwirl = Math.sin(elapsed * 1.1 + i * 0.31);
      positions[index] = baseX + lowSwirl * (1.4 + seeded(i, 10) * 1.6);
      positions[index + 1] = 0.38 + seeded(i, 11) * 4.2 + Math.max(0, drift) * 0.7;
      positions[index + 2] = baseZ + positiveModulo(elapsed * (3 + seeded(i, 12) * 3) + seeded(i, 13) * 28, 28) - 14;
    }
  }

  points.geometry.attributes.position.needsUpdate = true;
}

function updateWeather(delta, elapsed, currentBiome) {
  const target = weatherAt(distance + 44, currentBiome.id);
  weather.intensity = THREE.MathUtils.damp(weather.intensity, target.intensity, 2.3, delta);

  if (weather.intensity < 0.025 || target.intensity > 0.045) {
    weather.kind = target.kind;
  }

  weather.rain.visible = false;
  weather.snow.visible = false;
  weather.dust.visible = false;
  if (weather.intensity > 0.025 && weather.kind === "rain") {
    updateRain(delta, elapsed, weather.intensity);
  } else if (weather.intensity > 0.025 && (weather.kind === "snow" || weather.kind === "dust")) {
    updatePointWeather(elapsed, weather.intensity, weather.kind);
  }

  const baseFog = CINEMATIC_MODE ? 0.0082 : 0.0078;
  const nightFog = CINEMATIC_MODE ? lightingState.night * 0.0026 : lightingState.night * 0.0045;
  scene.fog.density =
    baseFog +
    nightFog +
    weather.intensity * (weather.kind === "dust" ? 0.006 : CINEMATIC_MODE ? 0.0028 : 0.0035);
}

function updateCamera() {
  const mobile = window.innerWidth < 720;
  camera.fov = CINEMATIC_MODE ? (mobile ? 60 : 52) : mobile ? 62 : 53;
  camera.updateProjectionMatrix();
  if (CINEMATIC_MODE) {
    camera.position.set(0, mobile ? 9.4 : 8.35, mobile ? -18.2 : -16.4);
    lookTarget.set(0, 1.35, mobile ? 9.2 : 8.6);
  } else {
    camera.position.set(mobile ? 3.2 : 5.2, mobile ? 11.5 : 9.8, mobile ? -23 : -20.5);
    lookTarget.set(0, 1.1, mobile ? 8 : 9);
  }
  camera.lookAt(lookTarget);
}

function updateHud(currentBiome) {
  if (currentBiome.id !== lastBiomeId) {
    biomeName.textContent = currentBiome.name;
    lastBiomeId = currentBiome.id;
    const descriptions = {
      forest: "Through the pines, into the unknown.",
      canyon: "Red earth. Wide skies. A ribbon of steel.",
      snow: "A quiet passage through a world of white.",
      mountain: "Over the ravines, beneath the mountains.",
      neonCity: "A thousand lights. A city that never sleeps.",
      wetland: "Where the water meets the wandering reeds.",
      prairie: "Golden fields, as far as the journey goes."
    };
    const description = document.querySelector("#biomeDescription");
    if (description) description.textContent = descriptions[currentBiome.id];
  }
  distanceReadout.innerHTML = `${(distance / 1000).toFixed(2)} <small>km</small>`;
  const sample = biomeAt(distance + 36);
  const index = biomes.findIndex((biome) => biome.id === currentBiome.id);
  const next = biomes[(index + 1) % biomes.length];
  document.querySelector("#biomeNumber")?.replaceChildren(`${String(index + 1).padStart(2, "0")} / 07`);
  document.querySelector("#nextBiome")?.replaceChildren(next.name.toUpperCase());
  const absoluteIndex = Math.floor((distance + 36) / BIOME_LENGTH) + (sample.mix > 0.58 ? 1 : 0);
  const remaining = (absoluteIndex + 1) * BIOME_LENGTH - distance - 36;
  document.querySelector("#biomeRemaining")?.replaceChildren(`${(remaining / 1000).toFixed(1)} km`);
  const progress = document.querySelector("#routeProgress");
  if (progress) progress.style.transform = `scaleX(${Math.min(1, (sample.index + positiveModulo(distance + 36, BIOME_LENGTH) / BIOME_LENGTH) / 6)})`;
  document.querySelectorAll(".route-stop").forEach((stop, i) => {
    stop.classList.toggle("active", i === index);
    stop.classList.toggle("passed", i < index);
  });
  const weatherLabel = document.querySelector("#weatherReadout");
  if (weatherLabel) {
    const conditions = { rain: "PASSING RAIN", snow: "DRIFTING SNOW", dust: "DUST ON THE WIND" };
    weatherLabel.textContent = weather.intensity > 0.18 ? conditions[weather.kind] : lightingState.night > 0.65 ? "UNDER THE STARS" : "CLEAR SKIES";
  }
}

function setupAudioToggle() {
  if (!audioToggle) {
    return;
  }

  audioState.supported = Boolean(window.AudioContext || window.webkitAudioContext);

  if (!audioState.supported) {
    audioToggle.disabled = true;
    setAudioButtonState("Unavailable");
    return;
  }

  setAudioButtonState();
  audioToggle.addEventListener("click", requestAudioToggle);
}

function resize() {
  renderRequested = true;
  const width = window.innerWidth;
  const height = window.innerHeight;
  // Bound the framebuffer even on 4K / high-DPI screens, then adapt to the actual device.
  const pixelRatio = Math.min(window.devicePixelRatio, 1.5, Math.sqrt(2073600 / (width * height))) * adaptiveScale;
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(width, height, false);
  composer.setPixelRatio(pixelRatio);
  composer.setSize(width, height);
  camera.aspect = width / height;
  updateCamera();
  fireflies.material.uniforms.uRatio.value = pixelRatio;
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2200);
}

function syncPlayback() {
  renderRequested = true;
  pauseToggle?.setAttribute("aria-pressed", String(paused));
  pauseToggle?.setAttribute("aria-label", paused ? "Resume journey" : "Pause journey");
  if (pauseToggle) pauseToggle.title = paused ? "Resume journey (Space)" : "Pause journey (Space)";
  document.body.classList.toggle("is-paused", paused);
  document.querySelector("#journeyStatus")?.replaceChildren(paused ? "Take a moment. Stay awhile." : "Let the world pass by.");
  lastFrameTime = 0;
  frameWindowStart = 0;
  frameCount = 0;
  frameSamples.length = 0;
  if (performanceReadout) performanceReadout.innerHTML = paused ? "Paused" : "— <small>fps</small>";
  if (audioState.ctx) {
    if (paused || document.hidden) audioState.ctx.suspend().catch(() => {});
    else if (audioState.enabled) audioState.ctx.resume().catch(() => {});
  }
}

async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
    else showToast("Fullscreen is not available in this browser.");
  } catch { showToast("Your browser could not enter fullscreen."); }
}

function setupJourneyControls() {
  pauseToggle?.addEventListener("click", () => { paused = !paused; syncPlayback(); });
  document.querySelector("#speedToggle")?.addEventListener("click", () => {
    const speeds = [0.65, 1, 1.5];
    speedMultiplier = speeds[(speeds.indexOf(speedMultiplier) + 1) % speeds.length];
    document.querySelector("#speedReadout").textContent = `${speedMultiplier}×`;
    showToast(speedMultiplier < 1 ? "Taking the scenic route" : speedMultiplier > 1 ? "A little further, a little faster" : "Back to a gentle rhythm");
  });
  document.querySelector("#fullscreenToggle")?.addEventListener("click", toggleFullscreen);
  document.addEventListener("fullscreenchange", () => {
    document.querySelector("#fullscreenToggle")?.setAttribute("aria-label", document.fullscreenElement ? "Exit fullscreen" : "Enter fullscreen");
  });
  window.addEventListener("keydown", (event) => {
    if (event.repeat || event.ctrlKey || event.metaKey || event.altKey || /INPUT|TEXTAREA|SELECT|BUTTON/.test(event.target.tagName) || event.target.isContentEditable) return;
    if (event.code === "Space") { event.preventDefault(); paused = !paused; syncPlayback(); }
    if (event.code === "KeyM") requestAudioToggle(event);
    if (event.code === "KeyF") toggleFullscreen();
  });
  document.addEventListener("visibilitychange", () => { syncPlayback(); scheduleChunkWork(); });
  canvas.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    contextLost = true;
    audioState.ctx?.suspend().catch(() => {});
    showSceneError("The graphics connection was interrupted. Reload to continue your journey.");
  });
  syncPlayback();
}

function updatePerformance(now, frameMs) {
  if (!frameWindowStart) frameWindowStart = now - frameMs;
  frameCount++;
  frameSamples.push(frameMs);
  const duration = now - frameWindowStart;
  if (duration < 1500) return;
  const fps = Math.round(frameCount * 1000 / duration);
  const sorted = frameSamples.slice().sort((a, b) => a - b);
  if (performanceReadout) {
    performanceReadout.innerHTML = `${fps} <small>fps</small>`;
    performanceReadout.dataset.stats = JSON.stringify({
      fps, frameP95: +(sorted[Math.floor(sorted.length * 0.95)] || 0).toFixed(2),
      calls: renderer.info.render.calls, triangles: renderer.info.render.triangles,
      geometries: renderer.info.memory.geometries, chunks: chunks.size, pending: chunkJobs.size,
      pixelRatio: +renderer.getPixelRatio().toFixed(2), qualityLevel, distance: Math.round(distance)
    });
  }
  slowWindows = fps < 54 ? slowWindows + 1 : 0;
  fastWindows = fps >= 59 ? fastWindows + 1 : 0;
  if (slowWindows >= 2) {
    if (adaptiveScale > 0.62) adaptiveScale = Math.max(0.62, adaptiveScale * 0.86);
    else if (qualityLevel > 0) qualityLevel--;
    renderer.shadowMap.enabled = qualityLevel > 0;
    resize();
    slowWindows = 0;
    fastWindows = 0;
  } else if (fastWindows >= 20 && qualityLevel < 2) {
    qualityLevel++;
    renderer.shadowMap.enabled = true;
    fastWindows = 0;
  } else if (fastWindows >= 12 && adaptiveScale < 1 && qualityLevel === 2) {
    adaptiveScale = Math.min(1, adaptiveScale + 0.04);
    resize();
    fastWindows = 0;
  }
  frameCount = 0;
  frameWindowStart = now;
  frameSamples.length = 0;
}

let preparingScene = false;
function animate(now = performance.now()) {
  requestAnimationFrame(animate);
  if (document.hidden || contextLost) { lastFrameTime = 0; return; }
  if (sceneReady && paused && !renderRequested) { lastFrameTime = 0; return; }
  const frameMs = lastFrameTime ? now - lastFrameTime : 1000 / 60;
  lastFrameTime = now;
  const delta = sceneReady && !paused ? Math.min(frameMs / 1000, 0.05) : 0;
  simulationTime += delta;
  const elapsed = simulationTime;
  distance += delta * TRAIN_SPEED * speedMultiplier;
  windTime.value = elapsed;

  const currentBiome = blendedBiome(distance + 36);
  const originX = trackCenterX(distance);
  const viewAngle = -trackTangentAngle(distance);
  updateChunks(originX, viewAngle);
  updateTrack(originX, viewAngle);
  updateAtmosphere(currentBiome, elapsed);
  updateTrain(delta, elapsed);
  updateSmoke(delta);
  updateWeather(delta, elapsed, currentBiome);
  updateAnimatedNeon(elapsed);
  updateFlyingTraffic(elapsed, originX, viewAngle);
  updateWildlife(elapsed, currentBiome);
  if (delta > 0) updateAudio(delta, elapsed, currentBiome);
  hudTimer += frameMs;
  if (hudTimer > 200 || !sceneReady) { updateHud(currentBiome); hudTimer = 0; }
  if (!sceneReady && chunkJobs.size === 0 && !preparingScene) {
    preparingScene = true;
    document.querySelector("#loadingMessage")?.replaceChildren("All aboard.");
    renderer.compileAsync(scene, camera).then(() => {
      sceneReady = true;
      renderRequested = true;
      lastFrameTime = 0;
      document.querySelector("#loading")?.classList.add("ready");
    }).catch(() => {
      sceneReady = true;
      document.querySelector("#loading")?.classList.add("ready");
    });
  }
  renderer.info.reset();
  if (bloomPass.enabled) {
    composer.render();
  } else {
    renderer.render(scene, camera);
  }
  renderRequested = false;
  if (sceneReady && !paused) updatePerformance(now, frameMs);
}

window.addEventListener("resize", resize);
setupAudioToggle();
setupJourneyControls();
resize();
const initialOriginX = trackCenterX(distance);
const initialViewAngle = -trackTangentAngle(distance);
updateChunks(initialOriginX, initialViewAngle);
updateTrack(initialOriginX, initialViewAngle);
animate();
