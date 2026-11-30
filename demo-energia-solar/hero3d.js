// Escena 3D del hero: campo de placas solares al atardecer (Three.js).
// - DPR máximo 2, se pausa fuera de la pantalla, respeta prefers-reduced-motion.
// - Devuelve { setScroll(p), setPointer(x, y), destroy() } o null si no hay WebGL.
import * as THREE from "./vendor/three.module.min.js";

function supportsWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch { return false; }
}

// Textura de célula solar dibujada en canvas (sin imágenes externas)
function panelTexture() {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 160;
  const g = c.getContext("2d");
  const grd = g.createLinearGradient(0, 0, 256, 160);
  grd.addColorStop(0, "#1d4596"); grd.addColorStop(1, "#0f2a66");
  g.fillStyle = grd; g.fillRect(0, 0, 256, 160);
  g.strokeStyle = "rgba(190,210,255,.55)"; g.lineWidth = 2;
  for (let x = 0; x <= 256; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 160); g.stroke(); }
  for (let y = 0; y <= 160; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); }
  g.strokeStyle = "rgba(220,230,255,.18)"; g.lineWidth = 1;
  for (let x = 16; x < 256; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 160); g.stroke(); }
  g.strokeStyle = "#d9dee6"; g.lineWidth = 8; g.strokeRect(0, 0, 256, 160);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function glowTexture(inner, outer) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d");
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, inner); grd.addColorStop(0.18, inner); grd.addColorStop(0.4, outer); grd.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function initHero(canvas, { reducedMotion = false } = {}) {
  if (!supportsWebGL()) return null;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: (window.devicePixelRatio || 1) < 2, powerPreference: "high-performance" });
  } catch { return null; }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const horizon = new THREE.Color("#e9955a");
  scene.fog = new THREE.Fog(horizon, 18, 70);

  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 200);
  const sunDir = new THREE.Vector3(0.55, 0.12, -1).normalize();

  // ---------- Cielo ----------
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      uTop: { value: new THREE.Color("#0a2a47") },
      uMid: { value: new THREE.Color("#3b7ea6") },
      uHor: { value: new THREE.Color("#f2a35e") },
      uSun: { value: sunDir.clone() },
    },
    vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform vec3 uTop, uMid, uHor, uSun; varying vec3 vDir;
      void main(){
        float h = clamp(vDir.y, -0.2, 1.0);
        vec3 col = mix(uHor, uMid, smoothstep(0.0, 0.28, h));
        col = mix(col, uTop, smoothstep(0.28, 0.85, h));
        float s = max(dot(normalize(vDir), normalize(uSun)), 0.0);
        col += vec3(1.0, 0.72, 0.4) * pow(s, 18.0) * 0.9 + vec3(1.0, 0.6, 0.3) * pow(s, 4.0) * 0.25;
        if (h < 0.0) col = mix(uHor * 0.6, vec3(0.03,0.12,0.09), smoothstep(0.0, -0.2, h));
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(100, 32, 16), skyMat);
  scene.add(sky);

  // ---------- Sol ----------
  const sunPos = sunDir.clone().multiplyScalar(80);
  const sun = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture("rgba(255,245,210,1)", "rgba(255,170,80,.45)"), blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true }));
  sun.position.copy(sunPos); sun.scale.setScalar(30);
  scene.add(sun);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture("rgba(255,200,120,.5)", "rgba(255,140,60,.12)"), blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true, opacity: 0.8 }));
  halo.position.copy(sunPos); halo.scale.setScalar(90);
  scene.add(halo);

  // ---------- Montañas (siluetas por capas) ----------
  const ridge = (z, h, color, seed) => {
    const shape = new THREE.Shape();
    shape.moveTo(-120, -5);
    for (let x = -120; x <= 120; x += 6) {
      const y = h * (0.55 + 0.45 * Math.sin(x * 0.045 + seed) * Math.cos(x * 0.021 + seed * 2)) + Math.sin(x * 0.2 + seed) * 0.6;
      shape.lineTo(x, y);
    }
    shape.lineTo(120, -5); shape.lineTo(-120, -5);
    const m = new THREE.Mesh(new THREE.ShapeGeometry(shape), new THREE.MeshBasicMaterial({ color, fog: true }));
    m.position.set(0, 0, z);
    scene.add(m);
  };
  ridge(-62, 9, "#4b5f78", 1.3);
  ridge(-48, 6, "#2f4a46", 2.1);
  ridge(-36, 3.5, "#1d3b2c", 0.4);

  // ---------- Suelo ondulado ----------
  const groundGeo = new THREE.PlaneGeometry(160, 90, 80, 45);
  groundGeo.rotateX(-Math.PI / 2);
  const pos = groundGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const far = Math.max(0, -z - 6) / 40;
    pos.setY(i, Math.sin(x * 0.12) * Math.cos(z * 0.1) * 0.6 * far + far * far * 1.5);
  }
  groundGeo.computeVertexNormals();
  const ground = new THREE.Mesh(groundGeo, new THREE.MeshStandardMaterial({ color: "#1f4a30", roughness: 0.95, metalness: 0 }));
  ground.position.z = -20;
  scene.add(ground);

  // ---------- Placas (InstancedMesh) ----------
  const tex = panelTexture();
  const panelMat = new THREE.MeshStandardMaterial({ map: tex, metalness: 0.25, roughness: 0.32, color: "#ffffff" });
  const uniforms = { uTime: { value: 0 } };
  panelMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vWP;")
      .replace("#include <project_vertex>", "#include <project_vertex>\n vec4 wp = vec4(transformed,1.0);\n #ifdef USE_INSTANCING\n wp = instanceMatrix * wp;\n #endif\n vWP = (modelMatrix * wp).xyz;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vWP; uniform float uTime;")
      .replace("#include <dithering_fragment>", "#include <dithering_fragment>\n float band = smoothstep(1.4, 0.0, abs(vWP.x * 0.7 + vWP.z * 0.35 - mod(uTime * 6.0, 60.0) + 30.0));\n gl_FragColor.rgb += vec3(1.0, 0.82, 0.55) * band * 0.45;");
  };

  const COLS = 11, ROWS = 8;
  const count = COLS * ROWS;
  const panels = new THREE.InstancedMesh(new THREE.BoxGeometry(1.9, 0.05, 1.15), panelMat, count);
  const legs = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 6), new THREE.MeshStandardMaterial({ color: "#9aa3ad", metalness: 0.7, roughness: 0.4 }), count);
  const base = [];
  let k = 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const x = (c - (COLS - 1) / 2) * 2.15 + (r % 2) * 0.4;
      const z = -1.5 - r * 2.6;
      const dist = Math.hypot(x, z + 1.5);
      base.push({ x, z, delay: dist * 0.06 });
      k++;
    }
  }
  const tmp = new THREE.Object3D();
  const tilt = 0.42; // inclinadas hacia la cámara para lucir las células
  function placePanels(t) {
    for (let i = 0; i < count; i++) {
      const b = base[i];
      const p = reducedMotion ? 1 : THREE.MathUtils.clamp((t - b.delay) / 0.9, 0, 1);
      const e = 1 - Math.pow(1 - p, 3);
      tmp.position.set(b.x, 0.75 - (1 - e) * 1.2, b.z);
      tmp.rotation.set(tilt + (1 - e) * 1.1, 0, 0);
      tmp.scale.setScalar(0.001 + e * 0.999);
      tmp.updateMatrix();
      panels.setMatrixAt(i, tmp.matrix);
      tmp.position.set(b.x, 0.35 * e, b.z - 0.25);
      tmp.rotation.set(0, 0, 0);
      tmp.scale.set(1, 0.001 + e * 0.7, 1);
      tmp.updateMatrix();
      legs.setMatrixAt(i, tmp.matrix);
    }
    panels.instanceMatrix.needsUpdate = true;
    legs.instanceMatrix.needsUpdate = true;
  }
  scene.add(panels, legs);

  // ---------- Partículas de luz ----------
  const N = 260;
  const pGeo = new THREE.BufferGeometry();
  const pArr = new Float32Array(N * 3);
  const pSeed = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    pArr[i * 3] = (Math.random() - 0.5) * 30;
    pArr[i * 3 + 1] = Math.random() * 7 + 0.3;
    pArr[i * 3 + 2] = -Math.random() * 30 + 4;
    pSeed[i] = Math.random() * 10;
  }
  pGeo.setAttribute("position", new THREE.BufferAttribute(pArr, 3));
  const dust = new THREE.Points(pGeo, new THREE.PointsMaterial({ size: 0.07, color: "#ffd9a0", transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false }));
  scene.add(dust);

  // ---------- Luces ----------
  scene.add(new THREE.HemisphereLight("#9cc7e8", "#1b3a28", 0.75));
  const key = new THREE.DirectionalLight("#ffc488", 2.6);
  key.position.copy(sunDir).multiplyScalar(30);
  scene.add(key);
  const fill = new THREE.DirectionalLight("#ffe2bd", 1.5); // luz cálida frontal sobre las placas
  fill.position.set(4, 9, 12);
  scene.add(fill);
  const rim = new THREE.DirectionalLight("#86e05b", 0.35);
  rim.position.set(-10, 5, 8);
  scene.add(rim);

  // ---------- Cámara / interacción ----------
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let scrollP = 0, scrollSmooth = 0;
  const lookAt = new THREE.Vector3();

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = camera.aspect < 0.8 ? 62 : 45;
    camera.updateProjectionMatrix();
  }

  const clock = new THREE.Clock();
  let running = true, raf = 0, introT = reducedMotion ? 10 : 0;

  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    if (introT < 10) introT += dt;
    placePanels(introT);
    uniforms.uTime.value = reducedMotion ? 2 : t;

    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;
    scrollSmooth += (scrollP - scrollSmooth) * 0.1;

    const portrait = camera.aspect < 0.8;
    const drift = reducedMotion ? 0 : Math.sin(t * 0.15) * 0.4;
    camera.position.set(
      pointer.x * 1.2 + drift + (portrait ? 0.6 : 0),
      3.1 + pointer.y * 0.5 + scrollSmooth * 2.5,
      9.5 - scrollSmooth * 6
    );
    lookAt.set(pointer.x * 0.6 + (portrait ? 1.2 : 0), 1.1 - scrollSmooth * 0.6, -12);
    camera.lookAt(lookAt);

    if (!reducedMotion) {
      const a = pGeo.attributes.position.array;
      for (let i = 0; i < N; i++) {
        a[i * 3 + 1] += Math.sin(t * 0.6 + pSeed[i]) * 0.003 + 0.002;
        a[i * 3] += Math.cos(t * 0.3 + pSeed[i]) * 0.002;
        if (a[i * 3 + 1] > 8) a[i * 3 + 1] = 0.3;
      }
      pGeo.attributes.position.needsUpdate = true;
      halo.material.opacity = 0.7 + Math.sin(t * 0.8) * 0.1;
    }

    renderer.render(scene, camera);
    if (running && !reducedMotion) raf = requestAnimationFrame(frame);
  }

  resize();
  const ro = new ResizeObserver(() => { resize(); if (reducedMotion || !running) renderer.render(scene, camera); });
  ro.observe(canvas);

  // Pausa fuera de la pantalla
  const io = new IntersectionObserver(([e]) => {
    const vis = e.isIntersecting;
    if (vis && !running) { running = true; clock.getDelta(); if (!reducedMotion) raf = requestAnimationFrame(frame); }
    if (!vis && running) { running = false; cancelAnimationFrame(raf); }
  }, { threshold: 0 });
  io.observe(canvas);

  const onVis = () => {
    if (document.hidden) { running = false; cancelAnimationFrame(raf); }
    else if (!running) { running = true; clock.getDelta(); if (!reducedMotion) raf = requestAnimationFrame(frame); }
  };
  document.addEventListener("visibilitychange", onVis);

  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); running = false; cancelAnimationFrame(raf); document.documentElement.classList.add("no-webgl"); });

  frame();

  return {
    setPointer(x, y) { pointer.tx = x; pointer.ty = y; },
    setScroll(p) { scrollP = p; if (reducedMotion) frame(); },
    destroy() {
      running = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      scene.traverse((o) => { o.geometry?.dispose?.(); const m = o.material; if (m) (Array.isArray(m) ? m : [m]).forEach((mm) => { mm.map?.dispose?.(); mm.dispose(); }); });
      renderer.dispose();
    },
  };
}
