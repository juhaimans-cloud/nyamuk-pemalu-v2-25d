// "Sekolah Khusus Nyamuk Pemalu" v2 — 49.0s 2.5D Hand-Drawn Cartoon (9:16, 30fps)
// No chalkboard text (Pak Guru speaks!), pulled-back bedroom framing, cozy bedroom props,
// articulated slapping hand with palm + 5 fingers, zero wing/ruler clipping.
import {makeLook} from '/cartoon/look.js';

const L = makeLook({
  bg: '#efe2cb', fog: '#ead8bb', fogDensity: 0.011,
  exposure: 0.95, focus: 2.6, blur: 3.6,
  bloom: [0.2, 0.45, 0.94], seed: 37
});
const {THREE, scene, camera, rnd, tex, line, brush, shade, paint, mix, smooth} = L;
function lerp(a, b, t) { return a + (b - a) * t; }

// ---------- painted hand-drawn textures ----------
const wallTex = tex(1024, 1024, (g, w, h) => {
  g.fillStyle = '#f2e4cc'; g.fillRect(0, 0, w, h);
  brush(g, w, h, '#faeed9', 90, 50, 0.25);
  g.fillStyle = '#d4a373'; g.fillRect(0, h * 0.72, w, h * 0.28);
  line(g, 0, h * 0.72, w, h * 0.72, 6, '#5c3b24');
}, [2, 1]);

const floorTex = tex(1024, 1024, (g, w, h) => {
  g.fillStyle = '#c89666'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 8; i++) {
    const y = i * (h / 8);
    g.fillStyle = shade('#c89666', (rnd() - 0.5) * 0.12); g.fillRect(0, y, w, h / 8);
    line(g, 0, y, w, y, 5, '#5b3922');
  }
}, [3, 3]);

// Clean chalkboard — ZERO text, soft chalk smudges & wooden frame
const boardCleanTex = tex(1024, 512, (g, w, h) => {
  g.fillStyle = '#254c3a'; g.fillRect(0, 0, w, h);
  brush(g, w, h, '#35664f', 95, 48, 0.22);
  brush(g, w, h, '#dff0e6', 45, 22, 0.06);
  // wooden border
  line(g, 14, 14, w - 14, 14, 22, '#7a4f2d');
  line(g, 14, h - 14, w - 14, h - 14, 22, '#7a4f2d');
  line(g, 14, 14, 14, h - 14, 22, '#7a4f2d');
  line(g, w - 14, 14, w - 14, h - 14, 22, '#7a4f2d');
});

