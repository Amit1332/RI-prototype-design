import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

/* =========================================================
   1. PROCEDURAL ARCHITECTURAL TEXTURES (Villa Materials)
   ========================================================= */
function makeCanvasTex(w, h, drawFn, repeatX = 1, repeatY = 1) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const stoneTex = makeCanvasTex(256, 256, (ctx, w, h) => {
  ctx.fillStyle = '#8b8378';
  ctx.fillRect(0, 0, w, h);
  const rows = 7, cols = 4;
  const bh = h / rows, bw = w / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (bw * 0.45);
    for (let c = -1; c <= cols; c++) {
      const v = 135 + Math.floor(Math.random() * 45);
      ctx.fillStyle = `rgb(${v}, ${v - 6}, ${v - 14})`;
      ctx.beginPath();
      ctx.roundRect(c * bw + off + 3, r * bh + 3, bw - 6, bh - 6, 8);
      ctx.fill();
    }
  }
}, 4, 2);

const battenTex = makeCanvasTex(256, 256, (ctx, w, h) => {
  // Warm Cedar Horizontal Clapboard Siding (matches uploaded villa photo!)
  ctx.fillStyle = '#604030';
  ctx.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 22) {
    ctx.fillStyle = '#472d20';
    ctx.fillRect(0, y, w, 3);
    ctx.fillStyle = 'rgba(255,210,170,0.06)';
    ctx.fillRect(0, y + 3, w, 2);
  }
}, 3, 3);

const standingSeamTex = makeCanvasTex(256, 256, (ctx, w, h) => {
  ctx.fillStyle = '#2d3b4a';
  ctx.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 20) {
    ctx.fillStyle = '#1f2a36';
    ctx.fillRect(x, 0, 3, h);
    ctx.fillStyle = 'rgba(255,255,255,0.07)';
    ctx.fillRect(x + 3, 0, 2, h);
  }
}, 6, 3);

const woodFloorTex = makeCanvasTex(256, 256, (ctx, w, h) => {
  ctx.fillStyle = '#be9665';
  ctx.fillRect(0, 0, w, h);
  const planks = 7, ph = h / planks;
  for (let i = 0; i < planks; i++) {
    const v = 174 + Math.floor(Math.random() * 24);
    ctx.fillStyle = `rgb(${v}, ${Math.floor(v * 0.78)}, ${Math.floor(v * 0.52)})`;
    ctx.fillRect(0, i * ph + 1, w, ph - 2);
    ctx.fillStyle = 'rgba(80, 50, 20, 0.14)';
    ctx.fillRect(0, i * ph + ph * 0.48, w, 1);
  }
}, 4, 4);

const tileTex = makeCanvasTex(256, 256, (ctx, w, h) => {
  ctx.fillStyle = '#d8d2c7';
  ctx.fillRect(0, 0, w, h);
  const step = 64;
  ctx.fillStyle = '#edeae3';
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
    }
  }
}, 3, 3);

const grassTex = makeCanvasTex(512, 512, (ctx, w, h) => {
  ctx.fillStyle = '#4e773c';
  ctx.fillRect(0, 0, w, h);
  // Subtle natural lawn mowing stripes
  for (let x = 0; x < w; x += 64) {
    ctx.fillStyle = (x / 64) % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.04)';
    ctx.fillRect(x, 0, 64, h);
  }
  // Fine organic grass blades
  for (let i = 0; i < 4500; i++) {
    const g = 95 + Math.floor(Math.random() * 55);
    ctx.fillStyle = `rgba(${Math.floor(g * 0.62)}, ${g}, ${Math.floor(g * 0.45)}, 0.45)`;
    ctx.fillRect(Math.random() * w, Math.random() * h, 2, 4);
  }
}, 8, 8);

const backsplashTex = makeCanvasTex(256, 256, (ctx, w, h) => {
  ctx.fillStyle = '#d8e0dd';
  ctx.fillRect(0, 0, w, h);
  const bw = 64, bh = 32;
  for (let r = 0; r < h / bh; r++) {
    const off = (r % 2) * (bw / 2);
    for (let c = -1; c <= w / bw; c++) {
      ctx.fillStyle = (r + c) % 2 === 0 ? '#eef2f0' : '#e3eae7';
      ctx.fillRect(c * bw + off + 2, r * bh + 2, bw - 4, bh - 4);
    }
  }
}, 4, 2);

const paverTex = makeCanvasTex(256, 256, (ctx, w, h) => {
  ctx.fillStyle = '#cfc5b4';
  ctx.fillRect(0, 0, w, h);
  const step = 64;
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      const v = 212 + Math.floor(Math.random() * 14);
      ctx.fillStyle = `rgb(${v}, ${v - 10}, ${v - 24})`;
      ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
    }
  }
}, 4, 4);

/* =========================================================
   2. DATA MODELS (Matches Prototype Content & 3D Flags)
   ========================================================= */
const TIERS = {
  essential: {
    label: 'Essential',
    subtitle: 'Fix what must be fixed',
    whole: [7370, 12800],
    stone: 0xe6dccb,
    batten: 0x5c6063,
    cabinet: 0xc59f72,
    counter: 0xdad3c7,
    roofTint: 0x4c545c
  },
  standard: {
    label: 'Standard',
    subtitle: 'Modernize, keep what is sound',
    whole: [49000, 83100],
    stone: 0xffffff,
    batten: 0xffffff,
    cabinet: 0xf6f4ef,
    counter: 0xfcfbf8,
    roofTint: 0xffffff
  },
  premium: {
    label: 'Premium',
    subtitle: 'A higher finish throughout',
    whole: [85900, 138900],
    stone: 0xefe3d0,
    batten: 0x202528,
    cabinet: 0x1e352f,
    counter: 0xffffff,
    roofTint: 0x1d252e
  }
};

// Cutaway levels: 'none' (all closed), 'roof' (shows 2F), 'second' (shows 1F), 'first' (shows Basement)
const ZONES = {
  overview: {
    kicker: 'EXTERIOR OVERVIEW',
    title: '2-Story Alpine Villa + Basement & Garage',
    badge: '40 photos · 3 levels',
    cam: [20.5, 11.5, 25.5],
    target: [-0.8, 2.4, 2.0],
    cutaway: 'none',
    floor: 'first',
    ranges: { essential: [7370, 12800], standard: [49000, 83100], premium: [85900, 138900] },
    desc: '2-story limestone & batten villa with finished basement, attached garage, driveway car parking, and 2F balcony.',
    unknown: ''
  },
  kitchen: {
    kicker: '1ST FLOOR · KITCHEN',
    title: 'Kitchen · 11 photos (~180 sq ft)',
    badge: '11 photos',
    cam: [0.2, 2.8, 2.6],
    target: [3.2, 1.1, -1.6],
    cutaway: 'second',
    floor: 'first',
    ranges: { essential: [1800, 3040], standard: [9450, 15540], premium: [24800, 38900] },
    desc: 'Shaker cabinets, quartz waterfall island with barstools, pendant lights, range/hood, and sink.',
    unknown: 'Under the sink: Needs a close photo to verify shutoff valves and drain trap.'
  },
  living: {
    kicker: '1ST FLOOR · LIVING & DINING',
    title: 'Living Room · 8 photos (~290 sq ft)',
    badge: '8 photos',
    cam: [0.4, 2.8, 2.8],
    target: [-2.8, 1.1, -0.8],
    cutaway: 'second',
    floor: 'first',
    ranges: { essential: [1200, 2100], standard: [6200, 10400], premium: [14500, 23400] },
    desc: 'Engineered white-oak floor, teal velvet sofa, man watching animated TV, Angry-Bird poster, and study table.',
    unknown: 'Subfloor flatness beneath existing carpet requires inspection once pulled back.'
  },
  guest: {
    kicker: '1ST FLOOR · GUEST BED & BATH',
    title: '1F Guest Bedroom & Full Bath',
    badge: '1st Floor Back',
    cam: [0.2, 3.2, -3.2],
    target: [-0.2, 1.1, -6.2],
    cutaway: 'second',
    floor: 'first',
    ranges: { essential: [1650, 2850], standard: [11400, 18900], premium: [24200, 39100] },
    desc: 'Restored 1st-floor guest bedroom with queen bed & lamps plus full 1st-floor bathroom with tub, shower & vanity.',
    unknown: '1F bath subfloor & drain rough-in flagged for close-up inspection.'
  },
  bedroom: {
    kicker: '2ND FLOOR · PRIMARY SUITE',
    title: '2F Bedroom Suite & Balcony · 6 photos',
    badge: '2nd Floor',
    cam: [0.5, 6.2, 2.4],
    target: [-2.6, 4.1, -1.2],
    cutaway: 'roof',
    floor: 'second',
    ranges: { essential: [1500, 2550], standard: [4700, 7850], premium: [11800, 19000] },
    desc: 'Walkable 2nd-floor suite with queen bed, glowing bedside lamps, oak floor, wardrobe, and walk-out balcony.',
    unknown: ''
  },
  bath: {
    kicker: '2ND FLOOR · PRIMARY BATH',
    title: '2F Primary Bath · 6 photos (~85 sq ft)',
    badge: '2nd Floor',
    cam: [-0.2, 6.2, 2.2],
    target: [2.6, 4.1, -1.6],
    cutaway: 'roof',
    floor: 'second',
    ranges: { essential: [1320, 2280], standard: [8800, 14200], premium: [18400, 29100] },
    desc: 'Double-sink vanity with backlit mirror, freestanding soaking tub, and glass walk-in shower.',
    unknown: 'Shower pan membrane & drain rough-in cannot be verified without tile removal.'
  },
  study: {
    kicker: '2ND FLOOR · STUDY ROOM',
    title: '2F Study Room & Home Office',
    badge: '2nd Floor Back',
    cam: [0.4, 6.4, -3.0],
    target: [-1.2, 4.1, -6.4],
    cutaway: 'roof',
    floor: 'second',
    ranges: { essential: [900, 1600], standard: [4200, 7100], premium: [9800, 16400] },
    desc: 'Quiet 2nd-floor study room with executive desk, dual-monitor/laptop setup, bookshelf, desk lamp & rug.',
    unknown: ''
  },
  basement: {
    kicker: 'BASEMENT LEVEL · ~360 SQ FT',
    title: 'Finished Basement Lounge · 4 photos',
    badge: 'Basement',
    cam: [0.6, 0.9, 3.2],
    target: [-0.4, -1.6, -1.2],
    cutaway: 'first',
    floor: 'basement',
    ranges: { essential: [1150, 1970], standard: [11500, 19800], premium: [19600, 32000] },
    desc: 'Moisture-barrier LVP floor, media lounge sectional, bar counter, and stairs up to the 1st floor.',
    unknown: 'Foundation wall behind wood paneling and sump pit backup battery need direct check.'
  },
  garage: {
    kicker: 'GARAGE & CAR PARKING',
    title: 'Attached Garage & Driveway · 11 photos',
    badge: 'Exterior + Garage',
    cam: [-12.5, 5.2, 13.5],
    target: [-6.8, 1.4, 2.4],
    cutaway: 'none',
    floor: 'first',
    ranges: { essential: [2100, 3800], standard: [13050, 23160], premium: [32600, 51700] },
    desc: 'Epoxy-coated 2-bay garage with ribbed door, driveway car parking, limestone facade, and standing-seam roof.',
    unknown: 'Roof decking sheathing and rear siding behind climbing ivy need closer inspection.'
  }
};

const HOUSE_FLAGS = [
  { id: 'f-cab', label: 'Shaker cabinets', pos: [3.6, 1.9, -3.2], zone: 'kitchen', level: '1F', isUnknown: false, costs: { essential: '$650–$1.1k', standard: '$3.9k–$6.2k', premium: '$12.5k–$19.2k' } },
  { id: 'f-cnt', label: 'Quartz island & stools', pos: [2.7, 1.25, -1.1], zone: 'kitchen', level: '1F', isUnknown: false, costs: { essential: '$220–$380', standard: '$2.4k–$3.9k', premium: '$5.2k–$8.2k' } },
  { id: 'f-sink', label: 'Under sink · Needs photo', pos: [4.8, 0.95, -1.9], zone: 'kitchen', level: '1F', isUnknown: true, costs: { essential: 'Unknown', standard: 'Unknown', premium: 'Unknown' } },
  { id: 'f-liv', label: '1F Living & oak floor', pos: [-2.7, 0.75, -1.0], zone: 'living', level: '1F', isUnknown: false, costs: { essential: '$270–$470', standard: '$3.1k–$5.1k', premium: '$5.4k–$8.6k' } },
  { id: 'f-gbed', label: '1F Guest bedroom', pos: [-2.8, 1.15, -6.2], zone: 'guest', level: '1F', isUnknown: false, costs: { essential: '$850–$1.5k', standard: '$4.2k–$7.1k', premium: '$9.8k–$16.2k' } },
  { id: 'f-gbath', label: '1F Bathroom', pos: [2.6, 1.15, -6.2], zone: 'guest', level: '1F', isUnknown: false, costs: { essential: '$800–$1.3k', standard: '$7.2k–$11.8k', premium: '$14.4k–$22.9k' } },
  { id: 'f-bed', label: '2F Primary bed & lamps', pos: [-2.7, 4.1, -1.4], zone: 'bedroom', level: '2F', isUnknown: false, costs: { essential: '$1.5k–$2.5k', standard: '$4.7k–$7.8k', premium: '$11.8k–$19k' } },
  { id: 'f-bath', label: '2F Bath vanity & tub', pos: [2.6, 4.1, -1.8], zone: 'bath', level: '2F', isUnknown: false, costs: { essential: '$1.3k–$2.3k', standard: '$8.8k–$14.2k', premium: '$18.4k–$29.1k' } },
  { id: 'f-study', label: '2F Study room & desk', pos: [-2.2, 4.1, -6.4], zone: 'study', level: '2F', isUnknown: false, costs: { essential: '$900–$1.6k', standard: '$4.2k–$7.1k', premium: '$9.8k–$16.4k' } },
  { id: 'f-bsmt', label: 'Basement theater & bar', pos: [-2.0, -1.7, -1.2], zone: 'basement', level: 'B', isUnknown: false, costs: { essential: '$1.1k–$2.0k', standard: '$11.5k–$19.8k', premium: '$19.6k–$32k' } },
  { id: 'f-pool', label: 'Pool table & game zone', pos: [-2.6, -1.8, -6.2], zone: 'basement', level: 'B', isUnknown: false, costs: { essential: '$450–$850', standard: '$2.8k–$4.9k', premium: '$6.2k–$9.8k' } },
  { id: 'f-sump', label: 'Sump & panel · Needs photo', pos: [3.4, -1.6, -7.2], zone: 'basement', level: 'B', isUnknown: true, costs: { essential: 'Unknown', standard: 'Unknown', premium: 'Unknown' } },
  { id: 'f-gar', label: 'Garage & car parking', pos: [-6.8, 1.3, 4.6], zone: 'garage', level: 'EXT', isUnknown: false, costs: { essential: '$900–$1.6k', standard: '$6.8k–$11.8k', premium: '$15.2k–$24k' } },
  { id: 'f-roof', label: 'Standing-seam roof', pos: [1.5, 6.8, -1.0], zone: 'garage', level: 'EXT', isUnknown: false, costs: { essential: '$750–$1.3k', standard: '$4.2k–$7.6k', premium: '$11.8k–$18.5k' } }
];

/* =========================================================
   3. THREE.JS 3-LEVEL WALKABLE VILLA + BASEMENT + GARAGE + CAR
   ========================================================= */
let currentTier = 'standard';
let currentZone = 'overview';
let isNight = false;
let currentCutaway = 'none';
let isWalkMode = false;
let walkFloor = 'first'; // 'basement' | 'first' | 'second'

const FLOOR_EYE_Y = {
  basement: -1.3,
  first: 1.9,
  second: 5.45
};

const stage = document.getElementById('stage-3d');
const canvas = document.getElementById('house-canvas');
const flagsLayer = document.getElementById('flags-layer');

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(44, stage.clientWidth / stage.clientHeight, 0.1, 160);
camera.position.set(...ZONES.overview.cam);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(stage.clientWidth, stage.clientHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.maxPolarAngle = Math.PI / 2 - 0.02;
controls.minDistance = 2.0;
controls.maxDistance = 46;
controls.target.set(...ZONES.overview.target);

// Lighting
const hemiLight = new THREE.HemisphereLight(0xfffdf8, 0xc7bea9, 1.0);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xfff5e4, 1.75);
sunLight.position.set(16, 26, 16);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.left = -20;
sunLight.shadow.camera.right = 20;
sunLight.shadow.camera.top = 20;
sunLight.shadow.camera.bottom = -20;
scene.add(sunLight);

// Lights per level
const light1F_K = new THREE.PointLight(0xffd79e, 1.3, 12);
light1F_K.position.set(2.8, 2.5, -1.5);
scene.add(light1F_K);

const light1F_L = new THREE.PointLight(0xffd9a6, 1.2, 12);
light1F_L.position.set(-2.6, 2.5, -0.8);
scene.add(light1F_L);

const light2F_Bed = new THREE.PointLight(0xffcb8c, 1.2, 10);
light2F_Bed.position.set(-2.6, 5.4, -1.2);
scene.add(light2F_Bed);

const light2F_Bath = new THREE.PointLight(0xfff0da, 1.1, 10);
light2F_Bath.position.set(2.6, 5.4, -1.4);
scene.add(light2F_Bath);

const lightBsmt = new THREE.PointLight(0xffd699, 1.4, 14);
lightBsmt.position.set(0, -0.6, -1.0);
scene.add(lightBsmt);

// Materials
const mats = {
  stone: new THREE.MeshStandardMaterial({ map: stoneTex, color: TIERS.standard.stone, roughness: 0.82 }),
  batten: new THREE.MeshStandardMaterial({ map: battenTex, color: TIERS.standard.batten, roughness: 0.68 }),
  roof: new THREE.MeshStandardMaterial({ map: standingSeamTex, color: TIERS.standard.roofTint, roughness: 0.42, metalness: 0.35 }),
  soffit: new THREE.MeshStandardMaterial({ color: 0x8d5b37, roughness: 0.68 }),
  wallIn: new THREE.MeshStandardMaterial({ color: 0xf4f0e8, roughness: 0.85 }),
  concrete: new THREE.MeshStandardMaterial({ color: 0x8d9092, roughness: 0.9 }),
  epoxy: new THREE.MeshStandardMaterial({ color: 0x6f7578, roughness: 0.4 }),
  woodFloor: new THREE.MeshStandardMaterial({ map: woodFloorTex, roughness: 0.52 }),
  tileFloor: new THREE.MeshStandardMaterial({ map: tileTex, roughness: 0.32 }),
  backsplash: new THREE.MeshStandardMaterial({ map: backsplashTex, roughness: 0.2 }),
  grass: new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.94 }),
  paver: new THREE.MeshStandardMaterial({ map: paverTex, roughness: 0.82 }),
  trim: new THREE.MeshStandardMaterial({ color: 0x1b2022, roughness: 0.4 }),
  cabinet: new THREE.MeshStandardMaterial({ color: TIERS.standard.cabinet, roughness: 0.42 }),
  counter: new THREE.MeshStandardMaterial({ color: TIERS.standard.counter, roughness: 0.18 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xc2c8cc, metalness: 0.8, roughness: 0.24 }),
  sofa: new THREE.MeshStandardMaterial({ color: 0x8e867c, roughness: 0.88 }),
  cushion: new THREE.MeshStandardMaterial({ color: 0xc97b4b, roughness: 0.8 }),
  rug: new THREE.MeshStandardMaterial({ color: 0xddd4c5, roughness: 0.95 }),
  bedFrame: new THREE.MeshStandardMaterial({ color: 0x6f4a2d, roughness: 0.65 }),
  bedding: new THREE.MeshStandardMaterial({ color: 0xf5f2ec, roughness: 0.88 }),
  duvet: new THREE.MeshStandardMaterial({ color: 0x3f5850, roughness: 0.85 }),
  lampGlow: new THREE.MeshStandardMaterial({ color: 0xfff3d6, emissive: 0xffc670, emissiveIntensity: 0.95 }),
  fence: new THREE.MeshStandardMaterial({ color: 0x724328, roughness: 0.8 }),
  carBody: new THREE.MeshStandardMaterial({ color: 0x263832, metalness: 0.65, roughness: 0.25 }),
  tire: new THREE.MeshStandardMaterial({ color: 0x181a1b, roughness: 0.85 }),
  headlight: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff2cc, emissiveIntensity: 0.6 }),
  taillight: new THREE.MeshStandardMaterial({ color: 0xd93829, emissive: 0xd93829, emissiveIntensity: 0.5 }),
  glass: new THREE.MeshPhysicalMaterial({
    color: 0xd8edff, transparent: true, opacity: 0.30, roughness: 0.08,
    emissive: 0x000000, emissiveIntensity: 0
  })
};

