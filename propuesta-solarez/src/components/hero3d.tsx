import { useEffect, useRef, useState, type RefObject } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { HERO_FALLBACK_IMAGE } from '../data/solarez';
import { ResilientImage } from './ResilientImage';

interface Hero3DSceneProps {
  scrollProgressRef: RefObject<number>;
}

const _dummy = new THREE.Object3D();

function createSolarPanelTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Anodized dark aluminum outer frame
    ctx.fillStyle = '#182b24';
    ctx.fillRect(0, 0, 512, 512);

    // Deep monocrystalline silicon background
    const grad = ctx.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0, '#071b16');
    grad.addColorStop(0.5, '#0b2620');
    grad.addColorStop(1, '#061511');
    ctx.fillStyle = grad;
    ctx.fillRect(14, 14, 484, 484);

    // Solar cell grid (6x10 cells)
    const cols = 6;
    const rows = 10;
    const cellW = 484 / cols;
    const cellH = 484 / rows;

    ctx.strokeStyle = 'rgba(134, 224, 91, 0.22)';
    ctx.lineWidth = 2;

    for (let c = 0; c <= cols; c++) {
      const x = 14 + c * cellW;
      ctx.beginPath();
      ctx.moveTo(x, 14);
      ctx.lineTo(x, 498);
      ctx.stroke();

      // Subtle silver busbars inside each column
      if (c < cols) {
        ctx.strokeStyle = 'rgba(244, 246, 241, 0.08)';
        ctx.lineWidth = 1;
        for (const offset of [0.3, 0.7]) {
          const bx = x + cellW * offset;
          ctx.beginPath();
          ctx.moveTo(bx, 14);
          ctx.lineTo(bx, 498);
          ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(134, 224, 91, 0.22)';
        ctx.lineWidth = 2;
      }
    }

    for (let r = 0; r <= rows; r++) {
      const y = 14 + r * cellH;
      ctx.beginPath();
      ctx.moveTo(14, y);
      ctx.lineTo(498, y);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(8, maxAnisotropy || 1);
  texture.needsUpdate = true;
  return texture;
}

function createMountainMesh(
  width: number,
  height: number,
  zPos: number,
  seedOffset: number,
  colorHex: number
): THREE.Mesh {
  const segments = 64;
  const geo = new THREE.PlaneGeometry(width, height, segments, 1);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    if (y > 0) {
      const ridge =
        Math.sin(x * 0.07 + seedOffset) * (height * 0.32) +
        Math.cos(x * 0.16 + seedOffset * 1.7) * (height * 0.16) +
        Math.sin(x * 0.34 + seedOffset * 0.5) * (height * 0.06);
      pos.setY(i, y + ridge);
    }
  }

  geo.computeVertexNormals();
  const mat = new THREE.MeshBasicMaterial({
    color: colorHex,
    fog: true,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(0, height * 0.35 - 1.5, zPos);
  return mesh;
}

export function Hero3DScene({ scrollProgressRef }: Hero3DSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      setFallbackActive(true);
      return;
    }

    let isSoftwareGl = false;
    try {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) {
        setFallbackActive(true);
        return;
      }
      const ext = probe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param));
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
        gpu
      );
    } catch {
      setFallbackActive(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setFallbackActive(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x08231a);
    scene.fog = new THREE.FogExp2(0x132e22, 0.015);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 260);
    camera.position.set(0, 5.2, 16.5);

    // Studio environment reflection for solar glass & frames
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // Gradient sunset sky dome
    const skyGeo = new THREE.SphereGeometry(140, 32, 24);
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTopColor: { value: new THREE.Color(0x061a13) },
        uMidColor: { value: new THREE.Color(0x0f3527) },
        uHorizonColor: { value: new THREE.Color(0xffb547) },
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uTopColor;
        uniform vec3 uMidColor;
        uniform vec3 uHorizonColor;
        varying vec3 vWorldPos;
        void main() {
          float h = normalize(vWorldPos).y;
          float midMix = smoothstep(-0.08, 0.25, h);
          float topMix = smoothstep(0.18, 0.68, h);
          vec3 col = mix(uHorizonColor * 0.85, uMidColor, midMix);
          col = mix(col, uTopColor, topMix);
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const skyDome = new THREE.Mesh(skyGeo, skyMat);
    scene.add(skyDome);

    // Setting sun sphere + additive halo
    const sunGeo = new THREE.CircleGeometry(7.5, 48);
    const sunMat = new THREE.MeshBasicMaterial({
      color: 0xffd282,
      fog: false,
    });
    const sunMesh = new THREE.Mesh(sunGeo, sunMat);
    sunMesh.position.set(14, 12, -88);
    scene.add(sunMesh);

    const haloGeo = new THREE.PlaneGeometry(46, 46);
    const haloMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColor: { value: new THREE.Color(0xffb547) },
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
        varying vec2 vUv;
        void main() {
          float d = distance(vUv, vec2(0.5)) * 2.0;
          float alpha = pow(max(0.0, 1.0 - d), 2.6) * 0.72;
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    haloMesh.position.set(14, 12, -88.5);
    scene.add(haloMesh);

    // Layered mountains
    const mountainFar = createMountainMesh(240, 18, -76, 1.2, 0x0b261d);
    const mountainNear = createMountainMesh(200, 13, -54, 4.7, 0x081e17);
    scene.add(mountainFar, mountainNear);

    // Ground terrain plane
    const groundGeo = new THREE.PlaneGeometry(180, 140);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x071a14,
      roughness: 0.92,
      metalness: 0.05,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, -0.02, -20);
    scene.add(ground);

    // Lighting rig: warm key sun + cool hemisphere + rim light
    const hemiLight = new THREE.HemisphereLight(0x86e05b, 0x08231a, 0.7);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xffb547, 2.8);
    sunLight.position.set(18, 14, -35);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x86e05b, 1.15);
    rimLight.position.set(-14, 10, 14);
    scene.add(rimLight);

    // Instanced solar panel array
    const cols = 14;
    const rows = 9;
    const totalPanels = cols * rows;
    const panelGeo = new THREE.BoxGeometry(2.1, 0.08, 1.25);
    const panelTex = createSolarPanelTexture(
      renderer.capabilities.getMaxAnisotropy()
    );

    const panelMat = new THREE.MeshPhysicalMaterial({
      map: panelTex,
      roughness: 0.18,
      metalness: 0.6,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
    });

    panelMat.onBeforeCompile = (shader) => {
      shader.uniforms.uSweepTime = { value: 0 };
      panelMat.userData.shader = shader;
      shader.vertexShader = shader.vertexShader.replace(
        '#include <common>',
        `#include <common>
         varying vec3 vWorldInstancePos;`
      );
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         vec4 wp = vec4(transformed, 1.0);
         #ifdef USE_INSTANCING
           wp = instanceMatrix * wp;
         #endif
         vWorldInstancePos = (modelMatrix * wp).xyz;`
      );
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <common>',
        `#include <common>
         uniform float uSweepTime;
         varying vec3 vWorldInstancePos;`
      );
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
         float sweepWave = sin(vWorldInstancePos.x * 0.18 + vWorldInstancePos.z * 0.22 - uSweepTime * 1.45);
         float glint = smoothstep(0.92, 1.0, sweepWave);
         totalEmissiveRadiance += mix(vec3(0.52, 0.88, 0.36), vec3(1.0, 0.71, 0.28), 0.55) * glint * 0.55;`
      );
    };

    const panelMesh = new THREE.InstancedMesh(panelGeo, panelMat, totalPanels);
    panelMesh.frustumCulled = false;

    const panelTargets: { x: number; y: number; z: number; delay: number }[] = [];
    const spacingX = 2.65;
    const spacingZ = 2.45;
    let idx = 0;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (c - (cols - 1) / 2) * spacingX;
        const z = -r * spacingZ + 4.5;
        const distFromCenter = Math.hypot(x * 0.08, (r - 2) * 0.14);
        panelTargets.push({ x, y: 0.65, z, delay: distFromCenter * 0.32 });

        _dummy.position.set(x, -0.6, z);
        _dummy.rotation.set(0.46, 0, 0);
        _dummy.scale.set(1, 0.01, 1);
        _dummy.updateMatrix();
        panelMesh.setMatrixAt(idx, _dummy.matrix);
        idx++;
      }
    }
    panelMesh.instanceMatrix.needsUpdate = true;
    scene.add(panelMesh);

    // Floating sunlight dust particles
    const particleCount = 180;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 44;
      particlePositions[i * 3 + 1] = Math.random() * 14 + 0.5;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 34 - 8;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0xffd082,
      size: 0.14,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer parallax state
    let pointerX = 0;
    let pointerY = 0;
    let camX = 0;
    let camY = 5.2;
    let camZ = 16.5;
    let isVisible = true;
    let isInViewport = true;
    let frameId = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
      );
    };
    window.addEventListener('resize', onResize, { passive: true });

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
      if (isVisible && isInViewport && frameId === 0) {
        clock.getDelta();
        scheduleNext();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const observer = new IntersectionObserver(
      (entries) => {
        isInViewport = entries[0]?.isIntersecting ?? true;
        if (isVisible && isInViewport && frameId === 0) {
          clock.getDelta();
          scheduleNext();
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      frameId = 0;
      setFallbackActive(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const clock = new THREE.Clock();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      frameId = 0;
      if (!isVisible || !isInViewport) return;

      const delta = Math.min(clock.getDelta(), 0.1);
      elapsed += delta;

      // Update wave emergence of panels on load (first ~2s)
      let needsMatrixUpdate = false;
      if (elapsed < 3.2) {
        needsMatrixUpdate = true;
        for (let i = 0; i < totalPanels; i++) {
          const t = panelTargets[i];
          const progress = THREE.MathUtils.clamp(
            (elapsed - t.delay) / 0.85,
            0,
            1
          );
          const eased = 1 - Math.pow(1 - progress, 3);
          _dummy.position.set(t.x, THREE.MathUtils.lerp(-0.6, t.y, eased), t.z);
          _dummy.rotation.set(0.46, 0, 0);
          _dummy.scale.set(1, Math.max(0.05, eased), 1);
          _dummy.updateMatrix();
          panelMesh.setMatrixAt(i, _dummy.matrix);
        }
        if (needsMatrixUpdate) panelMesh.instanceMatrix.needsUpdate = true;
      }

      if (panelMat.userData.shader) {
        panelMat.userData.shader.uniforms.uSweepTime.value = elapsed;
      }

      // Gentle upward drift of sunlight particles
      particles.rotation.y = elapsed * 0.025;
      particles.position.y = Math.sin(elapsed * 0.4) * 0.25;

      // Smooth damped camera tracking mouse + scroll progress
      const scrollNorm = scrollProgressRef.current ?? 0;
      const targetX = pointerX * 1.45;
      const targetY = 5.2 - pointerY * 0.75 - scrollNorm * 1.6;
      const targetZ = 16.5 - scrollNorm * 7.5;

      camX = THREE.MathUtils.damp(camX, targetX, 4.5, delta);
      camY = THREE.MathUtils.damp(camY, targetY, 4.5, delta);
      camZ = THREE.MathUtils.damp(camZ, targetZ, 4.5, delta);

      camera.position.set(camX, camY, camZ);
      camera.lookAt(camX * 0.3, 1.4 - scrollNorm * 0.6, -18);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        scheduleNext();
      }
    }

    function scheduleNext() {
      if (!isVisible || !isInViewport) return;
      frameId = requestAnimationFrame(tick);
    }

    scheduleNext();

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);

      panelGeo.dispose();
      panelTex.dispose();
      panelMat.dispose();
      skyGeo.dispose();
      skyMat.dispose();
      sunGeo.dispose();
      sunMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      mountainFar.geometry.dispose();
      (mountainFar.material as THREE.Material).dispose();
      mountainNear.geometry.dispose();
      (mountainNear.material as THREE.Material).dispose();
      groundGeo.dispose();
      groundMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  if (fallbackActive) {
    return (
      <div className="absolute inset-0 z-0 overflow-hidden bg-forest">
        <ResilientImage
          src={HERO_FALLBACK_IMAGE.src}
          alt={HERO_FALLBACK_IMAGE.alt}
          priority
          className="h-full w-full object-cover opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest via-forest/65 to-forest/40"
        />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 h-full w-full overflow-hidden"
    />
  );
}