// Window texture with moon & subtle clouds for night bedroom
const nightWinTex = tex(512, 512, (g, w, h) => {
  g.fillStyle = '#0d1b33'; g.fillRect(0, 0, w, h);
  brush(g, w, h, '#1a2f52', 60, 35, 0.35);
  // Stars
  g.fillStyle = '#fff9db';
  for (let i = 0; i < 18; i++) {
    const sx = 36 + rnd() * (w - 72);
    const sy = 36 + rnd() * (h - 140);
    g.beginPath(); g.arc(sx, sy, 3 + rnd() * 3, 0, Math.PI * 2); g.fill();
  }
  // Crescent moon
  g.fillStyle = '#ffe599';
  g.beginPath(); g.arc(w * 0.68, h * 0.3, 62, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#0d1b33';
  g.beginPath(); g.arc(w * 0.61, h * 0.27, 54, 0, Math.PI * 2); g.fill();
  // Window frame crossbars
  line(g, 12, 12, w - 12, 12, 24, '#3a4a63');
  line(g, 12, h - 12, w - 12, h - 12, 24, '#3a4a63');
  line(g, 12, 12, 12, h - 12, 24, '#3a4a63');
  line(g, w - 12, 12, w - 12, h - 12, 24, '#3a4a63');
  line(g, w / 2, 12, w / 2, h - 12, 16, '#3a4a63');
  line(g, 12, h / 2, w - 12, h / 2, 16, '#3a4a63');
});

const M = {
  wall: paint({map: wallTex, roughness: 0.85}),
  floor: paint({map: floorTex, roughness: 0.8}),
  desk: paint({color: '#a46c3e', roughness: 0.72}),
  boardClean: paint({map: boardCleanTex}),
  woodDark: paint({color: '#6e4526', roughness: 0.75}),
  chalk: paint({color: '#f5f5f0', roughness: 0.9}),
  eraser: paint({color: '#d97706', roughness: 0.85}),
  darkBug: paint({color: '#3f454d', roughness: 0.45}),
  rikoBody: paint({color: '#5a6270', roughness: 0.45}),
  wing: new THREE.MeshBasicMaterial({color: '#dff6ff', transparent: true, opacity: 0.6, side: THREE.DoubleSide}),
  blush: paint({color: '#ff8fa3', roughness: 0.5}),
  sweat: paint({color: '#7dd3fc', roughness: 0.25}),
  eyeW: paint({color: '#ffffff', roughness: 0.3}),
  eyeB: paint({color: '#18181b', roughness: 0.3}),
  glasses: paint({color: '#f59e0b', roughness: 0.3, metalness: 0.4}),
  ruler: paint({color: '#e5b869', roughness: 0.6}),
  nightWall: paint({color: '#1b2840', roughness: 0.92}),
  nightWin: paint({map: nightWinTex}),
  bedFrame: paint({color: '#5a3a22', roughness: 0.8}),
  bedSheet: paint({color: '#2d4b7a', roughness: 0.88}),
  blanket: paint({color: '#4f7cac', roughness: 0.88}),
  pillow: paint({color: '#f3ede2', roughness: 0.9}),
  lampBase: paint({color: '#7c5333', roughness: 0.7}),
  lampShade: new THREE.MeshStandardMaterial({color: '#ffe08a', emissive: '#ffbd4a', emissiveIntensity: 0.9, roughness: 0.6}),
  skin: paint({color: '#e8b392', roughness: 0.65}),
  skinDark: paint({color: '#d49a76', roughness: 0.62}),
  sleeve: paint({color: '#64748b', roughness: 0.85})
};

// ---------- Helper: cute expressive 2.5D mosquito ----------
function makeMosquito({bodyMat, scale = 1, glasses = false, blush = false}) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.135, 0.33, 8, 14), bodyMat);
  body.rotation.x = 0.22; body.position.y = 0.42; body.castShadow = true; g.add(body);
  const head = new THREE.Group(); head.position.set(0, 0.72, 0.07); g.add(head);
  const hBall = new THREE.Mesh(new THREE.SphereGeometry(0.165, 16, 12), bodyMat);
  hBall.castShadow = true; head.add(hBall);
  // Long thin proboscis
  const snout = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.023, 0.31, 8), M.darkBug);
  snout.rotation.x = Math.PI / 2 + 0.14; snout.position.set(0, -0.04, 0.24); head.add(snout);
  // Big expressive eyes
  for (const s of [-1, 1]) {
    const ew = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), M.eyeW);
    ew.position.set(s * 0.072, 0.03, 0.125); head.add(ew);
    const eb = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 8), M.eyeB);
    eb.position.set(s * 0.072, 0.03, 0.172); head.add(eb);
    if (glasses) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.066, 0.01, 6, 14), M.glasses);
      ring.position.set(s * 0.072, 0.03, 0.16); head.add(ring);
    }
    if (blush) {
      const bl = new THREE.Mesh(new THREE.SphereGeometry(0.034, 8, 8), M.blush);
      bl.scale.set(1.28, 0.65, 0.5); bl.position.set(s * 0.105, -0.04, 0.125); head.add(bl);
    }
  }
  // Slightly more compact wings to prevent neighbor clipping
  const wingL = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.14), M.wing);
  wingL.position.set(-0.24, 0.53, -0.09); wingL.rotation.set(-0.35, 0.22, 0.28); g.add(wingL);
  const wingR = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.14), M.wing);
  wingR.position.set(0.24, 0.53, -0.09); wingR.rotation.set(-0.35, -0.22, -0.28); g.add(wingR);
  // Thin legs
  for (const s of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.31, 6), M.eyeB);
    leg.position.set(s * 0.068, 0.16, 0); g.add(leg);
  }
  g.scale.setScalar(scale);
  return {g, head, wingL, wingR};
}