const houseGroup = new THREE.Group();
houseGroup.scale.set(1.38, 1.18, 1.38); // Spacious, un-congested villa proportions!
scene.add(houseGroup);

// Level Groups for clean cutaway animations!
const basementGroup = new THREE.Group();
const firstFloorGroup = new THREE.Group();
const secondFloorGroup = new THREE.Group();
const roofGroup = new THREE.Group();
houseGroup.add(basementGroup, firstFloorGroup, secondFloorGroup, roofGroup);

function addBox(parent, w, h, d, mat, x, y, z, cast = true, recv = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = cast;
  m.receiveShadow = recv;
  parent.add(m);
  return m;
}
function addCyl(parent, rt, rb, h, mat, x, y, z, segs = 16) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, segs), mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

// Shared Interactive Screen & Upholstery Materials
const tvCanvas = document.createElement('canvas');
tvCanvas.width = 256;
tvCanvas.height = 144;
const tvCtx = tvCanvas.getContext('2d');
const tvTex = new THREE.CanvasTexture(tvCanvas);
tvTex.colorSpace = THREE.SRGBColorSpace;
const tvScreenMat = new THREE.MeshStandardMaterial({ map: tvTex, emissive: 0xffffff, emissiveMap: tvTex, emissiveIntensity: 0.9 });

const sofaVelvet = new THREE.MeshStandardMaterial({ color: 0x2f5d62, roughness: 0.85 });
const pillowMustard = new THREE.MeshStandardMaterial({ color: 0xe0a938, roughness: 0.8 });
const pillowCoral = new THREE.MeshStandardMaterial({ color: 0xd96b52, roughness: 0.8 });
const pillowCream = new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: 0.85 });

// =========================================================
// A. BASEMENT LEVEL (y = -2.8 to 0) — THEATER, POOL TABLE, WET BAR & MECHANICALS
// =========================================================
addBox(basementGroup, 10.8, 0.2, 11.2, mats.woodFloor, 0.18, -2.9, -2.65, false, true); // Full Finished Basement Floor
// Foundation Concrete Walls (Extended to z = -8.2)
addBox(basementGroup, 11.0, 2.8, 0.28, mats.concrete, 0.18, -1.5, -8.2);
addBox(basementGroup, 11.0, 2.8, 0.28, mats.concrete, 0.18, -1.5, 3.0);
addBox(basementGroup, 0.28, 2.8, 11.2, mats.concrete, -5.2, -1.5, -2.65);
addBox(basementGroup, 0.28, 2.8, 11.2, mats.concrete, 5.55, -1.5, -2.65);

// 1. HOME THEATER & GAMING LOUNGE (Front Left)
addBox(basementGroup, 3.6, 0.04, 2.8, mats.rug, -2.2, -2.78, -0.4, false, true);
addBox(basementGroup, 3.0, 0.44, 0.95, sofaVelvet, -2.2, -2.56, -1.8);
addBox(basementGroup, 3.0, 0.48, 0.22, sofaVelvet, -2.2, -2.18, -2.18);
addBox(basementGroup, 0.95, 0.44, 1.5, sofaVelvet, -3.22, -2.56, -0.6);
[
  [-2.9, -2.02, pillowMustard], [-2.2, -2.02, pillowCoral], [-1.5, -2.02, pillowCream]
].forEach(([px, pz, pm]) => addBox(basementGroup, 0.34, 0.32, 0.14, pm, px, -2.22, pz));
// Coffee Table + Popcorn Bowl
addBox(basementGroup, 1.4, 0.34, 0.75, mats.bedFrame, -2.1, -2.62, -0.45);
addCyl(basementGroup, 0.18, 0.12, 0.14, pillowMustard, -2.1, -2.38, -0.45, 12);
// 85" Glowing Home Theater Screen + Tower Speakers
addBox(basementGroup, 2.7, 1.42, 0.08, mats.trim, -2.2, -1.35, 2.78);
addBox(basementGroup, 2.52, 1.26, 0.09, tvScreenMat, -2.2, -1.35, 2.76);
[-3.8, -0.6].forEach(sx => addBox(basementGroup, 0.28, 1.35, 0.28, mats.trim, sx, -2.12, 2.68));

// 2. BILLIARDS / POOL TABLE ZONE (Back Left)
const feltGreen = new THREE.MeshStandardMaterial({ color: 0x1d6b45, roughness: 0.9 });
addBox(basementGroup, 2.4, 0.14, 1.4, mats.bedFrame, -2.6, -2.1, -6.2); // Table frame
addBox(basementGroup, 2.16, 0.06, 1.16, feltGreen, -2.6, -2.0, -6.2);     // Green felt
[[-3.6, -6.75], [-1.6, -6.75], [-3.6, -5.65], [-1.6, -5.65]].forEach(([lx, lz]) => {
  addBox(basementGroup, 0.14, 0.72, 0.14, mats.bedFrame, lx, -2.46, lz); // Table legs
});
[[-2.9, -6.2, pillowCoral], [-2.5, -6.3, pillowMustard], [-2.3, -6.1, mats.counter]].forEach(([bx, bz, bm]) => {
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), bm);
  ball.position.set(bx, -1.94, bz);
  basementGroup.add(ball);
});

// 3. WET BAR & WINE LOUNGE (Front Right)
addBox(basementGroup, 2.6, 0.95, 0.72, mats.cabinet, 2.6, -2.32, -1.8);
addBox(basementGroup, 2.68, 0.07, 0.78, mats.counter, 2.6, -1.82, -1.8);
addBox(basementGroup, 0.48, 0.05, 0.42, mats.steel, 1.75, -1.78, -1.8); // Bar sink
addCyl(basementGroup, 0.018, 0.02, 0.28, mats.steel, 1.75, -1.64, -1.96, 8); // Bar faucet
// Glowing Backbar Shelves + Colorful Bottles + Wine Fridge
addBox(basementGroup, 2.4, 1.4, 0.35, mats.cabinet, 2.6, -2.1, -3.1);
addBox(basementGroup, 2.2, 0.5, 0.04, mats.lampGlow, 2.6, -1.65, -2.92);
[1.9, 2.2, 2.5, 2.8, 3.1].forEach((bx, bi) => {
  addCyl(basementGroup, 0.045, 0.045, 0.24, [pillowCoral, pillowMustard, feltGreen, pillowCream, mats.steel][bi], bx, -1.78, -2.98, 8);
});
addBox(basementGroup, 0.65, 0.85, 0.62, mats.trim, 3.55, -2.38, -3.05); // Wine fridge
[1.8, 2.6, 3.4].forEach(bx => {
  addCyl(basementGroup, 0.18, 0.18, 0.06, mats.bedFrame, bx, -2.08, -1.1, 12);
  addCyl(basementGroup, 0.03, 0.03, 0.68, mats.trim, bx, -2.44, -1.1, 8);
});

// 4. MECHANICAL UTILITY ALCOVE (Back Right: Water Heater, HVAC Furnace, Electrical Panel & Sump Pump)
addBox(basementGroup, 0.16, 2.7, 3.6, mats.wallIn, 0.8, -1.45, -6.4); // Partition wall
addCyl(basementGroup, 0.34, 0.34, 1.65, mats.steel, 2.2, -1.98, -7.4, 16); // Water heater
addBox(basementGroup, 0.85, 1.75, 0.75, mats.concrete, 3.4, -1.92, -7.4); // HVAC furnace
addBox(basementGroup, 0.55, 0.85, 0.12, mats.trim, 0.92, -1.2, -6.2);    // Electrical panel
addCyl(basementGroup, 0.32, 0.32, 0.08, mats.trim, 4.6, -2.78, -7.2, 14); // Sump pump pit

// Staircase: Basement -> 1st Floor (in open hallway x: 0.65..1.75, z: -4.2..-1.0 — completely clear of Kitchen!)
for (let s = 0; s < 10; s++) {
  addBox(basementGroup, 1.05, 0.14, 0.32, mats.woodFloor, 1.2, -2.75 + s * 0.28, -4.1 + s * 0.32);
}

// =========================================================
// B. EXPANDED LOT WITH OPEN FOUNDATION CUTOUT FOR BASEMENT VIEW!
// =========================================================
// 4 Perimeter Ground Pieces leaving x: -5.2..+5.55, z: -8.2..+3.0 open so Basement is 100% visible!
addBox(houseGroup, 29, 0.35, 8.6, mats.paver, 0.5, -0.18, 7.3, false, true);   // Front lot (z = +3.0..+11.6)
addBox(houseGroup, 29, 0.35, 3.0, mats.paver, 0.5, -0.18, -9.7, false, true);  // Back lot (z = -11.2..-8.2)
addBox(houseGroup, 8.8, 0.35, 11.2, mats.paver, -9.6, -0.18, -2.6, false, true); // Left lot (x = -14..-5.2)
addBox(houseGroup, 9.45, 0.35, 11.2, mats.paver, 10.28, -0.18, -2.6, false, true); // Right lot (x = +5.55..+15)

// Grass Lawn Strips (Front, Back, Right — never covering the basement cutout!)
addBox(houseGroup, 18.5, 0.06, 8.2, mats.grass, 5.2, 0.02, 7.1, false, true);   // Front lawn
addBox(houseGroup, 18.5, 0.06, 2.6, mats.grass, 5.2, 0.02, -9.5, false, true);  // Back lawn
addBox(houseGroup, 8.9, 0.06, 11.2, mats.grass, 10.0, 0.02, -2.6, false, true); // Right lawn
// Driveway for Car Parking (left front)
addBox(houseGroup, 5.4, 0.07, 8.2, mats.paver, -7.2, 0.03, 6.0, false, true);
// Stepped Sandstone Entryway
for (let i = 0; i < 4; i++) {
  addBox(houseGroup, 2.4, 0.14, 0.72, mats.paver, -1.5, 0.08 + i * 0.11, 5.4 - i * 0.68);
}

// Outdoor Garden Patio Lounge (Right Side Yard)
addBox(houseGroup, 4.6, 0.08, 5.2, mats.paver, 8.8, 0.04, 0.2, false, true);
// Patio Lounge Chairs + Round Firepit Table
[7.6, 10.0].forEach(lx => {
  addBox(houseGroup, 0.9, 0.25, 1.8, mats.bedFrame, lx, 0.2, -0.4);
  addBox(houseGroup, 0.85, 0.12, 1.7, mats.bedding, lx, 0.38, -0.4);
  addBox(houseGroup, 0.85, 0.6, 0.15, mats.bedding, lx, 0.65, -1.15);
});
addCyl(houseGroup, 0.65, 0.55, 0.42, mats.stone, 8.8, 0.25, 1.4, 18); // Stone firepit
addCyl(houseGroup, 0.35, 0.35, 0.08, mats.lampGlow, 8.8, 0.48, 1.4, 14); // Warm fire glow

// Cedar Horizontal Slat Perimeter Fence (Left, Right & Complete Back Boundary!)
for (let z = -9.5; z <= 9.5; z += 0.35) {
  addBox(houseGroup, 0.08, 1.4, 0.26, mats.fence, -11.2, 0.7, z);
  addBox(houseGroup, 0.08, 1.4, 0.26, mats.fence, 12.6, 0.7, z);
}
for (let x = -11.0; x <= 12.4; x += 0.36) {
  addBox(houseGroup, 0.28, 1.4, 0.08, mats.fence, x, 0.7, -9.5);
}

// Stepping-Stone Grass-Jointed Front Walkway + Gate Pillars with Lanterns (Photo 1)
for (let sz = 4.0; sz <= 8.2; sz += 0.65) {
  addBox(houseGroup, 0.95, 0.05, 0.45, mats.paver, -2.05, 0.035, sz, false, true);
  addBox(houseGroup, 0.95, 0.05, 0.45, mats.paver, -1.0, 0.035, sz, false, true);
}
// Gate Pillars with Warm Glowing Lantern Sconces
[-2.8, -0.25].forEach(px => {
  addBox(houseGroup, 0.55, 1.55, 0.55, mats.stone, px, 0.78, 4.35);
  addBox(houseGroup, 0.65, 0.1, 0.65, mats.counter, px, 1.58, 4.35);
  addBox(houseGroup, 0.18, 0.28, 0.14, mats.trim, px, 1.1, 4.65);
  addBox(houseGroup, 0.12, 0.2, 0.1, mats.lampGlow, px, 1.1, 4.67);
});

// Continuous Side Garden Walking Path -> Patio Lounge
addBox(houseGroup, 5.2, 0.06, 1.35, mats.paver, 2.2, 0.035, 5.65, false, true);
addBox(houseGroup, 1.45, 0.06, 6.2, mats.paver, 6.4, 0.035, 2.8, false, true);

// Wooden Garden Chairs in Flower Nook (Photo 2)
[[7.6, 5.1, -0.6], [9.1, 5.3, -2.2]].forEach(([cx, cz, ry]) => {
  const chair = new THREE.Group();
  chair.position.set(cx, 0.05, cz);
  chair.rotation.y = ry;
  addBox(chair, 0.65, 0.06, 0.6, mats.bedFrame, 0, 0.4, 0);
  addBox(chair, 0.65, 0.65, 0.06, mats.bedFrame, 0, 0.72, -0.28);
  [[-0.28, -0.25], [0.28, -0.25], [-0.28, 0.25], [0.28, 0.25]].forEach(([lx, lz]) => {
    addBox(chair, 0.06, 0.4, 0.06, mats.bedFrame, lx, 0.2, lz);
  });
  houseGroup.add(chair);
});

addBox(houseGroup, 7.6, 0.18, 1.5, mats.stone, 2.8, 0.09, 4.4); // Front stone planter border
addBox(houseGroup, 1.6, 0.18, 8.2, mats.stone, 11.4, 0.09, 0.4); // Right garden bed

const leafMat = new THREE.MeshStandardMaterial({ color: 0x2f5a27, roughness: 0.78 });
const leafLightMat = new THREE.MeshStandardMaterial({ color: 0x4b7c3d, roughness: 0.75 });
const leafDeepMat = new THREE.MeshStandardMaterial({ color: 0x22441e, roughness: 0.82 });
const barkMat = new THREE.MeshStandardMaterial({ color: 0x5c3e28, roughness: 0.92 });
const flowerWhite = new THREE.MeshStandardMaterial({ color: 0xfaf8f2, roughness: 0.6 });
const flowerPink = new THREE.MeshStandardMaterial({ color: 0xe38b8b, roughness: 0.6 });

// Organic 3D Grass Tufts along garden borders
for (let gx = -0.5; gx <= 10.5; gx += 0.8) {
  const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.24, 5), leafLightMat);
  tuft.position.set(gx, 0.12, 6.55);
  tuft.rotation.z = (Math.random() - 0.5) * 0.3;
  houseGroup.add(tuft);
}

// Vibrant Flower Clusters: Hydrangeas (Blue/White/Pink) & Tall Lupine Flower Spikes (Photo 2)
const flowerBlue = new THREE.MeshStandardMaterial({ color: 0x4b74d6, roughness: 0.6 });
const flowerYellow = new THREE.MeshStandardMaterial({ color: 0xe6c84f, roughness: 0.6 });
const flowerPurple = new THREE.MeshStandardMaterial({ color: 0x8b5fbf, roughness: 0.6 });
const fountainMat = new THREE.MeshStandardMaterial({ color: 0x6b4738, roughness: 0.8 });

function addHydrangea(hx, hz, colMat) {
  const bush = new THREE.Group();
  bush.position.set(hx, 0.08, hz);
  // Multi-leaf base rosette
  for (let l = 0; l < 6; l++) {
    const ang = (l / 6) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.02, 0.34), leafMat);
    leaf.position.set(Math.sin(ang) * 0.18, 0.08, Math.cos(ang) * 0.18);
    leaf.rotation.y = ang;
    leaf.rotation.x = 0.35;
    bush.add(leaf);
  }
  // 3 Sculpted Multi-Petal Blooms on Stems
  const centerMat = new THREE.MeshStandardMaterial({ color: 0xf2c94c, roughness: 0.5 });
  [[0, 0.34, 0], [-0.16, 0.28, 0.12], [0.16, 0.3, -0.1]].forEach(([bx, by, bz]) => {
    addCyl(bush, 0.014, 0.018, by, leafMat, bx, by * 0.5, bz, 6);
    const bloom = new THREE.Group();
    bloom.position.set(bx, by, bz);
    bloom.rotation.x = 0.2;
    // Yellow pollen center
    bloom.add(new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 8), centerMat));
    // 6 Petals around center
    for (let p = 0; p < 6; p++) {
      const pa = (p / 6) * Math.PI * 2;
      const petal = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.015, 0.11), colMat);
      petal.position.set(Math.sin(pa) * 0.065, 0, Math.cos(pa) * 0.065);
      petal.rotation.y = pa;
      petal.rotation.x = -0.25;
      petal.castShadow = true;
      bloom.add(petal);
    }
    bush.add(bloom);
  });
  houseGroup.add(bush);
}

function addFlowerSpike(fx, hz, colMat) {
  const grp = new THREE.Group();
  grp.position.set(fx, 0.08, hz);
  addCyl(grp, 0.015, 0.02, 0.45, leafMat, 0, 0.22, 0, 6);
  for (let i = 0; i < 6; i++) {
    const ba = i * 1.1;
    const petal = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 0.08), colMat);
    petal.position.set(Math.sin(ba) * 0.04, 0.22 + i * 0.055, Math.cos(ba) * 0.04);
    petal.rotation.y = ba;
    petal.castShadow = true;
    grp.add(petal);
  }
  houseGroup.add(grp);
}

// Ornamental Fountain Grasses (Photo 1)
[-0.1, 0.9, 1.9, 3.3, 4.3, 5.3].forEach(fx => {
  for (let b = 0; b < 5; b++) {
    const blade = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.65, 5), fountainMat);
    blade.position.set(fx + (b - 2) * 0.06, 0.38, 4.4);
    blade.rotation.z = (b - 2) * 0.22;
    houseGroup.add(blade);
  }
});

// Front-of-House & Backyard Colorful Flower Clusters + Spikes (Strictly OUTSIDE house footprint!)
[
  [-3.8, 3.8, flowerPink], [-3.2, 3.9, flowerWhite], [-2.5, 3.8, flowerBlue],
  [0.2, 3.8, flowerPink], [1.2, 3.9, flowerYellow], [2.4, 3.8, flowerBlue], [3.6, 3.9, flowerPink], [4.6, 3.8, flowerWhite],
  [6.8, 4.8, flowerBlue], [7.5, 5.8, flowerWhite], [8.4, 4.4, flowerBlue], [10.8, 2.2, flowerPink], [11.0, 0.2, flowerWhite],
  // Backyard Flower Beds (behind z = -8.6 or right side x >= 6.4, never inside rooms!)
  [-4.2, -8.8, flowerPink], [-1.5, -8.9, flowerBlue], [1.8, -8.8, flowerWhite], [4.5, -8.9, flowerPink], [7.2, -8.7, flowerBlue], [9.5, -8.8, flowerYellow]
].forEach(([x, z, col]) => addHydrangea(x, z, col));

[
  [-4.0, 4.2, flowerPurple], [-0.4, 4.2, flowerYellow], [4.8, 4.2, flowerPink],
  [6.4, 4.4, flowerPurple], [6.6, 4.6, flowerYellow], [8.1, 5.7, flowerPink], [8.3, 5.5, flowerYellow], [10.6, 1.4, flowerPurple],
  [-3.2, -9.0, flowerPurple], [2.6, -9.0, flowerYellow], [6.8, -8.9, flowerPink]
].forEach(([x, z, m]) => addFlowerSpike(x, z, m));

// Christmas-Tree Style Layered Evergreen Pine Trees + Curved-Frond Palms
function addChristmasTree(tx, tz, scale = 1.0) {
  const tree = new THREE.Group();
  tree.position.set(tx, 0, tz);
  addCyl(tree, 0.1 * scale, 0.16 * scale, 1.0 * scale, barkMat, 0, 0.5 * scale, 0, 10);
  // 5 Tiered Conical Pine Boughs
  [
    [0.9, 1.25, 1.15, leafDeepMat],
    [1.45, 1.05, 1.0, leafMat],
    [1.95, 0.85, 0.9, leafDeepMat],
    [2.4, 0.65, 0.8, leafMat],
    [2.8, 0.42, 0.7, leafLightMat]
  ].forEach(([ty, tr, th, tmat]) => {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(tr * scale, th * scale, 10), tmat);
    cone.position.y = ty * scale;
    cone.castShadow = true;
    cone.receiveShadow = true;
    tree.add(cone);
  });
  houseGroup.add(tree);
}