// ---------- Helper: stylized slapping hand with palm + 4 fingers + thumb ----------
function makeGiantHand() {
  const hg = new THREE.Group();
  // Wrist / cuff
  const wrist = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.24, 0.62), M.skinDark);
  wrist.position.set(0, 0, -0.78); hg.add(wrist);
  const cuff = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.28, 0.45), M.sleeve);
  cuff.position.set(0, 0, -1.25); hg.add(cuff);
  // Palm
  const palm = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.26, 0.96), M.skinDark);
  palm.castShadow = true; hg.add(palm);
  // 4 rounded fingers extending forward (+z)
  const fSpecs = [
    {x: -0.43, len: 0.68, r: 0.115},
    {x: -0.15, len: 0.78, r: 0.12},
    {x:  0.14, len: 0.75, r: 0.118},
    {x:  0.42, len: 0.62, r: 0.11},
  ];
  for (const f of fSpecs) {
    const fin = new THREE.Mesh(new THREE.CapsuleGeometry(f.r, f.len, 6, 10), M.skinDark);
    fin.rotation.x = Math.PI / 2;
    fin.position.set(f.x, -0.01, 0.48 + f.len * 0.42);
    fin.castShadow = true;
    hg.add(fin);
  }
  // Thumb extending outward (-x)
  const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.56, 6, 10), M.skinDark);
  thumb.rotation.z = Math.PI / 2;
  thumb.rotation.y = 0.55;
  thumb.position.set(-0.78, -0.01, 0.16);
  thumb.castShadow = true;
  hg.add(thumb);
  return hg;
}

// ---------- SCENE GROUP A: Warm Classroom (x = 0) ----------
const classRoom = new THREE.Group();
scene.add(classRoom);
const cFloor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), M.floor);
cFloor.rotation.x = -Math.PI / 2; cFloor.receiveShadow = true; classRoom.add(cFloor);
const cBack = new THREE.Mesh(new THREE.BoxGeometry(9, 4.8, 0.2), M.wall);
cBack.position.set(0, 2.4, -2.9); classRoom.add(cBack);

// Clean chalkboard + wooden tray + chalk sticks + eraser
const board = new THREE.Mesh(new THREE.BoxGeometry(3.1, 1.55, 0.08), M.boardClean);
board.position.set(0, 1.98, -2.74); classRoom.add(board);
const tray = new THREE.Mesh(new THREE.BoxGeometry(3.22, 0.07, 0.18), M.woodDark);
tray.position.set(0, 1.18, -2.66); classRoom.add(tray);
const chalk1 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.16, 8), M.chalk);
chalk1.rotation.z = Math.PI / 2; chalk1.position.set(-0.6, 1.23, -2.64); classRoom.add(chalk1);
const chalk2 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.12, 8), M.chalk);
chalk2.rotation.z = Math.PI / 2; chalk2.rotation.y = 0.3; chalk2.position.set(-0.35, 1.23, -2.62); classRoom.add(chalk2);
const eraser = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.07, 0.1), M.eraser);
eraser.position.set(0.75, 1.25, -2.63); classRoom.add(eraser);

// Teacher mosquito placed cleanly on left, ruler pointing toward board (NO clipping with students)
const teacher = makeMosquito({bodyMat: M.darkBug, scale: 1.32, glasses: true});
teacher.g.position.set(-1.05, 0.28, -1.85);
teacher.g.rotation.y = 0.18;
classRoom.add(teacher.g);
const ruler = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.88, 0.025), M.ruler);
ruler.position.set(0.28, 0.68, 0.02);
ruler.rotation.z = 0.42; // angles UP & RIGHT toward the board, away from front desks
ruler.rotation.x = -0.25;
teacher.g.add(ruler);

// Panic sweat drop on teacher (visible in final announcement shot)
const sweatDrop = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), M.sweat);
sweatDrop.scale.set(0.75, 1.35, 0.65);
sweatDrop.position.set(0.18, 0.86, 0.16);
sweatDrop.visible = false;
teacher.g.add(sweatDrop);

// 3 desks spaced wider so wings never overlap
const students = [];
for (let i = 0; i < 3; i++) {
  const dx = -0.96 + i * 0.96;
  const desk = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.36, 0.42), M.desk);
  desk.position.set(dx, 0.18, 0.22); desk.castShadow = true; classRoom.add(desk);
  const st = makeMosquito({bodyMat: i === 1 ? M.rikoBody : M.darkBug, scale: i === 1 ? 0.98 : 0.94, blush: i === 1});
  st.g.position.set(dx, 0.36, 0.19);
  classRoom.add(st.g);
  students.push(st);
}
const rikoClass = students[1];

// ---------- SCENE GROUP B: Cozy Night Bedroom Practice (x = 24) ----------
const nightRoom = new THREE.Group();
nightRoom.position.set(24, 0, 0);
scene.add(nightRoom);

// Back wall + moonlit window
const nBack = new THREE.Mesh(new THREE.BoxGeometry(11, 6.5, 0.2), M.nightWall);
nBack.position.set(0, 2.8, -3.3); nightRoom.add(nBack);
const nWin = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.75, 0.08), M.nightWin);
nWin.position.set(-1.35, 2.65, -3.15); nightRoom.add(nWin);

// Bed frame + mattress + pillow + blanket
const bedFrame = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.45, 3.6), M.bedFrame);
bedFrame.position.set(0, 0.22, -0.5); nightRoom.add(bedFrame);
const mattress = new THREE.Mesh(new THREE.BoxGeometry(6.1, 0.42, 3.35), M.bedSheet);
mattress.position.set(0, 0.62, -0.5); mattress.receiveShadow = true; nightRoom.add(mattress);
const pillow = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.28, 1.05), M.pillow);
pillow.position.set(-2.05, 0.92, -0.95); pillow.rotation.y = 0.08; nightRoom.add(pillow);
const blanket = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.16, 2.6), M.blanket);
blanket.position.set(0.75, 0.88, -0.35); nightRoom.add(blanket);

// Cozy nightstand + warm glowing lamp (top-right corner)
const nightstand = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.05, 0.85), M.bedFrame);
nightstand.position.set(2.05, 0.52, -2.15); nightRoom.add(nightstand);
const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.14, 0.55, 10), M.lampBase);
lampStem.position.set(2.05, 1.32, -2.15); nightRoom.add(lampStem);
const lampShade = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.38, 0.38, 14), M.lampShade);
lampShade.position.set(2.05, 1.72, -2.15); nightRoom.add(lampShade);

// Clear human forearm + sleeve cuff lying across blanket
const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 3.2, 12, 20), M.skin);
arm.rotation.z = Math.PI / 2; arm.position.set(-0.05, 1.15, -0.35); arm.castShadow = true; nightRoom.add(arm);
const armSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 0.95, 16), M.sleeve);
armSleeve.rotation.z = Math.PI / 2; armSleeve.position.set(-1.95, 1.15, -0.35); nightRoom.add(armSleeve);

// Riko flying & landing cleanly on forearm
const rikoNight = makeMosquito({bodyMat: M.rikoBody, scale: 0.68, blush: true});
rikoNight.g.position.set(-1.3, 2.25, -0.2); nightRoom.add(rikoNight.g);

// Stylized slapping hand descending from above
const giantHand = makeGiantHand();
giantHand.position.set(0.05, 5.6, -0.28);
nightRoom.add(giantHand);

// Lighting
scene.add(new THREE.HemisphereLight('#fff4dc', '#7a6249', 1.15));
const sun = new THREE.DirectionalLight('#ffdfa6', 1.35);
sun.position.set(2.6, 5.0, 3.8); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); scene.add(sun);
const moon = new THREE.PointLight('#93c5fd', 3.0, 14, 1.4);
moon.position.set(22.6, 3.8, 0.6); scene.add(moon);
const lampLight = new THREE.PointLight('#ffcf75', 2.6, 9, 1.6);
lampLight.position.set(26.05, 2.15, -2.0); scene.add(lampLight);

const air = L.dust(28, [-1.5, 0.5, -2.5], [1.5, 2.6, 0.8], '#fff4cc', 0.02, 0.42);