function addPalm(px, pz, h = 4.2, thick = 1.0) {
  const palm = new THREE.Group();
  palm.position.set(px, 0, pz);
  const segs = 8;
  // Thick, Ringed, Curved Coconut Trunk
  for (let i = 0; i < segs; i++) {
    const t0 = i / segs;
    const rBot = (0.28 - t0 * 0.1) * thick;
    const rTop = (0.26 - t0 * 0.1) * thick;
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h / segs + 0.06, 12), barkMat);
    seg.position.set(Math.sin(t0 * 1.1) * 0.28, (i + 0.5) * (h / segs), 0);
    seg.rotation.z = -0.05;
    seg.castShadow = true;
    palm.add(seg);
  }
  const topX = Math.sin(1.1) * 0.28;
  // Cluster of Coconuts under Crown
  const cocoMat = new THREE.MeshStandardMaterial({ color: 0x4b321b, roughness: 0.75 });
  [[0.14, -0.12, 0.1], [-0.14, -0.14, 0.12], [0.02, -0.15, -0.14]].forEach(([cx, cy, cz]) => {
    const coco = new THREE.Mesh(new THREE.SphereGeometry(0.11 * thick, 10, 10), cocoMat);
    coco.position.set(topX + cx, h + cy, cz);
    coco.castShadow = true;
    palm.add(coco);
  });
  // 12 Realistic Feathered Pinnate Coconut Fronds (Central Rib + Drooping Leaflets!)
  for (let a = 0; a < 12; a++) {
    const ang = (a / 12) * Math.PI * 2;
    const frondGrp = new THREE.Group();
    frondGrp.position.set(topX, h, 0);
    frondGrp.rotation.y = ang;
    // Curved central rib/stem
    for (let s = 0; s < 5; s++) {
      const dist = (s + 0.5) * 0.48 * thick;
      const dropY = 0.22 - s * s * 0.045;
      const rib = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.024, 0.52 * thick, 6), leafMat);
      rib.position.set(0, dropY, dist);
      rib.rotation.x = Math.PI / 2 + s * 0.12;
      frondGrp.add(rib);

      // Left & right pinnate leaflets per segment
      [-1, 1].forEach(side => {
        for (let k = 0; k < 2; k++) {
          const leaflet = new THREE.Mesh(new THREE.ConeGeometry(0.035 * thick, 0.55 * thick, 4), k === 0 ? leafMat : leafLightMat);
          leaflet.position.set(side * 0.22 * thick, dropY - 0.14, dist + k * 0.2 * thick);
          leaflet.rotation.z = side * -1.15;
          leaflet.rotation.x = 0.3;
          leaflet.castShadow = true;
          frondGrp.add(leaflet);
        }
      });
    }
    palm.add(frondGrp);
  }
  houseGroup.add(palm);
}

addPalm(5.6, 3.6, 3.2, 0.9);
addPalm(10.8, 5.4, 4.0, 1.0);
// Tall, Thick Backyard Coconut Trees (2 Christmas trees removed from backyard!)
addPalm(-6.5, -7.6, 6.4, 1.25);
addPalm(4.8, -7.8, 7.0, 1.3);
addPalm(9.5, -7.5, 6.0, 1.2);
addChristmasTree(11.2, -4.4, 1.35);
addChristmasTree(8.6, 7.0, 1.1);

// Realistic Articulated 3D People (With Facial Features & Poses!)
function buildRealisticPerson({ x, y, z, rotY, shirtHex, pantsHex, hairHex, skinHex = 0xdfb18b, scale = 1.0, pose = 'stand', isWoman = false }) {
  const p = new THREE.Group();
  p.position.set(x, y, z);
  p.rotation.y = rotY;
  p.scale.setScalar(scale);

  const skinMat = new THREE.MeshStandardMaterial({ color: skinHex, roughness: 0.65 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: shirtHex, roughness: 0.72 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: pantsHex, roughness: 0.78 });
  const hairMat = new THREE.MeshStandardMaterial({ color: hairHex, roughness: 0.85 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x242628, roughness: 0.6 });
  const eyeWhite = new THREE.MeshStandardMaterial({ color: 0xffffff });
  const eyeDark = new THREE.MeshStandardMaterial({ color: 0x1b1817 });
  const lipMat = new THREE.MeshStandardMaterial({ color: 0xb86b64 });

  // Torso (slimmer waist if woman)
  const torso = addBox(p, isWoman ? 0.32 : 0.38, 0.54, 0.2, shirtMat, 0, pose === 'sit' ? 0.72 : 1.08, 0);

  // Legs (Seated vs Standing/Walking)
  const legL = new THREE.Group();
  const legR = new THREE.Group();
  if (pose === 'sit') {
    // Bent thighs forward + calves down
    [-0.1, 0.1].forEach((lx, idx) => {
      const grp = idx === 0 ? legL : legR;
      grp.position.set(lx, 0.48, 0.05);
      addCyl(grp, 0.068, 0.06, 0.42, pantsMat, 0, 0, 0.18, 10).rotation.x = Math.PI / 2;
      addCyl(grp, 0.058, 0.048, 0.42, pantsMat, 0, -0.2, 0.36, 10);
      addBox(grp, 0.1, 0.07, 0.19, shoeMat, 0, -0.42, 0.41);
      p.add(grp);
    });
  } else {
    [-0.1, 0.1].forEach((lx, idx) => {
      const grp = idx === 0 ? legL : legR;
      grp.position.set(lx, 0.8, 0);
      addCyl(grp, 0.065, 0.052, 0.76, pantsMat, 0, -0.38, 0, 10);
      addBox(grp, 0.1, 0.07, 0.2, shoeMat, 0, -0.76, 0.04);
      p.add(grp);
    });
  }

  // Arms (Pivoted at shoulders for animation!)
  const armL = new THREE.Group();
  const armR = new THREE.Group();
  const shoulderY = pose === 'sit' ? 0.94 : 1.3;
  armL.position.set(isWoman ? -0.21 : -0.24, shoulderY, 0);
  armR.position.set(isWoman ? 0.21 : 0.24, shoulderY, 0);
  [armL, armR].forEach(arm => {
    addCyl(arm, 0.048, 0.042, 0.5, shirtMat, 0, -0.24, 0, 10);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.044, 8, 8), skinMat);
    hand.position.set(0, -0.5, 0);
    arm.add(hand);
    p.add(arm);
  });

  if (pose === 'cook') {
    armR.rotation.x = -0.75; // Reaching out to pan
    armL.rotation.x = -0.45;
  } else if (pose === 'sit') {
    armL.rotation.x = -0.35;
    armR.rotation.x = -0.35;
  }

  // Head with Detailed Facial Features (Eyes, Nose, Smile, Hair)
  const headGrp = new THREE.Group();
  headGrp.position.set(0, pose === 'sit' ? 1.14 : 1.5, 0);
  addCyl(headGrp, 0.045, 0.05, 0.12, skinMat, 0, -0.11, 0, 8);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.125, 16, 16), skinMat);
  skull.castShadow = true;
  headGrp.add(skull);

  // Eyes, Nose & Mouth (facing +Z)
  [-0.042, 0.042].forEach(ex => {
    const ew = new THREE.Mesh(new THREE.SphereGeometry(0.017, 8, 8), eyeWhite);
    ew.position.set(ex, 0.018, 0.112);
    headGrp.add(ew);
    const ed = new THREE.Mesh(new THREE.SphereGeometry(0.01, 8, 8), eyeDark);
    ed.position.set(ex, 0.018, 0.123);
    headGrp.add(ed);
    const brow = addBox(headGrp, 0.032, 0.008, 0.01, hairMat, ex, 0.042, 0.118, false, false);
  });
  addBox(headGrp, 0.018, 0.038, 0.025, skinMat, 0, -0.005, 0.122, false, false); // Nose
  addBox(headGrp, 0.042, 0.012, 0.012, lipMat, 0, -0.048, 0.118, false, false);  // Smile

  // Hair
  const hairTop = new THREE.Mesh(new THREE.SphereGeometry(0.132, 14, 14, 0, Math.PI * 2, 0, Math.PI * 0.58), hairMat);
  hairTop.position.set(0, 0.02, -0.01);
  headGrp.add(hairTop);
  if (isWoman) {
    // Back hair / bun
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 10), hairMat);
    bun.position.set(0, 0.01, -0.13);
    headGrp.add(bun);
  }
  p.add(headGrp);

  p.userData = { armL, armR, legL, legR, headGrp, torso };
  return p;
}

// 1. Man Sitting ON the Living Room Sofa Watching TV (1F)
const manSitting = buildRealisticPerson({
  x: -2.43, y: 0.24, z: -0.8, rotY: -Math.PI / 2,
  shirtHex: 0x3a5268, pantsHex: 0x26282a, hairHex: 0x1e1815, pose: 'sit'
});
firstFloorGroup.add(manSitting);

// 2. Woman Cooking at Kitchen Stove (1F)
const womanCooking = buildRealisticPerson({
  x: 3.5, y: 0.12, z: -3.22, rotY: Math.PI,
  shirtHex: 0xc97b5b, pantsHex: 0x2b3238, hairHex: 0x3b2416, scale: 0.95, pose: 'cook', isWoman: true
});
firstFloorGroup.add(womanCooking);
// Frying Pan on Stove Burner
addCyl(firstFloorGroup, 0.16, 0.14, 0.05, mats.trim, 3.5, 0.99, -3.72, 14);
addBox(firstFloorGroup, 0.04, 0.03, 0.22, mats.trim, 3.5, 1.0, -3.52);

// 3. Child Playing in the Garden + Colorful Ball!
const childPlaying = buildRealisticPerson({
  x: 3.2, y: 0.06, z: 6.1, rotY: 0.6,
  shirtHex: 0x2e6f5e, pantsHex: 0x35475c, hairHex: 0x2c1d13, scale: 0.72, pose: 'stand'
});
houseGroup.add(childPlaying);
const playBall = new THREE.Mesh(
  new THREE.SphereGeometry(0.16, 14, 14),
  new THREE.MeshStandardMaterial({ color: 0xe66c3c, roughness: 0.4 })
);
playBall.position.set(3.8, 0.22, 6.4);
playBall.castShadow = true;
houseGroup.add(playBall);

// Warm Garden Pathway Bollard Lights
[[-2.8, 5.0], [-0.2, 5.0], [6.6, 3.6], [6.6, -2.2]].forEach(([bx, bz]) => {
  addCyl(houseGroup, 0.05, 0.06, 0.55, mats.trim, bx, 0.28, bz, 10);
  addCyl(houseGroup, 0.055, 0.055, 0.12, mats.lampGlow, bx, 0.58, bz, 10);
});

// =========================================================
// C. SCULPTED REALISTIC 3D SUV / CAR IN DRIVEWAY
// =========================================================
const autoGlassMat = new THREE.MeshStandardMaterial({ color: 0x162430, metalness: 0.85, roughness: 0.12 });

function buildCar(x, z, rotY = 0, bodyHex = 0x263832) {
  const car = new THREE.Group();
  car.position.set(x, 0.06, z);
  car.rotation.y = rotY;
  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyHex, metalness: 0.65, roughness: 0.25 });

  // Sleek beveled side-profile extruded along X-axis
  const shape = new THREE.Shape();
  shape.moveTo(-2.15, 0.22);
  shape.lineTo(2.15, 0.22);
  shape.lineTo(2.22, 0.52);
  shape.lineTo(2.05, 0.78);  // Front bumper / hood tip
  shape.lineTo(1.05, 0.88);  // Hood
  shape.lineTo(0.35, 1.38);  // Sloped windshield
  shape.lineTo(-1.25, 1.38); // Roofline
  shape.lineTo(-1.95, 0.92); // Rear hatch
  shape.lineTo(-2.18, 0.65); // Rear bumper
  shape.closePath();

  const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 1.76,
    bevelEnabled: true,
    bevelThickness: 0.09,
    bevelSize: 0.07,
    bevelSegments: 3
  });
  extrudeGeo.center();
  const body = new THREE.Mesh(extrudeGeo, bodyMat);
  body.rotation.y = -Math.PI / 2;
  body.position.y = 0.76;
  body.castShadow = true;
  body.receiveShadow = true;
  car.add(body);

  // Proper Exterior Front Windshield, Rear Window & Left/Right Side Windows
  const frontGlass = addBox(car, 1.54, 0.58, 0.05, autoGlassMat, 0, 1.13, 0.74, false, false);
  frontGlass.rotation.x = -0.82;
  const rearGlass = addBox(car, 1.54, 0.58, 0.05, autoGlassMat, 0, 1.15, -1.62, false, false);
  rearGlass.rotation.x = 0.86;
  [-0.95, 0.95].forEach(sx => {
    addBox(car, 0.04, 0.38, 1.45, autoGlassMat, sx, 1.14, -0.45, false, false);
  });

  // Prominent Side Mirrors (Housing + Mirror Face)
  [-1.06, 1.06].forEach(mx => {
    addBox(car, 0.24, 0.14, 0.16, bodyMat, mx, 0.92, 0.65);
    addBox(car, 0.18, 0.1, 0.03, mats.steel, mx, 0.92, 0.56);
  });
  // Front Grille & LED Headlights + Rear Lightbar
  addBox(car, 0.95, 0.22, 0.06, mats.trim, 0, 0.52, 2.22);
  addBox(car, 0.42, 0.1, 0.08, mats.headlight, -0.66, 0.68, 2.18);
  addBox(car, 0.42, 0.1, 0.08, mats.headlight, 0.66, 0.68, 2.18);
  addBox(car, 1.5, 0.09, 0.08, mats.taillight, 0, 0.76, -2.22);

  // 4 Alloy Wheels with Chrome Rims
  [[-0.92, 1.32], [0.92, 1.32], [-0.92, -1.32], [0.92, -1.32]].forEach(([wx, wz]) => {
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.25, 22), mats.tire);
    tire.rotation.z = Math.PI / 2;
    tire.position.set(wx, 0.36, wz);
    tire.castShadow = true;
    car.add(tire);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.27, 16), mats.steel);
    rim.rotation.z = Math.PI / 2;
    rim.position.set(wx, 0.36, wz);
    car.add(rim);
  });
  return car;
}
houseGroup.add(buildCar(-7.2, 5.4, 0.05));

// =========================================================
// D. 1ST FLOOR (y = 0 to 3.0m) + ATTACHED GARAGE
// =========================================================
// 1F Living & Guest Bedroom Wood Floor (Left) & Kitchen & 1F Bath Tile (Right) with OPEN BASEMENT STAIRWELL (x: 0.65..1.75, z: -4.2..-1.0)!
addBox(firstFloorGroup, 5.4, 0.12, 11.2, mats.woodFloor, -2.6, 0.06, -2.65, false, true);
addBox(firstFloorGroup, 0.55, 0.12, 11.2, mats.tileFloor, 0.375, 0.06, -2.65, false, true);  // Strip left of stairwell (x: 0.1..0.65)
addBox(firstFloorGroup, 1.1, 0.12, 3.95, mats.tileFloor, 1.2, 0.06, 0.975, false, true);    // Front of stairwell (z: -1.0..2.95)
addBox(firstFloorGroup, 1.1, 0.12, 4.05, mats.tileFloor, 1.2, 0.06, -6.225, false, true);   // Back of stairwell (z: -8.25..-4.2)
addBox(firstFloorGroup, 3.85, 0.12, 11.2, mats.tileFloor, 3.675, 0.06, -2.65, false, true); // Right tile floor (x: 1.75..5.6)

// Attached Garage Wing (Left: x = -9.8..-5.2) with Epoxy Floor + Dedicated Garage Roof!
addBox(firstFloorGroup, 4.6, 0.1, 7.2, mats.epoxy, -7.5, 0.05, -0.6, false, true);
addBox(firstFloorGroup, 4.6, 2.9, 0.24, mats.stone, -7.5, 1.45, -4.2); // Garage back wall
addBox(firstFloorGroup, 0.24, 2.9, 7.2, mats.stone, -9.8, 1.45, -0.6); // Garage left wall
addBox(firstFloorGroup, 4.6, 0.55, 0.24, mats.stone, -7.5, 2.65, 2.9); // Garage header
addBox(firstFloorGroup, 3.4, 1.1, 0.1, mats.trim, -7.5, 2.0, 2.85);   // Half-open ribbed garage door!
addBox(firstFloorGroup, 1.4, 0.9, 0.6, mats.cabinet, -8.8, 0.45, -3.6); // Garage workbench
// Dedicated Standing-Seam Garage Roof + Timber Soffit
const garRoof = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.16, 7.8), mats.roof);
garRoof.position.set(-7.5, 3.12, -0.6);
garRoof.rotation.z = 0.12;
garRoof.castShadow = true;
garRoof.receiveShadow = true;
firstFloorGroup.add(garRoof);
const garSoffit = new THREE.Mesh(new THREE.BoxGeometry(4.9, 0.08, 7.6), mats.soffit);
garSoffit.position.set(-7.5, 3.02, -0.6);
garSoffit.rotation.z = 0.12;
firstFloorGroup.add(garSoffit);

// 1F Exterior Villa Walls
addBox(firstFloorGroup, 1.8, 3.0, 0.24, mats.stone, -4.4, 1.5, 2.9);
addBox(firstFloorGroup, 1.0, 2.35, 0.14, mats.trim, -1.6, 1.18, 2.9); // Front Entry Door
addBox(firstFloorGroup, 1.0, 0.65, 0.24, mats.stone, -1.6, 2.68, 2.9);
addBox(firstFloorGroup, 5.6, 2.55, 0.08, mats.glass, 2.2, 1.42, 2.9, false, false);
addBox(firstFloorGroup, 5.7, 0.12, 0.2, mats.trim, 2.2, 2.75, 2.9);
addBox(firstFloorGroup, 0.1, 2.55, 0.16, mats.trim, 2.2, 1.42, 2.9);
addBox(firstFloorGroup, 0.9, 3.0, 0.24, mats.batten, 5.25, 1.5, 2.9);
addBox(firstFloorGroup, 0.24, 3.0, 11.2, mats.stone, -5.2, 1.5, -2.65);
addBox(firstFloorGroup, 0.24, 3.0, 11.2, mats.batten, 5.55, 1.5, -2.65);
addBox(firstFloorGroup, 11.0, 3.0, 0.24, mats.batten, 0.18, 1.5, -8.2);
// 1F Exterior Architectural Windows, River-Stone Wainscoting, Corner Trim & Sconces (Left, Right & Back!)
// River-stone lower wainscoting on Right & Back walls
addBox(firstFloorGroup, 0.28, 0.9, 11.2, mats.stone, 5.56, 0.45, -2.65);
addBox(firstFloorGroup, 11.0, 0.9, 0.28, mats.stone, 0.18, 0.45, -8.22);

// Vertical Corner Trim Boards + Horizontal 1F/2F Belly-Band Trim
[[-5.24, 2.94], [5.58, 2.94], [-5.24, -8.24], [5.58, -8.24]].forEach(([cx, cz]) => {
  addBox(firstFloorGroup, 0.18, 3.05, 0.18, mats.trim, cx, 1.52, cz);
  addBox(secondFloorGroup, 0.18, 2.65, 0.18, mats.trim, cx, 4.42, cz);
});
addBox(secondFloorGroup, 0.3, 0.18, 11.3, mats.trim, -5.22, 3.08, -2.65);
addBox(secondFloorGroup, 0.3, 0.18, 11.3, mats.trim, 5.57, 3.08, -2.65);
addBox(secondFloorGroup, 11.1, 0.18, 0.3, mats.trim, 0.18, 3.08, -8.22);

// Helper for Framed Exterior Windows with Sills, Mullions & Timber Shutters
function addExtWindow(parent, x, y, z, w, h, rotY = 0) {
  const win = new THREE.Group();
  win.position.set(x, y, z);
  win.rotation.y = rotY;
  addBox(win, w + 0.14, h + 0.14, 0.08, mats.trim, 0, 0, 0);
  addBox(win, w, h, 0.1, mats.lampGlow, 0, 0, 0.01);
  addBox(win, 0.05, h, 0.12, mats.trim, 0, 0, 0.02); // Center mullion
  addBox(win, w + 0.22, 0.08, 0.18, mats.counter, 0, -h / 2 - 0.06, 0.04); // Sill
  // Architectural Timber Shutters flanking each window
  [-w / 2 - 0.22, w / 2 + 0.22].forEach(sx => {
    addBox(win, 0.26, h + 0.04, 0.06, mats.soffit, sx, 0, 0.01);
  });
  parent.add(win);
}

// Right Side Exterior Windows (1F Kitchen/Bath + 2F Bath/Study) + Wall Sconces
[-0.4, -2.6, -6.2].forEach(wz => {
  addExtWindow(firstFloorGroup, 5.65, 1.65, wz, 1.35, 1.15, Math.PI / 2);
  addExtWindow(secondFloorGroup, 5.65, 4.45, wz, 1.35, 1.15, Math.PI / 2);
  addBox(firstFloorGroup, 0.1, 0.22, 0.14, mats.lampGlow, 5.68, 1.65, wz + 0.95);
});

// Left Side Exterior Windows (1F Guest Bed + 2F Bedroom/Study)
addExtWindow(firstFloorGroup, -5.3, 1.65, -6.4, 1.5, 1.2, -Math.PI / 2);
addExtWindow(secondFloorGroup, -5.3, 4.45, -2.4, 1.4, 1.15, -Math.PI / 2);
addExtWindow(secondFloorGroup, -5.3, 4.45, -6.4, 1.5, 1.15, -Math.PI / 2);

// Back Exterior Windows (1F Guest Bed/Bath + 2F Study Panoramic) + Sconces
[-3.2, 2.2].forEach(wx => {
  addExtWindow(firstFloorGroup, wx, 1.65, -8.32, 1.6, 1.2, Math.PI);
  addBox(firstFloorGroup, 0.14, 0.22, 0.1, mats.lampGlow, wx + 1.1, 1.65, -8.34);
});
addExtWindow(secondFloorGroup, -2.2, 4.45, -8.32, 2.2, 1.2, Math.PI);
addExtWindow(secondFloorGroup, 2.5, 4.45, -8.32, 1.5, 1.2, Math.PI);

// Seamless Roof Gutters & Downspouts along Left & Right Eaves
addBox(roofGroup, 0.14, 0.12, 13.4, mats.trim, -6.05, 5.45, -2.65);
addBox(roofGroup, 0.14, 0.12, 13.4, mats.trim, 6.4, 5.45, -2.65);
addBox(firstFloorGroup, 0.1, 5.4, 0.1, mats.trim, 5.68, 2.7, 2.7);
addBox(firstFloorGroup, 0.1, 5.4, 0.1, mats.trim, 5.68, 2.7, -8.0);

// Front Entry Architectural Details: Carriage Lanterns, Illuminated House Number Plaque, Window Flower Box & Eave Downlights
[-2.25, -0.95].forEach(lx => {
  addBox(firstFloorGroup, 0.14, 0.24, 0.12, mats.trim, lx, 1.8, 3.0);
  addBox(firstFloorGroup, 0.09, 0.16, 0.08, mats.lampGlow, lx, 1.8, 3.03);
});
// Door Handle + Stone Threshold + Illuminated Address Plaque ("1986")
addBox(firstFloorGroup, 0.04, 0.42, 0.06, mats.steel, -1.25, 1.15, 2.98);
addBox(firstFloorGroup, 1.4, 0.1, 0.55, mats.stone, -1.6, 0.06, 3.15);
addBox(firstFloorGroup, 0.48, 0.26, 0.06, mats.trim, -4.8, 2.15, 3.63);
addBox(firstFloorGroup, 0.38, 0.16, 0.07, mats.lampGlow, -4.8, 2.15, 3.64);

// Front Porch Recessed Eave Downlights, Timber Knee Braces, Window Flower Box & Cedar Louvers
[-4.2, -2.4, -0.6, 1.4, 3.4, 5.0].forEach(dx => {
  addCyl(firstFloorGroup, 0.09, 0.09, 0.04, mats.lampGlow, dx, 2.98, 3.75, 10);
});
// Architectural Timber Knee Braces on Front Columns
[-4.8, 0.2, 5.1].forEach(cx => {
  const br = addBox(firstFloorGroup, 0.14, 0.65, 0.14, mats.soffit, cx, 2.75, 3.05);
  br.rotation.x = 0.72;
});
// Front Window Planter Box with Blooms + Cedar Louver Accent Panel
addBox(firstFloorGroup, 1.8, 0.24, 0.34, mats.bedFrame, 2.3, 0.68, 3.06);
[1.6, 2.0, 2.4, 2.8].forEach((fx, fi) => {
  const bl = new THREE.Mesh(new THREE.DodecahedronGeometry(0.11, 0), [flowerPink, flowerYellow, flowerBlue, flowerWhite][fi]);
  bl.position.set(fx, 0.86, 3.08);
  firstFloorGroup.add(bl);
});
for (let ly = 0.9; ly <= 2.7; ly += 0.22) {
  addBox(firstFloorGroup, 0.75, 0.06, 0.06, mats.soffit, 5.25, ly, 3.04);
}

// 2F Balcony Overhead Timber Pergola Beams + Balcony Wall Sconce
for (let bx = -4.6; bx <= -0.6; bx += 0.8) {
  addBox(secondFloorGroup, 0.12, 0.14, 1.6, mats.soffit, bx, 5.45, 3.6);
}
addBox(secondFloorGroup, 5.0, 0.16, 0.14, mats.soffit, -2.6, 5.42, 4.35);
addBox(secondFloorGroup, 0.14, 0.22, 0.1, mats.lampGlow, -4.2, 4.6, 3.04);

// 1F Interior Partition Walls (wide clear 1F Bedroom doorway x: -2.6..-0.95; solid Kitchen/Bath wall x: 0.1..5.55)
addBox(firstFloorGroup, 2.6, 2.9, 0.16, mats.wallIn, -3.9, 1.45, -4.5);
addBox(firstFloorGroup, 5.5, 2.9, 0.16, mats.wallIn, 2.85, 1.45, -4.5);
addBox(firstFloorGroup, 0.16, 2.9, 2.6, mats.wallIn, 0.1, 1.45, -6.9);

// Glass/Wood Side Safety Railing Separating Hallway Basement Stairwell from Kitchen Island (front z = -1.0 left OPEN to walk out!)
addBox(firstFloorGroup, 0.05, 0.95, 3.25, mats.glass, 1.78, 0.55, -2.6, false, false);
addBox(firstFloorGroup, 0.07, 0.06, 3.3, mats.trim, 1.78, 1.04, -2.6);

// =========================================================
// REUSABLE DESIGNER BEDROOM & LUXURY SPA BATHROOM BUILDERS
// =========================================================
function buildColorfulBedroom(parent, baseY, centerZ, duvetMat, accentMat, offsetX = 0) {
  // Plush Area Rug under Bed
  addBox(parent, 3.0, 0.03, 2.8, mats.rug, -2.8 + offsetX, baseY + 0.07, centerZ + 0.2, false, true);
  // Upholstered Bed Frame + Mattress + Colorful Duvet & Throw Blanket
  addBox(parent, 2.15, 0.3, 2.3, mats.bedFrame, -2.8 + offsetX, baseY + 0.22, centerZ);
  addBox(parent, 2.02, 0.24, 2.2, mats.bedding, -2.8 + offsetX, baseY + 0.48, centerZ);
  addBox(parent, 2.06, 0.18, 1.48, duvetMat, -2.8 + offsetX, baseY + 0.54, centerZ + 0.36);
  addBox(parent, 2.08, 0.08, 0.52, accentMat, -2.8 + offsetX, baseY + 0.62, centerZ + 0.75); // Colorful foot throw
  addBox(parent, 2.25, 1.18, 0.16, duvetMat, -2.8 + offsetX, baseY + 0.68, centerZ - 1.18);  // Velvet Headboard
  // 4 Layered Pillows (2 white + 2 colorful accent)
  [-3.25 + offsetX, -2.35 + offsetX].forEach(px => addBox(parent, 0.68, 0.14, 0.38, mats.bedding, px, baseY + 0.66, centerZ - 0.85));
  [-3.1 + offsetX, -2.5 + offsetX].forEach(px => {
    const ap = addBox(parent, 0.44, 0.14, 0.28, accentMat, px, baseY + 0.72, centerZ - 0.65);
    ap.rotation.x = -0.3;
  });
  // Framed Art Above Headboard
  addBox(parent, 1.2, 0.75, 0.04, mats.bedFrame, -2.8 + offsetX, baseY + 1.75, centerZ - 1.22);
  addBox(parent, 1.06, 0.62, 0.05, accentMat, -2.8 + offsetX, baseY + 1.75, centerZ - 1.21);
  // 2 Nightstands + Glowing Lamps
  [-4.15 + offsetX, -1.45 + offsetX].forEach(nx => {
    addBox(parent, 0.55, 0.52, 0.48, mats.bedFrame, nx, baseY + 0.34, centerZ - 0.95);
    addCyl(parent, 0.04, 0.07, 0.24, mats.trim, nx, baseY + 0.72, centerZ - 0.95, 10);
    addCyl(parent, 0.14, 0.18, 0.22, mats.lampGlow, nx, baseY + 0.92, centerZ - 0.95, 14);
  });
  // Oak Wardrobe
  addBox(parent, 0.65, 2.1, 1.7, mats.bedFrame, -4.75, baseY + 1.1, centerZ + 0.4);
}

function buildLuxuryBath(parent, baseY, wallZ, tubZ) {
  // Double Quartz Vanity + 6 Drawers + Chrome Handles + 2 Vessel Sinks + Arched Mirrors + Sconces
  addBox(parent, 2.3, 0.86, 0.64, mats.cabinet, 2.3, baseY + 0.48, wallZ + 0.35);
  addBox(parent, 2.36, 0.07, 0.68, mats.counter, 2.3, baseY + 0.94, wallZ + 0.35);
  [1.7, 2.9].forEach(sx => {
    addCyl(parent, 0.23, 0.18, 0.13, mats.counter, sx, baseY + 1.03, wallZ + 0.38, 16);
    addCyl(parent, 0.02, 0.02, 0.26, mats.steel, sx, baseY + 1.1, wallZ + 0.18, 8);
    addBox(parent, 0.72, 0.95, 0.05, mats.lampGlow, sx, baseY + 1.62, wallZ + 0.05); // Backlit Mirror
    addBox(parent, 0.76, 0.99, 0.03, mats.trim, sx, baseY + 1.62, wallZ + 0.04);
  });
  // Freestanding Sculpted Soaking Tub + Water + Floor Filler + Bath Tray + Mat
  addBox(parent, 1.7, 0.56, 0.88, mats.counter, 2.0, baseY + 0.34, tubZ);
  addBox(parent, 1.48, 0.1, 0.68, mats.glass, 2.0, baseY + 0.58, tubZ, false, false);
  addBox(parent, 0.28, 0.04, 0.86, mats.bedFrame, 2.0, baseY + 0.64, tubZ); // Wooden bath caddy
  addCyl(parent, 0.025, 0.03, 0.88, mats.steel, 1.05, baseY + 0.48, tubZ, 8);
  addBox(parent, 1.0, 0.03, 0.58, mats.rug, 2.0, baseY + 0.08, tubZ - 0.75, false, true);
  // Large Tiled Walk-In Glass Shower + Niche + Bench + Rainfall Head
  addBox(parent, 1.7, 2.4, 0.08, mats.backsplash, 4.65, baseY + 1.25, wallZ + 0.06);
  addBox(parent, 0.08, 2.4, 1.7, mats.backsplash, 5.42, baseY + 1.25, wallZ + 0.9);
  addBox(parent, 0.42, 0.45, 1.4, mats.counter, 5.2, baseY + 0.28, wallZ + 0.9); // Quartz shower bench
  addCyl(parent, 0.16, 0.16, 0.04, mats.steel, 4.75, baseY + 2.2, wallZ + 0.8, 14);
  addBox(parent, 1.7, 2.35, 0.06, mats.glass, 4.65, baseY + 1.22, wallZ + 1.72, false, false);
  addBox(parent, 0.06, 2.35, 1.7, mats.glass, 3.8, baseY + 1.22, wallZ + 0.9, false, false);
  // Modern Toilet + Towel Rack with Colorful Towels
  addCyl(parent, 0.2, 0.16, 0.4, mats.counter, 0.8, baseY + 0.26, wallZ + 0.35, 14);
  addBox(parent, 0.42, 0.45, 0.22, mats.counter, 0.8, baseY + 0.52, wallZ + 0.14);
  addBox(parent, 0.05, 0.04, 0.68, mats.steel, 3.6, baseY + 1.15, tubZ);
  addBox(parent, 0.08, 0.46, 0.5, mats.duvet, 3.58, baseY + 0.9, tubZ);
}

// 1F GUEST BEDROOM & 1F LUXURY BATHROOM (Restored!)
buildColorfulBedroom(firstFloorGroup, 0.06, -6.5, sofaVelvet, pillowCoral);
buildLuxuryBath(firstFloorGroup, 0.06, -8.1, -5.6);

// 1F Gourmet Kitchen (Right) — French-Door Fridge, Induction Cooktop, Utensils, Shaker Pulls & Gooseneck Faucet
addBox(firstFloorGroup, 3.6, 0.9, 0.72, mats.cabinet, 3.6, 0.45, -3.95);
addBox(firstFloorGroup, 3.66, 0.07, 0.76, mats.counter, 3.6, 0.93, -3.95);
addBox(firstFloorGroup, 3.6, 0.85, 0.06, mats.backsplash, 3.6, 1.38, -4.28); // Subway Tile Backsplash
addBox(firstFloorGroup, 3.6, 0.95, 0.42, mats.cabinet, 3.6, 2.25, -4.08);
// Cabinet Chrome Handles along upper & lower shaker doors
[2.1, 2.6, 4.4, 4.9].forEach(hx => {
  addBox(firstFloorGroup, 0.03, 0.18, 0.03, mats.steel, hx, 1.95, -3.85);
  addBox(firstFloorGroup, 0.03, 0.16, 0.03, mats.steel, hx, 0.68, -3.57);
});

// Glass Induction Cooktop + 4 Glowing Induction Burners + Pot & Kettle
addBox(firstFloorGroup, 0.95, 0.95, 0.74, mats.cabinet, 3.5, 0.48, -3.94);
addBox(firstFloorGroup, 0.86, 0.04, 0.62, mats.trim, 3.5, 0.98, -3.94); // Black induction glass
const burnerMat = new THREE.MeshStandardMaterial({ color: 0xff4e26, emissive: 0xff3b14, emissiveIntensity: 0.9 });
[[3.3, -4.08], [3.7, -4.08], [3.3, -3.8], [3.7, -3.8]].forEach(([bx, bz]) => {
  addCyl(firstFloorGroup, 0.11, 0.11, 0.01, burnerMat, bx, 1.01, bz, 16);
});
// Simmering Stock Pot & Kettle on Induction Burners
addCyl(firstFloorGroup, 0.14, 0.13, 0.16, mats.steel, 3.3, 1.09, -4.08, 16);
addCyl(firstFloorGroup, 0.11, 0.13, 0.16, pillowCoral, 3.7, 1.09, -3.8, 14);
addBox(firstFloorGroup, 0.92, 0.55, 0.5, mats.steel, 3.5, 2.15, -4.0); // Range Hood

// Wall-Mounted Utensil Rack (Ladle, Spatula, Whisk) + Spice Shelf
addBox(firstFloorGroup, 0.85, 0.03, 0.04, mats.steel, 4.65, 1.52, -4.24);
[4.4, 4.65, 4.9].forEach((ux, ui) => {
  addCyl(firstFloorGroup, 0.012, 0.012, 0.24, mats.steel, ux, 1.38, -4.22, 6);
  addBox(firstFloorGroup, 0.06, 0.08, 0.02, ui === 1 ? pillowMustard : mats.steel, ux, 1.24, -4.22);
});
addBox(firstFloorGroup, 0.75, 0.04, 0.16, mats.bedFrame, 2.35, 1.48, -4.2);
[2.1, 2.35, 2.6].forEach((sx, si) => {
  addCyl(firstFloorGroup, 0.04, 0.04, 0.11, [pillowCoral, pillowMustard, leafMat][si], sx, 1.56, -4.2, 10);
});

// French-Door Stainless Refrigerator (Placed at x = 2.15 so hallway Basement stairwell is 100% clear!)
addBox(firstFloorGroup, 1.05, 2.18, 0.8, mats.steel, 2.15, 1.09, -3.92);
addBox(firstFloorGroup, 0.02, 1.45, 0.04, mats.trim, 2.15, 1.45, -3.5);
addBox(firstFloorGroup, 1.05, 0.02, 0.04, mats.trim, 2.15, 0.72, -3.5);
addBox(firstFloorGroup, 0.03, 0.65, 0.04, mats.counter, 2.05, 1.45, -3.48);
addBox(firstFloorGroup, 0.03, 0.65, 0.04, mats.counter, 2.25, 1.45, -3.48);
addBox(firstFloorGroup, 0.24, 0.36, 0.03, mats.trim, 1.88, 1.42, -3.5);

// Right Counter + Backsplash + Dishwasher + Sink + Gooseneck Faucet + Knife Block + Cutting Board + Coffee Maker
addBox(firstFloorGroup, 0.72, 0.9, 3.6, mats.cabinet, 5.1, 0.45, -1.8);
addBox(firstFloorGroup, 0.76, 0.07, 3.64, mats.counter, 5.1, 0.93, -1.8);
addBox(firstFloorGroup, 0.06, 0.85, 3.6, mats.backsplash, 5.4, 1.38, -1.8);
addBox(firstFloorGroup, 0.68, 0.82, 0.65, mats.steel, 5.05, 0.42, -2.75); // Stainless Dishwasher
addBox(firstFloorGroup, 0.54, 0.06, 0.8, mats.steel, 5.05, 0.97, -1.9);   // Undermount Sink Basin
// Curved Gooseneck Pull-Down Faucet + Soap Dispenser
addCyl(firstFloorGroup, 0.022, 0.025, 0.38, mats.steel, 5.28, 1.15, -1.9, 10);
addBox(firstFloorGroup, 0.16, 0.03, 0.03, mats.steel, 5.2, 1.34, -1.9);
addCyl(firstFloorGroup, 0.018, 0.022, 0.08, mats.steel, 5.12, 1.3, -1.9, 8);
addCyl(firstFloorGroup, 0.03, 0.03, 0.12, mats.counter, 5.28, 1.03, -1.62, 8); // Soap dispenser
// Wooden Cutting Board + Knife Block + Espresso Maker
addBox(firstFloorGroup, 0.34, 0.03, 0.44, mats.bedFrame, 5.05, 0.99, -1.15);
addBox(firstFloorGroup, 0.18, 0.24, 0.16, mats.bedFrame, 5.22, 1.08, -2.75);
addBox(firstFloorGroup, 0.28, 0.34, 0.24, mats.trim, 5.1, 1.14, -0.55);

// Large Quartz Waterfall Island + 4 Barstools + Colorful Fruit Bowl + 3 Pendant Lights (Shifted right to x = 3.35, clear of Basement stairwell!)
addBox(firstFloorGroup, 1.15, 0.9, 2.8, mats.cabinet, 3.35, 0.45, -1.1);
addBox(firstFloorGroup, 1.28, 0.08, 2.9, mats.counter, 3.35, 0.94, -1.1);
addCyl(firstFloorGroup, 0.24, 0.14, 0.12, mats.bedFrame, 3.35, 1.04, -0.6, 12);
[[3.3, 1.1, -0.56, flowerPink], [3.41, 1.1, -0.62, flowerYellow], [3.35, 1.12, -0.64, leafLightMat]].forEach(([fx, fy, fz, fm]) => {
  const fr = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), fm);
  fr.position.set(fx, fy, fz);
  firstFloorGroup.add(fr);
});
[-2.1, -1.4, -0.7, 0.0].forEach(sz => {
  addCyl(firstFloorGroup, 0.19, 0.19, 0.06, mats.bedFrame, 2.52, 0.66, sz, 14);
  addCyl(firstFloorGroup, 0.03, 0.03, 0.64, mats.trim, 2.52, 0.33, sz, 8);
});
[-1.9, -1.1, -0.3].forEach(pz => {
  addCyl(firstFloorGroup, 0.015, 0.015, 0.65, mats.trim, 3.35, 2.55, pz, 8);
  addCyl(firstFloorGroup, 0.14, 0.22, 0.18, mats.lampGlow, 3.35, 2.18, pz, 14);
});