// ---------- 49.0s Short: 10 camera angles, ZERO built-in captions (clean SRT burned by FFmpeg!) ----------
L.play({
  seconds: 49.0,
  captions: [],
  shots: [
    // 1. Wide Classroom Establishing (nar1: 0.15 -> 4.27)
    {from: 0.0, to: 4.4, zoom: {punches: [[0.0, 0.12]]},
     focusOn: () => [0, 1.35, -1.5],
     camera(t, k) {
       k = smooth(k); sweatDrop.visible = false;
       camera.position.set(...mix([0.05, 1.72, 3.65], [0.0, 1.62, 3.05], k));
       camera.lookAt(0, 1.32, -1.8);
       teacher.wingL.rotation.z = 0.22 + Math.sin(t * 9) * 0.1;
       teacher.wingR.rotation.z = -0.22 - Math.sin(t * 9) * 0.1;
     }},
    // 2. Close-up Pak Guru speaking rule #1 (guru1: 4.49 -> 10.03)
    {from: 4.4, to: 10.2, zoom: {punches: [[4.49, 0.16]]},
     focusOn: () => [-1.05, 1.15, -1.85],
     camera(t, k) {
       k = smooth(k); sweatDrop.visible = false;
       camera.position.set(...mix([-0.42, 1.48, 0.25], [-0.58, 1.42, -0.05], k));
       camera.lookAt(-0.98, 1.24, -1.85);
       ruler.rotation.z = 0.42 + Math.sin(t * 8) * 0.18;
       teacher.head.rotation.y = 0.16 * Math.sin(t * 3.5);
       teacher.head.rotation.x = 0.08 * Math.sin(t * 7);
     }},
    // 3. Medium Pan across 3 Students stopping on Riko (nar2 part 1: 10.29 -> 16.2)
    {from: 10.2, to: 16.2, zoom: {punches: [[10.29, 0.1]]},
     focusOn: () => [0, 0.92, 0.19],
     camera(t, k) {
       k = smooth(k);
       camera.position.set(...mix([-1.05, 1.22, 2.45], [0.05, 1.14, 1.92], k));
       camera.lookAt(mix([-0.5, 0.95, 0.18], [0.0, 0.96, 0.19], k)[0], 0.96, 0.19);
       rikoClass.head.rotation.x = 0.16 + Math.sin(t * 4.5) * 0.05;
     }},
    // 4. Tight Close-up Riko fluttering wings shyly (16.2 -> 21.1)
    {from: 16.2, to: 21.1, zoom: {punches: [[16.6, 0.16]]},
     focusOn: () => [0, 1.05, 0.19],
     camera(t, k) {
       k = smooth(k);
       camera.position.set(...mix([0.14, 1.15, 1.55], [-0.08, 1.12, 1.32], k));
       camera.lookAt(0, 1.04, 0.19);
       rikoClass.wingL.rotation.z = 0.22 + Math.sin(t * 24) * 0.18;
       rikoClass.wingR.rotation.z = -0.22 - Math.sin(t * 24) * 0.18;
       rikoClass.head.rotation.z = Math.sin(t * 3) * 0.1;
     }},
    // 5. Wide Cozy Night Bedroom (window + moon + pillow + lamp + forearm) (21.1 -> 26.1)
    {from: 21.1, to: 26.1, zoom: {punches: [[21.6, 0.1]]},
     focusOn: () => [24, 1.45, -0.8],
     camera(t, k) {
       k = smooth(k);
       camera.position.set(...mix([24.3, 2.75, 4.15], [24.0, 2.45, 3.45], k));
       camera.lookAt(24, 1.35, -0.85);
       rikoNight.g.position.set(lerp(-1.45, -0.65, k), lerp(2.45, 1.95, k), -0.22);
       rikoNight.wingL.rotation.z = 0.2 + Math.sin(t * 32) * 0.3;
       rikoNight.wingR.rotation.z = -0.2 - Math.sin(t * 32) * 0.3;
       rikoNight.g.visible = true; giantHand.position.y = 5.6;
     }},
    // 6. Side Tracking Riko flying slowly (pulled back so FULL head stays in frame!) (26.1 -> 30.8)
    {from: 26.1, to: 30.8, zoom: {punches: [[26.4, 0.08]]},
     focusOn: () => [24 + rikoNight.g.position.x, rikoNight.g.position.y + 0.28, -0.22],
     camera(t, k) {
       k = smooth(k);
       rikoNight.g.position.set(-0.65 + 0.7 * k, 1.95 - 0.42 * k, -0.22);
       camera.position.set(...mix([23.0, 2.15, 2.35], [24.15, 2.02, 2.05], k));
       camera.lookAt(24 + rikoNight.g.position.x, rikoNight.g.position.y + 0.28, -0.3);
       rikoNight.wingL.rotation.z = 0.2 + Math.sin(t * 34) * 0.28;
       rikoNight.wingR.rotation.z = -0.2 - Math.sin(t * 34) * 0.28;
     }},
    // 7. Medium Close-up Riko landing politely on arm (HEAD FULLY VISIBLE) (30.8 -> 35.0)
    {from: 30.8, to: 35.0, zoom: {punches: [[31.1, 0.14]]},
     focusOn: () => [24.05, 1.85, -0.25],
     camera(t, k) {
       k = smooth(k);
       rikoNight.g.position.set(0.05, 1.54, -0.25);
       rikoNight.head.rotation.x = 0.22 * k;
       camera.position.set(...mix([24.48, 2.08, 1.85], [24.28, 2.0, 1.52], k));
       camera.lookAt(24.05, 1.86, -0.25);
       rikoNight.wingL.rotation.z = 0.15; rikoNight.wingR.rotation.z = -0.15;
     }},
    // 8. Close-up Riko asking politely ("Permisi, Kak...") (HEAD FULLY VISIBLE) (35.0 -> 39.1)
    {from: 35.0, to: 39.1, zoom: {punches: [[35.13, 0.14]]},
     focusOn: () => [24.05, 1.92, -0.25],
     camera(t, k) {
       k = smooth(k);
       rikoNight.g.position.set(0.05, 1.54, -0.25);
       rikoNight.head.rotation.x = 0.12 + Math.sin(t * 6) * 0.08;
       giantHand.position.y = 5.6;
       camera.position.set(...mix([24.24, 2.06, 1.48], [24.16, 2.04, 1.28], k));
       camera.lookAt(24.05, 1.9, -0.25);
     }},
    // 9. Wide Action: ARTICULATED GIANT HAND SLAPS DOWN ("PLAK!!") (39.1 -> 40.4)
    {from: 39.1, to: 40.4, zoom: {punches: [[39.47, 0.24]]},
     focusOn: () => [24.05, 1.55, -0.3],
     camera(t, k) {
       const slap = Math.min(1, Math.max(0, (t - 39.28) / 0.19));
       giantHand.position.y = 5.6 - slap * 3.96;
       const shake = t >= 39.47 ? Math.exp(-(t - 39.47) * 12) * 0.16 : 0;
       camera.position.set(24.12 + Math.sin(t * 72) * shake, 2.25 + Math.cos(t * 68) * shake, 3.15);
       camera.lookAt(24.05, 1.45, -0.35);
       rikoNight.g.visible = t < 39.49;
     }},
    // 10. Classroom Closing — Panicked Pak Guru + Riko + CTA (40.4 -> 49.0)
    {from: 40.4, to: 49.0, zoom: {punches: [[40.47, 0.16], [44.9, 0.1]]},
     focusOn: () => [-0.25, 1.35, -1.0],
     camera(t, k) {
       k = smooth(k); sweatDrop.visible = true;
       const panik = t < 44.6 ? 1 : 0.25;
       camera.position.set(...mix([-0.38, 1.55, 2.85], [-0.15, 1.48, 2.45], k));
       camera.lookAt(-0.35, 1.26, -1.2);
       teacher.head.rotation.z = Math.sin(t * 16) * 0.08 * panik;
       teacher.head.rotation.y = Math.sin(t * 7) * 0.18 * panik;
       ruler.rotation.z = 0.42 + Math.sin(t * 14) * 0.28 * panik;
       sweatDrop.position.y = 0.88 - ((t * 0.4) % 0.18);
       rikoClass.head.rotation.x = 0.28; // sheepish bowed head
     }}
  ],
  world(t) {
    air.position.y = t * 0.03;
    air.rotation.y = t * 0.02;
  }
});