// 1F Living Room (Left) — Colorful Sectional Sofa Facing TV, Pillows, Angry-Bird Poster, Laptop & Water Glass
addBox(firstFloorGroup, 3.6, 0.03, 2.9, mats.rug, -2.7, 0.13, -0.8, false, true);

// Main Sofa Facing TV (-X) shifted left to x = -2.40 so hallway (x: -1.85..-0.9) is wide open to 1F Bedroom!
addBox(firstFloorGroup, 0.95, 0.22, 2.7, sofaVelvet, -2.40, 0.24, -0.8); // Base frame
[-1.65, -0.8, 0.05].forEach(sz => {
  addBox(firstFloorGroup, 0.82, 0.16, 0.8, sofaVelvet, -2.43, 0.42, sz);
});
addBox(firstFloorGroup, 0.24, 0.56, 2.7, sofaVelvet, -2.01, 0.62, -0.8); // Backrest
addBox(firstFloorGroup, 0.95, 0.44, 0.2, sofaVelvet, -2.40, 0.52, -2.1); // Left armrest
addBox(firstFloorGroup, 0.95, 0.44, 0.2, sofaVelvet, -2.40, 0.52, 0.5);  // Right armrest
// Chaise / L-extension along z = -1.85
addBox(firstFloorGroup, 1.4, 0.36, 0.9, sofaVelvet, -3.45, 0.32, -1.85);
addBox(firstFloorGroup, 1.4, 0.52, 0.22, sofaVelvet, -3.45, 0.58, -2.22);

// Colorful Angled Throw Pillows
[
  [-2.21, 0.62, -1.75, pillowMustard, 0.22],
  [-2.21, 0.62, -1.42, pillowCoral, -0.18],
  [-2.21, 0.62, -0.15, pillowCream, 0.25],
  [-2.21, 0.62, 0.18, pillowMustard, -0.2],
  [-3.30, 0.62, -2.02, pillowCoral, 0.15],
  [-3.75, 0.62, -2.02, pillowCream, -0.18]
].forEach(([px, py, pz, pmat, rz]) => {
  const pil = addBox(firstFloorGroup, 0.14, 0.34, 0.34, pmat, px, py, pz);
  pil.rotation.z = rz;
});

// Coffee Table + Tray + Candle
addBox(firstFloorGroup, 0.85, 0.32, 1.35, mats.bedFrame, -3.75, 0.28, -0.65);
addBox(firstFloorGroup, 0.38, 0.04, 0.45, mats.counter, -3.75, 0.46, -0.65);
addCyl(firstFloorGroup, 0.05, 0.05, 0.1, mats.lampGlow, -3.75, 0.52, -0.65, 10);

// Fireplace Media Wall + Live Animated TV Screen + Hearth
addBox(firstFloorGroup, 0.42, 2.9, 1.8, mats.stone, -4.9, 1.45, -0.8);
addBox(firstFloorGroup, 0.08, 0.88, 1.52, mats.trim, -4.65, 1.55, -0.8);
addBox(firstFloorGroup, 0.09, 0.78, 1.42, tvScreenMat, -4.63, 1.55, -0.8);
addBox(firstFloorGroup, 0.12, 0.35, 0.95, mats.lampGlow, -4.66, 0.65, -0.8);

// Warm Floor Lamp beside Sofa
addCyl(firstFloorGroup, 0.03, 0.18, 1.55, mats.trim, -4.45, 0.85, -2.45, 10);
addCyl(firstFloorGroup, 0.18, 0.24, 0.32, mats.lampGlow, -4.45, 1.68, -2.45, 14);

// Framed Poster on Living Room Wall (Colorful Angry-Bird Style Art!)
const posterTex = makeCanvasTex(256, 192, (ctx, w, h) => {
  ctx.fillStyle = '#f8f2e4';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#d93829'; // Red bird body
  ctx.beginPath();
  ctx.arc(128, 102, 54, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f5e6cc'; // Belly
  ctx.beginPath();
  ctx.arc(128, 132, 32, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#ffffff'; // Eyes
  ctx.beginPath();
  ctx.arc(108, 92, 12, 0, Math.PI * 2);
  ctx.arc(146, 92, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1b1817'; // Pupils & angry brows
  ctx.beginPath();
  ctx.arc(110, 92, 5, 0, Math.PI * 2);
  ctx.arc(144, 92, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 7;
  ctx.strokeStyle = '#1b1817';
  ctx.beginPath();
  ctx.moveTo(92, 74); ctx.lineTo(128, 86); ctx.lineTo(164, 74);
  ctx.stroke();
  ctx.fillStyle = '#f2a922'; // Beak
  ctx.beginPath();
  ctx.moveTo(116, 104); ctx.lineTo(140, 104); ctx.lineTo(128, 122);
  ctx.closePath();
  ctx.fill();
}, 1, 1);
const posterMat = new THREE.MeshStandardMaterial({ map: posterTex, roughness: 0.4 });
addBox(firstFloorGroup, 1.4, 1.0, 0.05, mats.bedFrame, -3.85, 1.85, -4.42);
addBox(firstFloorGroup, 1.24, 0.86, 0.06, posterMat, -3.85, 1.85, -4.40);

// Study / Dining Table + 4 Chairs + Open Laptop + Glass of Water (Shifted left so Front Door opens to clear foyer!)
addBox(firstFloorGroup, 1.55, 0.06, 0.95, mats.bedFrame, -3.55, 0.76, 1.45);
addCyl(firstFloorGroup, 0.05, 0.05, 0.72, mats.trim, -4.0, 0.38, 1.45, 8);
addCyl(firstFloorGroup, 0.05, 0.05, 0.72, mats.trim, -3.1, 0.38, 1.45, 8);
[[-3.95, 0.9], [-3.15, 0.9], [-3.95, 2.0], [-3.15, 2.0]].forEach(([cx, cz]) => {
  addBox(firstFloorGroup, 0.38, 0.05, 0.38, sofaVelvet, cx, 0.46, cz);
  addBox(firstFloorGroup, 0.38, 0.42, 0.05, sofaVelvet, cx, 0.68, cz + (cz < 1.45 ? -0.17 : 0.17));
});
// Open Laptop on Table
addBox(firstFloorGroup, 0.44, 0.025, 0.3, mats.steel, -3.75, 0.8, 1.45);
const lapScreen = addBox(firstFloorGroup, 0.44, 0.28, 0.02, mats.trim, -3.75, 0.94, 1.3);
lapScreen.rotation.x = -0.22;
addBox(firstFloorGroup, 0.4, 0.24, 0.022, tvScreenMat, -3.75, 0.94, 1.31).rotation.x = -0.22;
// Glass of Water on Table
addCyl(firstFloorGroup, 0.045, 0.038, 0.14, mats.glass, -3.25, 0.86, 1.52, 12);
addCyl(firstFloorGroup, 0.038, 0.034, 0.09, new THREE.MeshStandardMaterial({ color: 0x9cd6f7, transparent: true, opacity: 0.65 }), -3.25, 0.84, 1.52, 12);
// Ceramic Flower Pot with Blooms on Dining/Study Table
function addTableFlowerPot(parent, fx, fy, fz) {
  const pot = new THREE.Group();
  pot.position.set(fx, fy, fz);
  addCyl(pot, 0.09, 0.065, 0.14, mats.counter, 0, 0.07, 0, 12);
  addCyl(pot, 0.015, 0.015, 0.14, leafMat, 0, 0.18, 0, 6);
  [[0, 0.24, 0, flowerPink], [-0.05, 0.22, 0.04, flowerYellow], [0.05, 0.21, -0.04, flowerBlue]].forEach(([bx, by, bz, fm]) => {
    const fl = new THREE.Mesh(new THREE.DodecahedronGeometry(0.045, 0), fm);
    fl.position.set(bx, by, bz);
    pot.add(fl);
  });
  parent.add(pot);
}
addTableFlowerPot(firstFloorGroup, -3.55, 0.79, 1.72);

// Staircase: 1st Floor -> 2nd Floor (lowest step at z = -1.22, rising toward z = -4.1 to match 2F open landing!)
for (let s = 0; s < 10; s++) {
  addBox(firstFloorGroup, 1.1, 0.14, 0.32, mats.woodFloor, -0.2, 0.16 + s * 0.3, -1.22 - s * 0.32);
}

// =========================================================
// E. 2ND FLOOR (y = 3.1 to 6.0m) — ALPINE CHALET 2F + BAY WINDOW + A-FRAME ATRIUM!
// =========================================================
// 2F Floor Slab with REAL OPEN STAIRWELL (x: -0.85..+0.45, z: -4.2..-0.9) so stairs are visible & walkable down!
addBox(secondFloorGroup, 4.45, 0.16, 11.2, mats.woodFloor, -3.075, 3.08, -2.65, true, true); // Left bedroom/study
addBox(secondFloorGroup, 0.95, 0.16, 3.85, mats.woodFloor, -0.375, 3.08, 1.025, true, true);  // Front stairwell landing
addBox(secondFloorGroup, 0.95, 0.16, 4.05, mats.woodFloor, -0.375, 3.08, -6.225, true, true); // Back study landing
addBox(secondFloorGroup, 5.15, 0.16, 11.2, mats.tileFloor, 3.025, 3.08, -2.65, true, true);  // Right bath/hall
addBox(secondFloorGroup, 0.35, 0.16, 3.85, mats.tileFloor, 0.275, 3.08, 1.025, true, true);
addBox(secondFloorGroup, 0.35, 0.16, 4.05, mats.tileFloor, 0.275, 3.08, -6.225, true, true);
// Glass Safety Railings around Open 2F Stairwell
addBox(secondFloorGroup, 0.05, 0.95, 3.3, mats.glass, -0.85, 3.62, -2.55, false, false);
addBox(secondFloorGroup, 0.07, 0.06, 3.35, mats.trim, -0.85, 4.1, -2.55);
addBox(secondFloorGroup, 0.05, 0.95, 3.3, mats.glass, 0.45, 3.62, -2.55, false, false);
addBox(secondFloorGroup, 0.07, 0.06, 3.35, mats.trim, 0.45, 4.1, -2.55);
addBox(secondFloorGroup, 1.35, 0.95, 0.05, mats.glass, -0.2, 3.62, -0.9, false, false);
addBox(secondFloorGroup, 1.38, 0.06, 0.07, mats.trim, -0.2, 4.1, -0.9);

// Walk-Out 2F Balcony (Left Wing) + Glass Railing + Lounge Chairs + Person Reading Newspaper!
addBox(secondFloorGroup, 5.1, 0.16, 1.65, mats.paver, -2.6, 3.08, 3.7, true, true);
addBox(secondFloorGroup, 5.1, 0.95, 0.06, mats.glass, -2.6, 3.62, 4.48, false, false);
addBox(secondFloorGroup, 5.2, 0.06, 0.08, mats.trim, -2.6, 4.1, 4.48);
addBox(secondFloorGroup, 0.06, 0.95, 1.65, mats.glass, -5.12, 3.62, 3.7, false, false);
// 2 Realistic Balcony Lounge Chairs + Side Table
[[-3.8, 3.7, 0.3], [-1.5, 3.7, -0.25]].forEach(([cx, cz, ry]) => {
  const ch = new THREE.Group();
  ch.position.set(cx, 3.16, cz);
  ch.rotation.y = ry;
  addBox(ch, 0.72, 0.08, 0.7, mats.bedFrame, 0, 0.35, 0);
  addBox(ch, 0.66, 0.1, 0.64, pillowCream, 0, 0.43, 0);
  addBox(ch, 0.68, 0.58, 0.08, mats.bedFrame, 0, 0.68, -0.32);
  addBox(ch, 0.62, 0.48, 0.08, pillowCream, 0, 0.68, -0.26);
  [[-0.3, -0.28], [0.3, -0.28], [-0.3, 0.28], [0.3, 0.28]].forEach(([lx, lz]) => {
    addBox(ch, 0.06, 0.35, 0.06, mats.bedFrame, lx, 0.18, lz);
  });
  secondFloorGroup.add(ch);
});
addCyl(secondFloorGroup, 0.28, 0.28, 0.05, mats.bedFrame, -2.65, 3.55, 3.7, 12);
addCyl(secondFloorGroup, 0.04, 0.04, 0.38, mats.trim, -2.65, 3.35, 3.7, 8);
// Person Sitting on Balcony Chair Reading Newspaper!
const balconyReader = buildRealisticPerson({
  x: -3.8, y: 3.24, z: 3.7, rotY: 0.3,
  shirtHex: 0x5c7a67, pantsHex: 0x3b4248, hairHex: 0x2c1d13, scale: 0.95, pose: 'sit', isWoman: true
});
balconyReader.userData.armL.rotation.x = -0.85;
balconyReader.userData.armR.rotation.x = -0.85;
// Open Newspaper in Hands
addBox(balconyReader, 0.42, 0.28, 0.02, mats.bedding, 0, 0.92, 0.38).rotation.x = -0.5;
secondFloorGroup.add(balconyReader);

// 2F Exterior Cedar Clapboard Walls (Extended to z = -8.2 for Study Room!)
addBox(secondFloorGroup, 0.24, 2.6, 11.2, mats.batten, -5.2, 4.4, -2.65);
addBox(secondFloorGroup, 0.24, 2.6, 11.2, mats.batten, 5.55, 4.4, -2.65);
addBox(secondFloorGroup, 11.0, 2.6, 0.24, mats.batten, 0.18, 4.4, -8.2);
// 2F Study Room Partition (full height touching sloped roof!)
addBox(secondFloorGroup, 3.25, 2.6, 0.16, mats.wallIn, -3.575, 4.4, -4.6);
addBox(secondFloorGroup, 5.5, 2.6, 0.16, mats.wallIn, 2.8, 4.4, -4.6);
const wallExtLShape = new THREE.Shape();
wallExtLShape.moveTo(-5.2, 5.68);
wallExtLShape.lineTo(-1.95, 5.68);
wallExtLShape.lineTo(-1.95, 7.25);
wallExtLShape.closePath();
const wallExtL = new THREE.Mesh(new THREE.ExtrudeGeometry(wallExtLShape, { depth: 0.16, bevelEnabled: false }), mats.wallIn);
wallExtL.position.set(0, 0, -4.68);
secondFloorGroup.add(wallExtL);

const wallExtRShape = new THREE.Shape();
wallExtRShape.moveTo(0.05, 5.68);
wallExtRShape.lineTo(5.55, 5.68);
wallExtRShape.lineTo(0.05, 8.32);
wallExtRShape.closePath();
const wallExtR = new THREE.Mesh(new THREE.ExtrudeGeometry(wallExtRShape, { depth: 0.16, bevelEnabled: false }), mats.wallIn);
wallExtR.position.set(0, 0, -4.68);
secondFloorGroup.add(wallExtR);

// 2F STUDY ROOM & HOME OFFICE (Back: x = -5.0..+2.0, z = -8.0..-4.8)
addBox(secondFloorGroup, 3.2, 0.03, 2.4, mats.rug, -2.2, 3.17, -6.4, false, true);
// Executive Wood Study Desk + Chair
addBox(secondFloorGroup, 2.1, 0.07, 0.95, mats.bedFrame, -2.2, 3.92, -6.9);
[-3.1, -1.3].forEach(dx => addBox(secondFloorGroup, 0.08, 0.74, 0.85, mats.bedFrame, dx, 3.55, -6.9));
// Ergonomic Office Chair
addBox(secondFloorGroup, 0.56, 0.08, 0.56, mats.trim, -2.2, 3.62, -6.1);
addBox(secondFloorGroup, 0.52, 0.65, 0.08, mats.trim, -2.2, 3.98, -5.85);
addCyl(secondFloorGroup, 0.04, 0.22, 0.42, mats.steel, -2.2, 3.38, -6.1, 10);
// Dual Monitor + Laptop + Desk Lamp + Water Glass on Study Desk
addBox(secondFloorGroup, 0.85, 0.5, 0.04, mats.trim, -2.2, 4.28, -7.2);
addBox(secondFloorGroup, 0.78, 0.44, 0.045, tvScreenMat, -2.2, 4.28, -7.19);
addBox(secondFloorGroup, 0.42, 0.02, 0.28, mats.steel, -2.75, 3.97, -6.85);
addCyl(secondFloorGroup, 0.03, 0.1, 0.42, mats.trim, -1.4, 4.15, -7.05, 8);
addCyl(secondFloorGroup, 0.12, 0.14, 0.15, mats.lampGlow, -1.4, 4.4, -7.05, 12);
addCyl(secondFloorGroup, 0.04, 0.035, 0.13, mats.glass, -1.7, 4.02, -6.75, 10);
addTableFlowerPot(secondFloorGroup, -2.95, 3.96, -6.65);
// Tall Bookshelf with Colorful Books along Back Wall
addBox(secondFloorGroup, 2.2, 2.1, 0.45, mats.bedFrame, -4.2, 4.2, -7.85);
[3.55, 4.05, 4.55].forEach(sy => {
  addBox(secondFloorGroup, 2.1, 0.05, 0.42, mats.bedFrame, -4.2, sy, -7.85);
  [-4.8, -4.4, -4.0, -3.6].forEach((bx, bi) => {
    const bmat = [pillowCoral, pillowMustard, sofaVelvet, pillowCream][bi % 4];
    addBox(secondFloorGroup, 0.22, 0.34, 0.28, bmat, bx, sy + 0.2, -7.82);
  });
});

// Left Wing: Projecting Cantilevered Bay Window Box (like uploaded chalet photo!)
addBox(secondFloorGroup, 0.9, 1.65, 2.5, mats.batten, -5.65, 4.4, 0.2);
addBox(secondFloorGroup, 0.08, 1.25, 2.1, mats.lampGlow, -6.12, 4.45, 0.2);

// Front 2F Wall: Open Balcony Doorway (x: -2.8..-1.0) + Cedar Framing + Atrium Glass
addBox(secondFloorGroup, 2.5, 2.6, 0.24, mats.batten, -4.05, 4.4, 2.9);
addBox(secondFloorGroup, 1.8, 0.65, 0.24, mats.batten, -1.9, 5.38, 2.9); // Door header
addBox(secondFloorGroup, 0.9, 2.6, 0.24, mats.batten, -0.55, 4.4, 2.9);
addBox(secondFloorGroup, 3.8, 2.4, 0.08, mats.glass, 2.0, 4.35, 2.9, false, false);
// Warm Cedar Vertical Mullions on Atrium
[0.15, 1.35, 2.65, 3.85].forEach(mx => {
  addBox(secondFloorGroup, 0.14, 2.6, 0.22, mats.batten, mx, 4.4, 2.9);
});
addBox(secondFloorGroup, 1.7, 2.6, 0.24, mats.batten, 4.75, 4.4, 2.9);
// 2F Center Partition (Bedroom | Bath — full height y = 3.1..8.3 touching roof ridge!)
addBox(secondFloorGroup, 0.16, 5.2, 3.6, mats.wallIn, 0.48, 5.7, -2.7);

// 2F Primary Bedroom Suite (shifted -0.45m left for wide hallway to 2F stairs) & 2F Luxury Spa Bath
buildColorfulBedroom(secondFloorGroup, 3.1, -1.6, mats.duvet, pillowMustard, -0.45);
buildLuxuryBath(secondFloorGroup, 3.1, -4.5, -1.4);

// =========================================================
// F. CROSS-GABLED ALPINE CHALET ROOF (Exact Ridge Math + Cap + Stone Chimney)
// =========================================================
// Main Roof Slopes meeting cleanly at ridge x = 0.18, y = 8.45 (covering full z = -8.2..+2.9!)
const roofL = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.22, 13.4), mats.roof);
roofL.position.set(-2.92, 7.05, -2.65);
roofL.rotation.z = 0.44;
roofL.castShadow = true;
roofGroup.add(roofL);

const roofR = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.22, 13.4), mats.roof);
roofR.position.set(3.28, 7.05, -2.65);
roofR.rotation.z = -0.44;
roofR.castShadow = true;
roofGroup.add(roofR);

// Main Roof Ridge Cap Beam (seals peak seamlessly)
addBox(roofGroup, 0.36, 0.26, 13.45, mats.trim, 0.18, 8.52, -2.65);

const soffitL = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.08, 13.2), mats.soffit);
soffitL.position.set(-2.92, 6.92, -2.65);
soffitL.rotation.z = 0.44;
roofGroup.add(soffitL);

const soffitR = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.08, 13.2), mats.soffit);
soffitR.position.set(3.28, 6.92, -2.65);
soffitR.rotation.z = -0.44;
roofGroup.add(soffitR);

// Solid Cedar Gable End Triangles (100% encloses Front & Back 2F Roof Peaks — zero open gaps!)
const gableMat = new THREE.MeshStandardMaterial({ map: battenTex, color: 0xffffff, roughness: 0.68, side: THREE.DoubleSide });
const mainGableShape = new THREE.Shape();
mainGableShape.moveTo(-5.45, 0);
mainGableShape.lineTo(5.45, 0);
mainGableShape.lineTo(0, 2.82);
mainGableShape.closePath();
const mainGableGeo = new THREE.ShapeGeometry(mainGableShape);

const backGableWall = new THREE.Mesh(mainGableGeo, gableMat);
backGableWall.position.set(0.18, 5.65, -8.2);
backGableWall.castShadow = true;
roofGroup.add(backGableWall);

const frontMainGableWall = new THREE.Mesh(mainGableGeo, gableMat);
frontMainGableWall.position.set(0.18, 5.65, 2.88);
frontMainGableWall.castShadow = true;
roofGroup.add(frontMainGableWall);

// Architectural Timber Gable Truss Beams (King Post + Diagonal Braces on Front & Back Peaks)
[2.98, -8.3].forEach(gz => {
  addBox(roofGroup, 0.2, 2.5, 0.16, mats.soffit, 0.18, 6.95, gz); // King post
  addBox(roofGroup, 4.6, 0.18, 0.16, mats.soffit, 0.18, 5.75, gz); // Tie beam
  const brL = addBox(roofGroup, 0.14, 1.8, 0.14, mats.soffit, -0.8, 6.5, gz);
  brL.rotation.z = -0.7;
  const brR = addBox(roofGroup, 0.14, 1.8, 0.14, mats.soffit, 1.16, 6.5, gz);
  brR.rotation.z = 0.7;
});

// Rear Covered Pergola / Deck Extension (z = -8.2..-9.8) + Stone Pilasters + Window Shutters
addBox(firstFloorGroup, 6.2, 0.14, 2.0, mats.paver, 0.2, 0.08, -9.2, true, true);
[-2.6, 0.2, 3.0].forEach(px => {
  addBox(firstFloorGroup, 0.42, 0.7, 0.42, mats.stone, px, 0.35, -9.95);
  addBox(firstFloorGroup, 0.24, 2.4, 0.24, mats.soffit, px, 1.85, -9.95);
});
for (let pz = -9.9; pz <= -8.3; pz += 0.4) {
  addBox(firstFloorGroup, 6.2, 0.1, 0.12, mats.soffit, 0.2, 3.05, pz);
}
// Decorative Stone Pilasters on Side Walls
[-4.5, -0.8].forEach(pz => {
  addBox(firstFloorGroup, 0.26, 3.05, 0.48, mats.stone, 5.6, 1.52, pz);
  addBox(firstFloorGroup, 0.26, 3.05, 0.48, mats.stone, -5.24, 1.52, pz);
});

// Dramatic Front Cross-Gable Over Double-Height Atrium (Peak at x = 2.0, y = 8.15)
const frontGableL = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.2, 4.4), mats.roof);
frontGableL.position.set(0.65, 6.95, 1.4);
frontGableL.rotation.z = 0.72;
frontGableL.castShadow = true;
roofGroup.add(frontGableL);

const frontGableR = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.2, 4.4), mats.roof);
frontGableR.position.set(3.35, 6.95, 1.4);
frontGableR.rotation.z = -0.72;
frontGableR.castShadow = true;
roofGroup.add(frontGableR);

addBox(roofGroup, 0.28, 0.22, 4.45, mats.trim, 2.0, 8.1, 1.4);

// Triangular A-Frame Glass Gable Wall under Front Cross-Gable
const triShape = new THREE.Shape();
triShape.moveTo(-1.95, 0);
triShape.lineTo(1.95, 0);
triShape.lineTo(0, 2.35);
triShape.closePath();
const triGeo = new THREE.ShapeGeometry(triShape);
const triGlass = new THREE.Mesh(triGeo, mats.lampGlow);
triGlass.position.set(2.0, 5.7, 2.92);
roofGroup.add(triGlass);

// Left Shed Dormer with Glowing Horizontal Window Band
addBox(roofGroup, 3.8, 1.0, 2.4, mats.batten, -2.5, 6.55, 1.5);
addBox(roofGroup, 3.3, 0.6, 0.1, mats.lampGlow, -2.5, 6.57, 2.72);

// Tall River-Stone Chimney Rising Through Roof Ridge
addBox(roofGroup, 1.15, 3.2, 1.15, mats.stone, 0.18, 9.2, -1.6);
addBox(roofGroup, 1.35, 0.22, 1.35, mats.counter, 0.18, 10.85, -1.6);

// Warm Exterior Porch Columns with Cobblestone Bases & Wall Sconces
[-4.8, 0.2, 5.1].forEach(cx => {
  addBox(firstFloorGroup, 0.52, 0.85, 0.52, mats.stone, cx, 0.42, 3.35);
  addBox(firstFloorGroup, 0.34, 2.25, 0.34, mats.batten, cx, 1.95, 3.35);
  addBox(firstFloorGroup, 0.14, 0.22, 0.1, mats.lampGlow, cx, 1.75, 3.54);
});

// =========================================================
// F2. NEIGHBORHOOD ROAD, SIDEWALK, STREETLIGHTS, MOVING CARS & WALKERS
// =========================================================
const asphaltMat = new THREE.MeshStandardMaterial({ color: 0x2c3034, roughness: 0.88 });
const lineYellowMat = new THREE.MeshStandardMaterial({ color: 0xe8b931, roughness: 0.6 });
const lineWhiteMat = new THREE.MeshStandardMaterial({ color: 0xedeae2, roughness: 0.6 });

// Continuous Concrete Sidewalk in Front of House (z = 9.4..10.8)
addBox(houseGroup, 56, 0.14, 1.5, mats.concrete, 0, -0.04, 10.1, false, true);
// Raised Curb & Full Asphalt Street (z = 10.9..16.3)
addBox(houseGroup, 56, 0.18, 0.22, mats.counter, 0, -0.01, 10.95, false, true);
addBox(houseGroup, 56, 0.1, 5.4, asphaltMat, 0, -0.1, 13.65, false, true);
addBox(houseGroup, 56, 0.18, 0.22, mats.counter, 0, -0.01, 16.45, false, true);
addBox(houseGroup, 56, 0.12, 3.0, mats.grass, 0, -0.08, 18.0, false, true); // Opposite verge

// Road Lane Markings (White Edge Lines + Dashed Yellow Center Line)
addBox(houseGroup, 56, 0.02, 0.1, lineWhiteMat, 0, -0.04, 11.3, false, false);
addBox(houseGroup, 56, 0.02, 0.1, lineWhiteMat, 0, -0.04, 16.0, false, false);
for (let lx = -25; lx <= 25; lx += 3.2) {
  addBox(houseGroup, 1.6, 0.02, 0.1, lineYellowMat, lx, -0.04, 13.65, false, false);
}

// 4 Warm Neighborhood Streetlights along the Sidewalk
[-16, -6, 6, 16].forEach(sx => {
  addCyl(houseGroup, 0.06, 0.09, 4.2, mats.trim, sx, 2.05, 10.65, 10);
  addBox(houseGroup, 0.1, 0.08, 0.85, mats.trim, sx, 4.12, 11.05);
  addBox(houseGroup, 0.18, 0.06, 0.35, mats.lampGlow, sx, 4.06, 11.35);
});

// Neighboring Houses on Left & Right Lots (City/Area Context!)
function buildNeighborHouse(nx, nz, wallMat) {
  const nh = new THREE.Group();
  nh.position.set(nx, 0, nz);
  addBox(nh, 10, 0.2, 14, mats.grass, 0, 0.02, 0, false, true);
  addBox(nh, 6.8, 4.2, 7.2, wallMat, 0, 2.1, -1.5);
  addBox(nh, 1.4, 2.1, 0.1, mats.trim, 0, 1.05, 2.12);
  [[-1.8, 1.4], [1.8, 1.4], [-1.8, 3.1], [1.8, 3.1]].forEach(([wx, wy]) => {
    addBox(nh, 1.1, 1.1, 0.1, mats.lampGlow, wx, wy, 2.12);
  });
  const nrL = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.2, 8.0), mats.roof);
  nrL.position.set(-1.7, 5.0, -1.5); nrL.rotation.z = 0.45;
  const nrR = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.2, 8.0), mats.roof);
  nrR.position.set(1.7, 5.0, -1.5); nrR.rotation.z = -0.45;
  nh.add(nrL, nrR);
  houseGroup.add(nh);
}
buildNeighborHouse(-19.5, -1.0, mats.stone);
buildNeighborHouse(20.0, -1.0, mats.batten);

// Pickup / Delivery Truck Builder
function buildTruck(x, z, rotY = 0, cabHex = 0xb83227) {
  const tr = new THREE.Group();
  tr.position.set(x, 0.02, z);
  tr.rotation.y = rotY;
  const cabMat = new THREE.MeshStandardMaterial({ color: cabHex, metalness: 0.45, roughness: 0.35 });
  // Cab + Front Windshield + Rear Window + Side Windows + Big Truck Side Mirrors
  addBox(tr, 2.0, 1.25, 1.85, cabMat, 0, 1.05, 1.45);
  addBox(tr, 1.84, 0.58, 0.06, autoGlassMat, 0, 1.3, 2.38, false, false);
  addBox(tr, 1.6, 0.45, 0.06, autoGlassMat, 0, 1.3, 0.52, false, false);
  [-1.01, 1.01].forEach(sx => {
    addBox(tr, 0.04, 0.48, 1.15, autoGlassMat, sx, 1.3, 1.55, false, false);
    addBox(tr, 0.22, 0.28, 0.16, cabMat, sx * 1.12, 1.22, 2.05);
    addBox(tr, 0.16, 0.22, 0.03, mats.steel, sx * 1.12, 1.22, 1.96);
  });
  addBox(tr, 1.96, 0.65, 0.95, cabMat, 0, 0.72, 2.65);
  addBox(tr, 0.42, 0.14, 0.08, mats.headlight, -0.68, 0.68, 3.12);
  addBox(tr, 0.42, 0.14, 0.08, mats.headlight, 0.68, 0.68, 3.12);
  // Cargo Box / Bed
  addBox(tr, 2.15, 1.65, 3.2, mats.counter, 0, 1.32, -1.15);
  addBox(tr, 1.4, 0.1, 0.08, mats.taillight, 0, 0.68, -2.76);
  // 4 Heavy Truck Wheels
  [[-1.02, 2.1], [1.02, 2.1], [-1.02, -1.8], [1.02, -1.8]].forEach(([wx, wz]) => {
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 18), mats.tire);
    tire.rotation.z = Math.PI / 2;
    tire.position.set(wx, 0.42, wz);
    tire.castShadow = true;
    tr.add(tire);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.32, 12), mats.steel);
    rim.rotation.z = Math.PI / 2;
    rim.position.set(wx, 0.42, wz);
    tr.add(rim);
  });
  return tr;
}

// Bicycle + Cyclist Builder
function buildBicycle(x, z, rotY = 0, frameHex = 0xd69e2e) {
  const bk = new THREE.Group();
  bk.position.set(x, 0.0, z);
  bk.rotation.y = rotY;
  const fMat = new THREE.MeshStandardMaterial({ color: frameHex, metalness: 0.6, roughness: 0.3 });
  // 2 Wheels
  [-0.52, 0.52].forEach(wz => {
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.035, 8, 20), mats.tire);
    wheel.rotation.y = Math.PI / 2;
    wheel.position.set(0, 0.32, wz);
    wheel.castShadow = true;
    bk.add(wheel);
  });
  // Frame, Seat & Handlebars
  addBox(bk, 0.04, 0.05, 1.0, fMat, 0, 0.56, 0);
  addCyl(bk, 0.025, 0.025, 0.55, fMat, 0, 0.58, 0.42, 8);
  addBox(bk, 0.46, 0.03, 0.04, mats.steel, 0, 0.86, 0.42);
  addBox(bk, 0.14, 0.05, 0.22, mats.trim, 0, 0.68, -0.2);
  // Cyclist Rider
  const rider = buildRealisticPerson({
    x: 0, y: 0.3, z: -0.1, rotY: 0,
    shirtHex: 0x2f855a, pantsHex: 0x24282b, hairHex: 0x2b1d14, scale: 0.88, pose: 'sit'
  });
  rider.userData.armL.rotation.x = -0.95;
  rider.userData.armR.rotation.x = -0.95;
  bk.add(rider);
  return bk;
}

// Diverse Vehicles Driving Along the Street (Blue Sedan, Red Truck, Yellow Bicycle!)
const roadCar1 = buildCar(-14, 12.2, Math.PI / 2, 0x2b6cb0); // Blue Sedan
roadCar1.position.y = -0.02;
houseGroup.add(roadCar1);

const roadTruck = buildTruck(12, 14.9, -Math.PI / 2, 0xc53030); // Red Delivery Truck
houseGroup.add(roadTruck);

const roadCar2 = buildCar(-2, 14.9, -Math.PI / 2, 0xd69e2e); // Gold Coupe
roadCar2.position.y = -0.02;
houseGroup.add(roadCar2);

const roadBike = buildBicycle(-22, 11.45, Math.PI / 2, 0xe53e3e); // Cyclist in bike lane
houseGroup.add(roadBike);

// 2 Pedestrians Walking Along the Front Sidewalk
const walker1 = buildRealisticPerson({
  x: -8, y: 0.04, z: 9.85, rotY: Math.PI / 2,
  shirtHex: 0x3b6e8c, pantsHex: 0x26282a, hairHex: 0x241812, scale: 0.96, pose: 'stand'
});
houseGroup.add(walker1);

const walker2 = buildRealisticPerson({
  x: 10, y: 0.04, z: 10.25, rotY: -Math.PI / 2,
  shirtHex: 0xd17a47, pantsHex: 0x2b323b, hairHex: 0x3b2416, scale: 0.94, pose: 'stand', isWoman: true
});
houseGroup.add(walker2);

/* =========================================================
   4. 3D FLAGS, MULTI-LEVEL CUTAWAY, ZOOM & WALK MODE
   ========================================================= */
const flagElements = HOUSE_FLAGS.map(f => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `flag-pin ${f.isUnknown ? 'is-unknown' : ''}`;
  btn.innerHTML = `<span class="flag-dot"></span><span>${f.label}</span> <span class="flag-cost">${f.costs[currentTier]}</span>`;
  btn.addEventListener('click', () => {
    exitWalkMode();
    enterZone(f.zone, f);
  });
  flagsLayer.appendChild(btn);
  return { ...f, el: btn, vec: new THREE.Vector3(...f.pos) };
});

function updateFlagCosts() {
  flagElements.forEach(f => {
    f.el.querySelector('.flag-cost').textContent = f.costs[currentTier];
  });
}

function projectFlags() {
  const w = stage.clientWidth;
  const h = stage.clientHeight;
  flagElements.forEach(f => {
    let show = false;
    if (isWalkMode) {
      show = (walkFloor === 'basement' && f.level === 'B') ||
             (walkFloor === 'first' && f.level === '1F') ||
             (walkFloor === 'second' && f.level === '2F');
    } else if (currentCutaway === 'none') {
      show = f.level === 'EXT';
    } else if (currentCutaway === 'roof') {
      show = f.level === '2F';
    } else if (currentCutaway === 'second') {
      show = f.level === '1F';
    } else if (currentCutaway === 'first') {
      show = f.level === 'B';
    }

    if (!show) {
      f.el.style.display = 'none';
      return;
    }

    const v = f.vec.clone().multiply(houseGroup.scale).project(camera);
    const visible = v.z > 0 && v.z < 1 && v.x >= -1.05 && v.x <= 1.05 && v.y >= -1.05 && v.y <= 1.05;
    if (!visible) {
      f.el.style.display = 'none';
    } else {
      f.el.style.display = 'inline-flex';
      f.el.style.left = `${(v.x * 0.5 + 0.5) * w}px`;
      f.el.style.top = `${(-v.y * 0.5 + 0.5) * h}px`;
    }
  });
}

let camTargetPos = new THREE.Vector3(...ZONES.overview.cam);
let camTargetLook = new THREE.Vector3(...ZONES.overview.target);
let isFlying = false;
let roofTargetY = 0;
let secondTargetY = 0;
let firstTargetY = 0;

function applyCutaway(mode) {
  currentCutaway = mode;
  // 'none' | 'roof' (lifts roof) | 'second' (lifts roof + 2F) | 'first' (lifts roof + 2F + 1F)
  roofTargetY = mode !== 'none' ? 12 : 0;
  secondTargetY = (mode === 'second' || mode === 'first') ? 12 : 0;
  firstTargetY = mode === 'first' ? 12 : 0;

  const btn = document.getElementById('roof-toggle-btn');
  const open = mode !== 'none';
  btn.classList.toggle('is-on', open);
  btn.setAttribute('aria-pressed', String(open));
  document.getElementById('roof-toggle-label').textContent = open ? 'Close Cutaway' : 'Open Roof';
}

function enterZone(zoneKey, clickedFlag = null) {
  currentZone = zoneKey;
  const z = ZONES[zoneKey];
  document.querySelectorAll('.room-pill').forEach(p => {
    p.classList.toggle('is-active', p.dataset.zone === zoneKey);
  });

  if (clickedFlag) {
    const fp = clickedFlag.pos;
    camTargetPos.set(fp[0] - 1.5, fp[1] + 1.1, fp[2] + 2.4);
    camTargetLook.set(fp[0], fp[1], fp[2]);
  } else {
    camTargetPos.set(...z.cam);
    camTargetLook.set(...z.target);
  }
  isFlying = true;
  applyCutaway(z.cutaway);
  updateInspector(clickedFlag);
}

function formatMoney(n) {
  return '$' + n.toLocaleString('en-US');
}

function updateInspector(clickedFlag = null) {
  const z = ZONES[currentZone];
  const tier = TIERS[currentTier];
  const [low, high] = z.ranges[currentTier];

  document.getElementById('insp-kicker').textContent = `${z.kicker} · ${tier.label.toUpperCase()}`;
  document.getElementById('insp-title').textContent = clickedFlag ? clickedFlag.label : z.title;
  document.getElementById('insp-badge').textContent = z.badge;
  document.getElementById('insp-price').innerHTML = `${formatMoney(low)} <span>to</span> ${formatMoney(high)}`;
  document.getElementById('insp-desc').textContent = z.desc;

  const unkEl = document.getElementById('insp-unknown');
  if (z.unknown) {
    unkEl.hidden = false;
    unkEl.textContent = z.unknown;
  } else {
    unkEl.hidden = true;
  }

  document.getElementById('insp-enter-btn').textContent = currentZone === 'overview' ? 'Walk 1st Floor' : 'Walk This Floor';
}

document.getElementById('insp-enter-btn').addEventListener('click', () => {
  const targetFloor = ZONES[currentZone].floor || 'first';
  enterWalkMode(targetFloor);
});

// Walk Mode with Real 3D Walking Person Avatar + Staircase Flow!
const playerAvatar = buildRealisticPerson({
  x: 0.1, y: 0.12, z: 1.4, rotY: Math.PI,
  shirtHex: 0x1e352f, pantsHex: 0x2a2e30, hairHex: 0x241812, scale: 0.96, pose: 'stand'
});
playerAvatar.visible = false;
houseGroup.add(playerAvatar);

const walkKeys = new Set();
let walkYaw = 0;
let walkPitch = 0.16;
let isDraggingWalk = false;
let prevMouse = { x: 0, y: 0 };

const FLOOR_BASE_Y = {
  basement: -2.78,
  first: 0.12,
  second: 3.16
};

function setWalkFloor(fl, keepPos = false) {
  walkFloor = fl;
  document.querySelectorAll('[data-walk-floor]').forEach(b => {
    b.classList.toggle('is-active', b.dataset.walkFloor === fl);
  });
  playerAvatar.position.y = FLOOR_BASE_Y[fl];
  if (!keepPos) {
    if (fl === 'second') playerAvatar.position.set(-0.2, FLOOR_BASE_Y.second, 0.2);
    else if (fl === 'basement') playerAvatar.position.set(0.1, FLOOR_BASE_Y.basement, 0.8);
    else playerAvatar.position.set(-1.55, FLOOR_BASE_Y.first, 6.2); // Start in Front Garden Walkway!
  }
}

function enterWalkMode(floorKey = 'first') {
  isWalkMode = true;
  isFlying = false;
  controls.enabled = false;
  applyCutaway('none'); // Keep all floors & roof closed for realistic interior walk!
  playerAvatar.visible = true;
  setWalkFloor(floorKey, false);
  walkYaw = 0; // Facing house / front door
  walkPitch = 0.18;
  document.getElementById('walk-mode-btn').classList.add('is-on');
  document.getElementById('walk-mode-btn').setAttribute('aria-pressed', 'true');
  document.getElementById('walk-mode-label').textContent = 'Exit Walk';
  document.getElementById('walk-hud').hidden = false;
}

function exitWalkMode() {
  if (!isWalkMode) return;
  isWalkMode = false;
  controls.enabled = true;
  playerAvatar.visible = false;
  document.getElementById('walk-mode-btn').classList.remove('is-on');
  document.getElementById('walk-mode-btn').setAttribute('aria-pressed', 'false');
  document.getElementById('walk-mode-label').textContent = 'Walk Inside';
  document.getElementById('walk-hud').hidden = true;
  enterZone(currentZone);
}

document.getElementById('walk-mode-btn').addEventListener('click', () => {
  if (isWalkMode) exitWalkMode();
  else enterWalkMode(ZONES[currentZone].floor || 'first');
});

document.querySelectorAll('[data-walk-floor]').forEach(btn => {
  btn.addEventListener('click', () => setWalkFloor(btn.dataset.walkFloor));
});

window.addEventListener('keydown', e => {
  if (!isWalkMode) return;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) e.preventDefault();
  walkKeys.add(e.key.toLowerCase());
});
window.addEventListener('keyup', e => walkKeys.delete(e.key.toLowerCase()));

canvas.addEventListener('pointerdown', e => {
  if (!isWalkMode) return;
  isDraggingWalk = true;
  prevMouse = { x: e.clientX, y: e.clientY };
});
window.addEventListener('pointermove', e => {
  if (!isWalkMode || !isDraggingWalk) return;
  const dx = e.clientX - prevMouse.x;
  const dy = e.clientY - prevMouse.y;
  prevMouse = { x: e.clientX, y: e.clientY };
  walkYaw -= dx * 0.0045;
  walkPitch = Math.max(-0.7, Math.min(0.7, walkPitch - dy * 0.0045));
});
window.addEventListener('pointerup', () => { isDraggingWalk = false; });

document.querySelectorAll('[data-walk]').forEach(btn => {
  const dir = btn.dataset.walk;
  const start = () => walkKeys.add('dpad-' + dir);
  const stop = () => walkKeys.delete('dpad-' + dir);
  btn.addEventListener('pointerdown', start);
  btn.addEventListener('pointerup', stop);
  btn.addEventListener('pointerleave', stop);
});

// Collision Boxes per Floor (Walls with real doorway gaps + Furniture blockers)
const BLOCKERS = {
  first: [
    // Exterior 1F walls (Front Door open at x: -2.05..-1.1, z = 2.9)
    { minX: -5.3, maxX: -2.05, minZ: 2.65, maxZ: 3.15 },
    { minX: -1.1, maxX: 5.7, minZ: 2.65, maxZ: 3.15 },
    { minX: -5.4, maxX: -5.0, minZ: -8.35, maxZ: 3.1 },
    { minX: 5.35, maxX: 5.75, minZ: -8.35, maxZ: 3.1 },
    { minX: -5.3, maxX: 5.7, minZ: -8.4, maxZ: -7.95 },
    // Garage walls (Garage bay open at x: -9.2..-5.8, z = 2.9)
    { minX: -10.0, maxX: -9.55, minZ: -4.4, maxZ: 3.1 },
    { minX: -10.0, maxX: -5.0, minZ: -4.4, maxZ: -3.95 },
    // 1F Interior partitions (wide 1F Bedroom doorway x: -2.6..-0.95; no stair side rail blocking space)
    { minX: -5.2, maxX: -2.6, minZ: -4.7, maxZ: -4.3 },
    { minX: 0.1, maxX: 5.5, minZ: -4.7, maxZ: -4.3 },
    { minX: 1.7, maxX: 1.88, minZ: -4.25, maxZ: -0.95 },
    { minX: -0.1, maxX: 0.3, minZ: -8.2, maxZ: -5.6 },
    // Living Room furniture (Shifted left so hallway x: -1.85..-0.95 is wide open to 1F Bedroom!)
    { minX: -2.95, maxX: -1.85, minZ: -2.2, maxZ: 0.6 },
    { minX: -4.15, maxX: -2.75, minZ: -2.3, maxZ: -1.4 },
    { minX: -4.2, maxX: -3.3, minZ: -1.4, maxZ: 0.05 },
    { minX: -4.35, maxX: -2.65, minZ: 0.85, maxZ: 2.05 },
    // Kitchen island & counters (shifted right to x = 2.6..4.0, completely clear of Basement stairs!)
    { minX: 2.6, maxX: 4.0, minZ: -2.6, maxZ: 0.4 },
    { minX: 1.85, maxX: 5.5, minZ: -4.35, maxZ: -3.5 },
    { minX: 4.7, maxX: 5.5, minZ: -3.6, maxZ: 0.0 },
    // 1F Guest Bed & 1F Bath Tub/Vanity
    { minX: -4.1, maxX: -1.7, minZ: -7.8, maxZ: -5.2 },
    { minX: 1.0, maxX: 2.9, minZ: -6.1, maxZ: -5.1 },
    { minX: 1.1, maxX: 3.5, minZ: -8.1, maxZ: -7.4 }
  ],
  second: [
    // 2F Exterior walls (Balcony slider open at x: -3.5..-1.0, z = 2.9)
    { minX: -5.4, maxX: -5.0, minZ: -8.35, maxZ: 3.1 },
    { minX: 5.35, maxX: 5.75, minZ: -8.35, maxZ: 3.1 },
    { minX: -5.3, maxX: 5.7, minZ: -8.4, maxZ: -7.95 },
    { minX: -5.3, maxX: -2.8, minZ: 2.65, maxZ: 3.15 },
    { minX: -1.0, maxX: 5.7, minZ: 2.65, maxZ: 3.15 },
    // 2F Balcony glass rail
    { minX: -5.2, maxX: 0.1, minZ: 4.3, maxZ: 4.7 },
    // 2F Stairwell safety guardrails (open at z = -4.2 to walk down stairs!)
    { minX: -0.95, maxX: -0.75, minZ: -4.2, maxZ: -0.85 },
    { minX: 0.35, maxX: 0.55, minZ: -4.2, maxZ: -0.85 },
    { minX: -0.9, maxX: 0.5, minZ: -1.0, maxZ: -0.8 },
    // 2F Partitions (Wide Study/Bedroom doorway at x: -1.95..0.05; Bath wall at x = 0.48)
    { minX: -5.2, maxX: -1.95, minZ: -4.8, maxZ: -4.4 },
    { minX: 0.5, maxX: 5.5, minZ: -4.8, maxZ: -4.4 },
    { minX: 0.38, maxX: 0.58, minZ: -4.5, maxZ: -0.9 },
    // 2F Furniture (Primary Bed shifted -0.45m left, Bath Tub/Shower, Study Desk & Bookshelf)
    { minX: -4.55, maxX: -2.05, minZ: -2.9, maxZ: -0.4 },
    { minX: 1.1, maxX: 2.9, minZ: -1.9, maxZ: -0.9 },
    { minX: 3.7, maxX: 5.5, minZ: -4.5, maxZ: -2.7 },
    { minX: -3.3, maxX: -1.1, minZ: -7.4, maxZ: -6.4 },
    { minX: -5.2, maxX: -3.0, minZ: -8.1, maxZ: -7.5 }
  ],
  basement: [
    // Basement Perimeter Concrete Walls & Mechanical Partition
    { minX: -5.4, maxX: -5.0, minZ: -8.35, maxZ: 3.1 },
    { minX: 5.35, maxX: 5.75, minZ: -8.35, maxZ: 3.1 },
    { minX: -5.3, maxX: 5.7, minZ: -8.4, maxZ: -7.95 },
    { minX: -5.3, maxX: 5.7, minZ: 2.8, maxZ: 3.2 },
    { minX: 0.6, maxX: 1.0, minZ: -8.2, maxZ: -4.6 },
    // Basement Furniture (Theater Sofa, Coffee Table, Pool Table, Wet Bar)
    { minX: -3.7, maxX: -0.7, minZ: -2.3, maxZ: -1.3 },
    { minX: -2.9, maxX: -1.3, minZ: -0.9, maxZ: 0.0 },
    { minX: -3.8, maxX: -1.4, minZ: -6.9, maxZ: -5.5 },
    { minX: 1.2, maxX: 4.0, minZ: -2.2, maxZ: -1.4 }
  ]
};

function hitsBlocker(x, z, floorKey, r = 0.18) {
  const list = BLOCKERS[floorKey] || [];
  for (let i = 0; i < list.length; i++) {
    const b = list[i];
    if (x + r > b.minX && x - r < b.maxX && z + r > b.minZ && z - r < b.maxZ) return true;
  }
  return false;
}

function isOnStaircase(x, z, floorKey) {
  const on2FStair = (floorKey === 'first' || floorKey === 'second') && x >= -0.85 && x <= 0.45 && z >= -4.2 && z <= -0.95;
  const onBsmtStair = (floorKey === 'first' || floorKey === 'basement') && x >= 0.65 && x <= 1.75 && z >= -4.25 && z <= -1.0;
  return on2FStair || onBsmtStair;
}

function updateWalkMovement(t) {
  const speed = 0.06;
  const forward = new THREE.Vector3(-Math.sin(walkYaw), 0, -Math.cos(walkYaw));
  const right = new THREE.Vector3(Math.cos(walkYaw), 0, -Math.sin(walkYaw));
  let dx = 0, dz = 0;

  if (walkKeys.has('w') || walkKeys.has('arrowup') || walkKeys.has('dpad-forward')) { dx += forward.x * speed; dz += forward.z * speed; }
  if (walkKeys.has('s') || walkKeys.has('arrowdown') || walkKeys.has('dpad-back')) { dx -= forward.x * speed; dz -= forward.z * speed; }
  if (walkKeys.has('a') || walkKeys.has('arrowleft') || walkKeys.has('dpad-left')) { dx -= right.x * speed; dz -= right.z * speed; }
  if (walkKeys.has('d') || walkKeys.has('arrowright') || walkKeys.has('dpad-right')) { dx += right.x * speed; dz += right.z * speed; }

  const isMoving = Math.abs(dx) > 0.0001 || Math.abs(dz) > 0.0001;

  // Slide along walls & furniture smoothly (never trap on stairs!)
  const nx = playerAvatar.position.x + dx;
  if (isOnStaircase(nx, playerAvatar.position.z, walkFloor) || !hitsBlocker(nx, playerAvatar.position.z, walkFloor)) {
    playerAvatar.position.x = nx;
  }
  const nz = playerAvatar.position.z + dz;
  if (isOnStaircase(playerAvatar.position.x, nz, walkFloor) || !hitsBlocker(playerAvatar.position.x, nz, walkFloor)) {
    playerAvatar.position.z = nz;
  }

  // Outer lot / floor bounds
  if (walkFloor === 'first') {
    playerAvatar.position.x = Math.max(-10.5, Math.min(11.5, playerAvatar.position.x));
    playerAvatar.position.z = Math.max(-8.8, Math.min(9.2, playerAvatar.position.z));
  } else {
    playerAvatar.position.x = Math.max(-4.8, Math.min(4.9, playerAvatar.position.x));
    playerAvatar.position.z = Math.max(-7.7, Math.min(4.1, playerAvatar.position.z));
  }

  // Walkable Staircase Connections (1F <-> 2F and 1F <-> Basement!)
  const px = playerAvatar.position.x;
  const pz = playerAvatar.position.z;
  let targetY = FLOOR_BASE_Y[walkFloor];

  // 1. 1F <-> 2F Staircase (x: -0.85..+0.45, z: -4.2..-0.95)
  if ((walkFloor === 'first' || walkFloor === 'second') && px >= -0.85 && px <= 0.45 && pz >= -4.2 && pz <= -0.95) {
    const prog = Math.max(0, Math.min(1, (-0.95 - pz) / 3.25));
    targetY = FLOOR_BASE_Y.first + prog * (FLOOR_BASE_Y.second - FLOOR_BASE_Y.first);
    if (walkFloor === 'first' && prog > 0.92) setWalkFloor('second', true);
    else if (walkFloor === 'second' && prog < 0.08) setWalkFloor('first', true);
  }
  // 2. 1F <-> Basement Staircase (x: 0.65..1.75, z: -4.25..-1.0 — open hallway!)
  else if ((walkFloor === 'first' || walkFloor === 'basement') && px >= 0.65 && px <= 1.75 && pz >= -4.25 && pz <= -1.0) {
    const prog = Math.max(0, Math.min(1, (-1.0 - pz) / 3.25));
    targetY = FLOOR_BASE_Y.first + prog * (FLOOR_BASE_Y.basement - FLOOR_BASE_Y.first);
    if (walkFloor === 'first' && prog > 0.92) setWalkFloor('basement', true);
    else if (walkFloor === 'basement' && prog < 0.08) setWalkFloor('first', true);
  }

  playerAvatar.position.y = targetY;
  playerAvatar.rotation.y = walkYaw + Math.PI;

  // Animate real walking legs & arms when moving, idle when stopped
  if (isMoving) {
    playerAvatar.userData.legL.rotation.x = Math.sin(t * 8) * 0.45;
    playerAvatar.userData.legR.rotation.x = -Math.sin(t * 8) * 0.45;
    playerAvatar.userData.armL.rotation.x = -Math.sin(t * 8) * 0.38;
    playerAvatar.userData.armR.rotation.x = Math.sin(t * 8) * 0.38;
  } else {
    playerAvatar.userData.legL.rotation.x *= 0.8;
    playerAvatar.userData.legR.rotation.x *= 0.8;
    playerAvatar.userData.armL.rotation.x *= 0.8;
    playerAvatar.userData.armR.rotation.x *= 0.8;
  }

  // Over-the-shoulder 3rd-person follow camera in world space
  const localCamOffset = new THREE.Vector3(
    Math.sin(walkYaw) * 2.1,
    1.95 + Math.sin(walkPitch) * 1.1,
    Math.cos(walkYaw) * 2.1
  );
  const worldAvatar = playerAvatar.position.clone().multiply(houseGroup.scale);
  const worldCamPos = playerAvatar.position.clone().add(localCamOffset).multiply(houseGroup.scale);
  camera.position.lerp(worldCamPos, 0.25);
  camera.lookAt(worldAvatar.x, worldAvatar.y + 1.35, worldAvatar.z);
}

function zoomBy(factor) {
  if (isWalkMode) return;
  const offset = camera.position.clone().sub(controls.target).multiplyScalar(factor);
  if (offset.length() >= controls.minDistance && offset.length() <= controls.maxDistance) {
    camera.position.copy(controls.target).add(offset);
  }
}
document.getElementById('zoom-in-btn').addEventListener('click', () => zoomBy(0.8));
document.getElementById('zoom-out-btn').addEventListener('click', () => zoomBy(1.25));
document.getElementById('zoom-reset-btn').addEventListener('click', () => {
  exitWalkMode();
  enterZone('overview');
});
controls.addEventListener('start', () => { isFlying = false; });

const clock = new THREE.Clock();
function updateTVScreen(t) {
  const skyGrad = tvCtx.createLinearGradient(0, 0, 0, 144);
  skyGrad.addColorStop(0, '#1e4b7a');
  skyGrad.addColorStop(0.65, '#f28b50');
  skyGrad.addColorStop(1, '#265c3b');
  tvCtx.fillStyle = skyGrad;
  tvCtx.fillRect(0, 0, 256, 144);
  // Moving sun / clouds & animated bouncing sports/action shape
  const cx = (t * 48) % 300 - 20;
  tvCtx.fillStyle = 'rgba(255,255,255,0.85)';
  tvCtx.beginPath();
  tvCtx.arc(cx, 38, 14, 0, Math.PI * 2);
  tvCtx.arc(cx + 18, 36, 18, 0, Math.PI * 2);
  tvCtx.fill();
  const bx = 128 + Math.sin(t * 2.6) * 80;
  const by = 104 - Math.abs(Math.sin(t * 4.2)) * 34;
  tvCtx.fillStyle = '#ffe066';
  tvCtx.beginPath();
  tvCtx.arc(bx, by, 10, 0, Math.PI * 2);
  tvCtx.fill();
  tvTex.needsUpdate = true;
}

function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  updateTVScreen(t);

  // Animate 3D Family Members
  // 1. Woman cooking: gentle stirring arm & head motion
  if (womanCooking?.userData?.armR) {
    womanCooking.userData.armR.rotation.x = -0.75 + Math.sin(t * 3.5) * 0.14;
    womanCooking.userData.armR.rotation.z = Math.cos(t * 3.5) * 0.12;
  }
  // 2. Man sitting: subtle head turn / breathing
  if (manSitting?.userData?.headGrp) {
    manSitting.userData.headGrp.rotation.y = Math.sin(t * 0.9) * 0.15;
  }
  // 3. Child playing in garden: joyful circular run & arm/leg swing + bouncing ball
  if (childPlaying?.userData?.legL) {
    const angle = t * 1.1;
    childPlaying.position.x = 3.2 + Math.cos(angle) * 1.1;
    childPlaying.position.z = 6.3 + Math.sin(angle) * 0.8;
    childPlaying.rotation.y = -angle;
    childPlaying.userData.legL.rotation.x = Math.sin(t * 7) * 0.45;
    childPlaying.userData.legR.rotation.x = -Math.sin(t * 7) * 0.45;
    childPlaying.userData.armL.rotation.x = -Math.sin(t * 7) * 0.45;
    childPlaying.userData.armR.rotation.x = Math.sin(t * 7) * 0.45;
    playBall.position.x = 3.2 + Math.cos(angle + 0.5) * 1.3;
    playBall.position.z = 6.3 + Math.sin(angle + 0.5) * 1.0;
    playBall.position.y = 0.22 + Math.abs(Math.sin(t * 4.5)) * 0.35;
  }

  // 4. Animate Moving Cars, Red Truck & Yellow Bicycle on the Front Street
  roadCar1.position.x += 0.1;
  if (roadCar1.position.x > 26) roadCar1.position.x = -26;
  roadTruck.position.x -= 0.075;
  if (roadTruck.position.x < -26) roadTruck.position.x = 26;
  roadCar2.position.x -= 0.095;
  if (roadCar2.position.x < -26) roadCar2.position.x = 26;
  roadBike.position.x += 0.045;
  if (roadBike.position.x > 26) roadBike.position.x = -26;

  // 5. Animate Sidewalk Pedestrians Walking
  walker1.position.x += 0.028;
  if (walker1.position.x > 24) walker1.position.x = -24;
  walker1.userData.legL.rotation.x = Math.sin(t * 5) * 0.38;
  walker1.userData.legR.rotation.x = -Math.sin(t * 5) * 0.38;
  walker1.userData.armL.rotation.x = -Math.sin(t * 5) * 0.32;
  walker1.userData.armR.rotation.x = Math.sin(t * 5) * 0.32;

  walker2.position.x -= 0.024;
  if (walker2.position.x < -24) walker2.position.x = 24;
  walker2.userData.legL.rotation.x = Math.sin(t * 4.5) * 0.36;
  walker2.userData.legR.rotation.x = -Math.sin(t * 4.5) * 0.36;
  walker2.userData.armL.rotation.x = -Math.sin(t * 4.5) * 0.3;
  walker2.userData.armR.rotation.x = Math.sin(t * 4.5) * 0.3;

  if (isWalkMode) {
    updateWalkMovement(t);
  } else {
    if (isFlying) {
      camera.position.lerp(camTargetPos, 0.07);
      controls.target.lerp(camTargetLook, 0.07);
      if (camera.position.distanceTo(camTargetPos) < 0.08) isFlying = false;
    }
    controls.update();
  }

  roofGroup.position.y += (roofTargetY - roofGroup.position.y) * 0.09;
  roofGroup.visible = roofGroup.position.y < 11.2;

  secondFloorGroup.position.y += (secondTargetY - secondFloorGroup.position.y) * 0.09;
  secondFloorGroup.visible = secondFloorGroup.position.y < 11.2;

  firstFloorGroup.position.y += (firstTargetY - firstFloorGroup.position.y) * 0.09;
  firstFloorGroup.visible = firstFloorGroup.position.y < 11.2;

  projectFlags();
  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = stage.clientWidth / stage.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(stage.clientWidth, stage.clientHeight);
});

function setTier(tierKey) {
  currentTier = tierKey;
  const t = TIERS[tierKey];
  mats.stone.color.setHex(t.stone);
  mats.batten.color.setHex(t.batten);
  mats.cabinet.color.setHex(t.cabinet);
  mats.counter.color.setHex(t.counter);
  mats.roof.color.setHex(t.roofTint);

  document.querySelectorAll('.tier-pill').forEach(p => p.classList.toggle('is-active', p.dataset.tier === tierKey));
  document.querySelectorAll('.goal-row').forEach(r => r.classList.toggle('is-active', r.dataset.jumpTier === tierKey));
  updateFlagCosts();
  updateInspector();
}

document.querySelectorAll('.tier-pill').forEach(b => b.addEventListener('click', () => setTier(b.dataset.tier)));
document.querySelectorAll('.goal-row').forEach(r => r.addEventListener('click', () => setTier(r.dataset.jumpTier)));
document.querySelectorAll('.room-pill').forEach(p => p.addEventListener('click', () => {
  exitWalkMode();
  enterZone(p.dataset.zone);
}));
document.getElementById('roof-toggle-btn').addEventListener('click', () => {
  applyCutaway(currentCutaway === 'none' ? 'roof' : 'none');
});

document.getElementById('day-night-btn').addEventListener('click', () => {
  isNight = !isNight;
  stage.classList.toggle('is-night', isNight);
  const btn = document.getElementById('day-night-btn');
  btn.classList.toggle('is-on', isNight);
  btn.setAttribute('aria-pressed', String(isNight));
  document.getElementById('dn-icon').textContent = isNight ? '🌙' : '☀️';
  document.getElementById('dn-label').textContent = isNight ? 'Night' : 'Day';

  if (isNight) {
    hemiLight.intensity = 0.35;
    sunLight.intensity = 0.28;
    light1F_K.intensity = 2.6;
    light1F_L.intensity = 2.4;
    light2F_Bed.intensity = 2.4;
    light2F_Bath.intensity = 2.2;
    lightBsmt.intensity = 2.4;
    mats.glass.emissive.setHex(0xffbe6b);
    mats.glass.emissiveIntensity = 0.45;
  } else {
    hemiLight.intensity = 1.0;
    sunLight.intensity = 1.75;
    light1F_K.intensity = 1.3;
    light1F_L.intensity = 1.2;
    light2F_Bed.intensity = 1.2;
    light2F_Bath.intensity = 1.1;
    lightBsmt.intensity = 1.4;
    mats.glass.emissive.setHex(0x000000);
    mats.glass.emissiveIntensity = 0;
  }
});

updateInspector();

/* =========================================================
   5. BEFORE & AFTER COMPARATOR
   ========================================================= */
const BA_DATA = {
  kitchen: {
    before: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
    after: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80',
    tiers: {
      essential: [
        { act: 'Keep', part: 'Cabinets', desc: 'Clean, adjust hinges & pulls at 18 positions', range: [650, 1100] },
        { act: 'Keep', part: 'Countertop', desc: 'Seal perimeter & sink edge', range: [220, 380] },
        { act: 'Replace', part: 'Sink and faucet', desc: 'Single-handle pull-down faucet', range: [380, 620] },
        { act: 'Keep', part: 'Backsplash', desc: 'Refresh existing grout lines', range: [250, 440] },
        { act: 'Replace', part: 'Kitchen floor', desc: 'Sheet vinyl patch & transitions', range: [300, 500] }
      ],
      standard: [
        { act: 'Refinish', part: 'Cabinets', desc: 'Refinish fronts and boxes, new pulls at 18 positions', range: [3900, 6200] },
        { act: 'Replace', part: 'Countertop', desc: 'Replace with a stone-look quartz slab', range: [1300, 2100] },
        { act: 'Replace', part: 'Sink and faucet', desc: 'New sink and pull-down faucet', range: [650, 1100] },
        { act: 'Replace', part: 'Backsplash', desc: 'New ceramic tile backsplash', range: [900, 1500] },
        { act: 'Replace', part: 'Kitchen floor', desc: 'Install LVP', range: [1300, 2100] }
      ],
      premium: [
        { act: 'Replace', part: 'Cabinets', desc: 'Custom inset shaker cabinetry to ceiling', range: [12500, 19200] },
        { act: 'Replace', part: 'Countertop', desc: 'Honed stone waterfall island', range: [4200, 6800] },
        { act: 'Replace', part: 'Sink and faucet', desc: 'Fireclay apron sink & brass faucet', range: [1600, 2500] },
        { act: 'Replace', part: 'Backsplash', desc: 'Full-height slab backsplash', range: [2900, 4400] },
        { act: 'Replace', part: 'Kitchen floor', desc: 'Site-finished white oak', range: [3600, 6000] }
      ]
    }
  },
  living: {
    before: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    after: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    tiers: {
      essential: [
        { act: 'Patch', part: 'Walls & trim', desc: 'Patch drywall & two-coat paint', range: [650, 1150] },
        { act: 'Replace', part: 'Lighting', desc: 'Warm LED ceiling fixture', range: [280, 480] },
        { act: 'Keep', part: 'Flooring', desc: 'Deep clean & re-seat transitions', range: [270, 470] }
      ],
      standard: [
        { act: 'Replace', part: 'Flooring', desc: 'Engineered white oak (~290 sq ft)', range: [3100, 5100] },
        { act: 'Refinish', part: 'Walls & trim', desc: 'Skim coat, paint & 5" baseboards', range: [1650, 2700] },
        { act: 'Replace', part: 'Lighting', desc: '6 recessed dimmable LEDs', range: [1450, 2600] }
      ],
      premium: [
        { act: 'Replace', part: 'Flooring', desc: 'Wide-plank European oak', range: [5400, 8600] },
        { act: 'Replace', part: 'Fireplace', desc: 'Limestone surround & oak built-ins', range: [6200, 10200] },
        { act: 'Replace', part: 'Lighting', desc: 'Architectural cove + motorized shades', range: [2900, 4600] }
      ]
    }
  },
  bedroom: {
    before: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    after: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
    tiers: {
      essential: [
        { act: 'Repaint', part: 'Walls & trim', desc: 'Full room repaint & closet alignment', range: [550, 950] },
        { act: 'Replace', part: 'Carpet', desc: 'Builder-grade carpet & pad', range: [950, 1600] }
      ],
      standard: [
        { act: 'Replace', part: 'Flooring', desc: 'LVP or engineered wood (~210 sq ft)', range: [2200, 3600] },
        { act: 'Add', part: 'Closet system', desc: 'Modular wood closet organizer', range: [1400, 2400] },
        { act: 'Replace', part: 'Lighting', desc: 'Ceiling fan & recessed reading lights', range: [1100, 1850] }
      ],
      premium: [
        { act: 'Replace', part: 'Flooring', desc: 'Wide-plank white oak', range: [3900, 6200] },
        { act: 'Add', part: 'Custom millwork', desc: 'Fluted headboard wall & wardrobe', range: [5800, 9400] },
        { act: 'Replace', part: 'Windows', desc: 'Blackout linen drapery + recessed track', range: [2100, 3400] }
      ]
    }
  }
};

let baRoom = 'kitchen';
let baTier = 'standard';

document.getElementById('ba-range').addEventListener('input', e => {
  const v = e.target.value;
  document.getElementById('ba-before-layer').style.clipPath = `inset(0 ${100 - v}% 0 0)`;
  document.getElementById('ba-divider').style.left = `${v}%`;
});

function renderBA() {
  const data = BA_DATA[baRoom];
  const rows = data.tiers[baTier];
  document.getElementById('ba-before-img').src = data.before;
  document.getElementById('ba-after-img').src = data.after;

  let lo = 0, hi = 0;
  document.getElementById('ba-list').innerHTML = rows.map(r => {
    lo += r.range[0];
    hi += r.range[1];
    return `
      <li class="ba-row">
        <span class="ba-action ${r.act === 'Keep' ? 'is-keep' : ''}">${r.act}</span>
        <div class="ba-part"><strong>${r.part}</strong><span>${r.desc}</span></div>
        <div class="ba-cost">${formatMoney(r.range[0])} to ${formatMoney(r.range[1])}</div>
      </li>
    `;
  }).join('');
  document.getElementById('ba-total').innerHTML = `${formatMoney(lo)} <em>to</em> ${formatMoney(hi)}`;
}

document.querySelectorAll('[data-ba-room]').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('[data-ba-room]').forEach(x => x.classList.remove('is-active'));
  b.classList.add('is-active');
  baRoom = b.dataset.baRoom;
  renderBA();
}));
document.querySelectorAll('[data-ba-tier]').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('[data-ba-tier]').forEach(x => x.classList.remove('is-active'));
  b.classList.add('is-active');
  baTier = b.dataset.baTier;
  renderBA();
}));
renderBA();

/* =========================================================
   6. THREE RENOVATION PACKAGES (Interactive Swatches)
   ========================================================= */
const PACKAGES = [
  {
    key: 'essential',
    name: 'Essential',
    sub: 'Fix what must be fixed',
    base: [1800, 3040],
    swatches: [
      { part: 'Cabinets', opts: [['Oak, kept', '#b68e5c'], ['Cleaned & adjusted', '#c6a273']] },
      { part: 'Countertop', opts: [['Laminate, kept', '#d8d2c6'], ['Edge-sealed', '#ccc5b8']] },
      { part: 'Backsplash', opts: [['Existing tile, kept', '#dcd6ca'], ['Re-grouted', '#e3ded3']] },
      { part: 'Faucet', opts: [['Single-handle', '#b8bec2'], ['Brushed nickel', '#9fa6aa']] },
      { part: 'Floor', opts: [['Sheet vinyl', '#c9bfa9'], ['Vinyl plank patch', '#b9ad96']] }
    ]
  },
  {
    key: 'standard',
    name: 'Standard',
    sub: 'Modernize, keep what is sound',
    base: [9450, 15540],
    swatches: [
      { part: 'Cabinets', opts: [['Same doors, refinished', '#f0ede6'], ['Sage green painted', '#6e8074'], ['Warm white', '#faf8f4']] },
      { part: 'Countertop', opts: [['Quartz, veined white', '#f5f4f0'], ['Warm butcher block', '#b88b5a']] },
      { part: 'Backsplash', opts: [['Ceramic subway tile', '#eae7e0'], ['Glass mosaic', '#cfd8d4']] },
      { part: 'Faucet', opts: [['Pull-down matte black', '#242927'], ['Brushed stainless', '#b8bec2']] },
      { part: 'Floor', opts: [['Rigid-core LVP', '#b59268'], ['Porcelain tile', '#d2ccc0']] }
    ]
  },
  {
    key: 'premium',
    name: 'Premium',
    sub: 'A higher finish throughout',
    base: [24800, 38900],
    swatches: [
      { part: 'Cabinets', opts: [['Custom inset shaker', '#1e352f'], ['Rift-cut white oak', '#c5a070']] },
      { part: 'Countertop', opts: [['Honed marble waterfall', '#fcfbf8'], ['Taj Mahal quartzite', '#e6dfd1']] },
      { part: 'Backsplash', opts: [['Full-height stone slab', '#f4f1ea'], ['Zellige handmade tile', '#dfe5df']] },
      { part: 'Faucet', opts: [['Unlacquered brass', '#b5924c'], ['Satin bronze', '#6f553c']] },
      { part: 'Floor', opts: [['Site-finished white oak', '#c8a679'], ['Herringbone oak', '#b89262']] }
    ]
  }
];

const swatchIndices = {};
function renderPackages() {
  const grid = document.getElementById('packages-grid');
  grid.innerHTML = PACKAGES.map(pkg => {
    const itemsHtml = pkg.swatches.map((s, idx) => {
      const id = `${pkg.key}-${idx}`;
      const cur = swatchIndices[id] || 0;
      const [label, color] = s.opts[cur];
      return `
        <li>
          <button type="button" class="swatch-btn" data-swatch="${id}" data-max="${s.opts.length}">
            <div class="swatch-left">
              <span class="swatch-color" style="background:${color};"></span>
              <div><strong>${s.part}</strong><span>${label}</span></div>
            </div>
            <span class="swatch-more">${s.opts.length - 1} more</span>
          </button>
        </li>
      `;
    }).join('');
    return `
      <article class="pkg-card">
        <div class="pkg-head"><h3>${pkg.name}</h3><p>${pkg.sub}</p></div>
        <ul class="pkg-swatches">${itemsHtml}</ul>
        <div class="pkg-foot">
          <div class="pkg-price">${formatMoney(pkg.base[0])} <em>to</em> ${formatMoney(pkg.base[1])}</div>
          <p class="pkg-hint">Select a finish to see its options.</p>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-swatch]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.swatch;
      const max = Number(btn.dataset.max);
      swatchIndices[id] = ((swatchIndices[id] || 0) + 1) % max;
      renderPackages();
    });
  });
}
renderPackages();

/* =========================================================
   7. EVERY ROOM, PRICED ON THE PLAN
   ========================================================= */
const PLAN_ROOMS = {
  kitchen: {
    name: 'Kitchen', meta: '11 photos',
    unknown: 'Under the sink: Needs a close photo. Listed apart so it is never hidden inside the total.',
    items: [
      { id: 'pk-1', name: 'Base and wall cabinets', desc: 'Refinish fronts and boxes, new pulls at 18 positions', tiers: { essential: [650, 1100], standard: [3900, 6200], premium: [12500, 19200] } },
      { id: 'pk-2', name: 'Countertop, plastic laminate / quartz', desc: 'Replace with a stone-look surface', tiers: { essential: [220, 380], standard: [2400, 3900], premium: [5200, 8200] } },
      { id: 'pk-3', name: 'Flooring & backsplash', desc: 'Ceramic tile + rigid-core LVP', tiers: { essential: [550, 940], standard: [2200, 3600], premium: [4900, 7800] } },
      { id: 'pk-4', name: 'Sink, faucet & lighting', desc: 'Pull-down faucet & recessed LEDs', tiers: { essential: [380, 620], standard: [950, 1840], premium: [2200, 3700] } }
    ]
  },
  living: {
    name: 'Living room', meta: '8 photos',
    unknown: 'Subfloor flatness beneath carpet cannot be confirmed from photos.',
    items: [
      { id: 'pl-1', name: 'Flooring (290 sq ft)', desc: 'Engineered oak or LVP', tiers: { essential: [270, 470], standard: [3100, 5100], premium: [5400, 8600] } },
      { id: 'pl-2', name: 'Walls, paint & baseboards', desc: 'Two-coat eggshell & 5" trim', tiers: { essential: [650, 1150], standard: [1650, 2700], premium: [6200, 10200] } },
      { id: 'pl-3', name: 'Recessed lighting', desc: 'Dimmable LED layout', tiers: { essential: [280, 480], standard: [1450, 2600], premium: [2900, 4600] } }
    ]
  },
  bath: {
    name: 'Primary bath', meta: '6 photos',
    unknown: 'Shower pan membrane and drain rough-in require direct check.',
    items: [
      { id: 'pb-1', name: 'Vanity & stone top', desc: '48" vanity with double-sink prep', tiers: { essential: [420, 740], standard: [2600, 4300], premium: [5800, 9200] } },
      { id: 'pb-2', name: 'Shower surround & glass', desc: 'Porcelain tile + frameless door', tiers: { essential: [580, 980], standard: [4400, 7100], premium: [9200, 14500] } },
      { id: 'pb-3', name: 'Heated tile floor', desc: 'Porcelain hex tile', tiers: { essential: [320, 560], standard: [1800, 2800], premium: [3400, 5400] } }
    ]
  },
  basement: {
    name: 'Basement', meta: 'about 360 sq ft · 4 photos',
    unknown: 'Foundation wall behind wood paneling cannot be seen in photos.',
    items: [
      { id: 'pbs-1', name: 'Moisture-barrier flooring', desc: 'Subfloor panel + LVP', tiers: { essential: [600, 1050], standard: [4800, 8200], premium: [8400, 13600] } },
      { id: 'pbs-2', name: 'Framing, drywall & ceiling', desc: 'Drywall soffits & paint', tiers: { essential: [550, 920], standard: [6700, 11600], premium: [11200, 18400] } }
    ]
  },
  exterior: {
    name: 'Exterior', meta: '11 photos',
    unknown: 'Roof decking sheathing and rear siding behind ivy need close inspection.',
    items: [
      { id: 'pe-1', name: 'Brick & siding refresh', desc: 'Tuckpointing & fiber-cement trim', tiers: { essential: [900, 1600], standard: [6800, 11800], premium: [15200, 24000] } },
      { id: 'pe-2', name: 'Roof & gutters', desc: 'Shingle / standing-seam refresh', tiers: { essential: [750, 1300], standard: [4250, 7560], premium: [11800, 18500] } },
      { id: 'pe-3', name: 'Entry steps & beds', desc: 'Walkway & landscaping', tiers: { essential: [450, 900], standard: [2000, 3800], premium: [5600, 9200] } }
    ]
  }
};

let planRoom = 'kitchen';
let planTier = 'standard';
const planOff = new Set();

function roomSum(rk) {
  let lo = 0, hi = 0;
  PLAN_ROOMS[rk].items.forEach(it => {
    if (!planOff.has(it.id)) {
      lo += it.tiers[planTier][0];
      hi += it.tiers[planTier][1];
    }
  });
  return [lo, hi];
}

function renderPlan() {
  const r = PLAN_ROOMS[planRoom];
  document.getElementById('plan-room-meta').textContent = r.meta;
  document.getElementById('plan-room-title').textContent = r.name;
  document.getElementById('plan-unknown-text').textContent = r.unknown;
  const [rl, rh] = roomSum(planRoom);
  document.getElementById('plan-room-total').innerHTML = `${formatMoney(rl)} <em>to</em> ${formatMoney(rh)}`;

  const list = document.getElementById('plan-item-list');
  list.innerHTML = r.items.map(it => {
    const on = !planOff.has(it.id);
    const [il, ih] = it.tiers[planTier];
    return `
      <li class="plan-item ${on ? '' : 'is-off'}">
        <div><strong>${it.name}</strong><span>${it.desc}</span></div>
        <div class="plan-item-right">
          <span>${formatMoney(il)}–${formatMoney(ih)}</span>
          <input type="checkbox" class="toggle-chk" data-plan-chk="${it.id}" ${on ? 'checked' : ''} aria-label="Include ${it.name}" />
        </div>
      </li>
    `;
  }).join('');

  list.querySelectorAll('[data-plan-chk]').forEach(chk => {
    chk.addEventListener('change', () => {
      if (chk.checked) planOff.delete(chk.dataset.planChk);
      else planOff.add(chk.dataset.planChk);
      renderPlan();
    });
  });

  let wl = 0, wh = 0;
  Object.keys(PLAN_ROOMS).forEach(k => {
    const [kl, kh] = roomSum(k);
    wl += kl; wh += kh;
    const el = document.querySelector(`[data-fg-cost="${k}"]`);
    if (el) el.textContent = `${formatMoney(kl)} – ${formatMoney(kh)}`;
  });
  document.getElementById('plan-whole-total').innerHTML = `${formatMoney(wl)} <em>to</em> ${formatMoney(wh)}`;
}

document.querySelectorAll('[data-plan-room]').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('[data-plan-room]').forEach(x => x.classList.remove('is-selected'));
  b.classList.add('is-selected');
  planRoom = b.dataset.planRoom;
  renderPlan();
}));
document.querySelectorAll('[data-plan-tier]').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('[data-plan-tier]').forEach(x => x.classList.remove('is-active'));
  b.classList.add('is-active');
  planTier = b.dataset.planTier;
  renderPlan();
}));
renderPlan();

/* =========================================================
   8. MOBILE MENU & WAITLIST MODAL
   ========================================================= */
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileDrawer = document.getElementById('mobile-drawer');
mobileBtn.addEventListener('click', () => {
  const open = !mobileDrawer.hidden;
  mobileDrawer.hidden = open;
  mobileBtn.setAttribute('aria-expanded', String(!open));
});
mobileDrawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mobileDrawer.hidden = true;
  mobileBtn.setAttribute('aria-expanded', 'false');
}));

const modal = document.getElementById('waitlist-modal');
const form = document.getElementById('waitlist-form');
const success = document.getElementById('waitlist-success');
document.querySelectorAll('[data-open-waitlist]').forEach(b => b.addEventListener('click', () => {
  modal.hidden = false;
  success.hidden = true;
}));
document.getElementById('modal-close').addEventListener('click', () => { modal.hidden = true; });
modal.addEventListener('click', e => { if (e.target === modal) modal.hidden = true; });
form.addEventListener('submit', e => {
  e.preventDefault();
  success.hidden = false;
  form.reset();
});
