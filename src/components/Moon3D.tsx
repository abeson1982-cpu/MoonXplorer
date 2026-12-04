import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Compass, Pause, Play, RotateCcw, Sun } from "lucide-react";
import { LUNAR_LANDMARKS } from "../data/lunarData";
import type { LunarLandmark } from "../types";
import { getLunarPhaseForDate } from "../utils/lunarCalculations";

function latLonToUV(lat: number, lon: number) {
  const u = 0.5 + lon / 360;
  const vTop = (90 - lat) / 180;
  return { u, vTop };
}

function latLonToSphereVec(lat: number, lon: number, radius: number) {
  const { u, vTop } = latLonToUV(lat, lon);
  const phi = u * Math.PI * 2;
  const theta = vTop * Math.PI;
  const x = -radius * Math.cos(phi) * Math.sin(theta);
  const y = radius * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  return new THREE.Vector3(x, y, z);
}

// High-definition procedural lunar albedo & topographic relief generator
function createLunarTextures() {
  const width = 1536;
  const height = 768;

  const albedoCanvas = document.createElement("canvas");
  albedoCanvas.width = width;
  albedoCanvas.height = height;
  const aCtx = albedoCanvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext("2d")!;

  let seed = 421969;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  // Pearl-silver highland base
  aCtx.fillStyle = "#c9d0da";
  aCtx.fillRect(0, 0, width, height);

  bCtx.fillStyle = "#8c8c8c";
  bCtx.fillRect(0, 0, width, height);

  // Subtle multi-scale highland terrain mottling
  for (let i = 0; i < 1100; i++) {
    const x = rand() * width;
    const y = rand() * height;
    const r = rand() * 78 + 14;
    const shade = Math.floor(178 + (rand() - 0.5) * 52);
    const grad = aCtx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, `rgba(${shade},${shade + 4},${shade + 10},0.28)`);
    grad.addColorStop(1, "rgba(0,0,0,0)");
    aCtx.fillStyle = grad;
    aCtx.beginPath();
    aCtx.arc(x, y, r, 0, Math.PI * 2);
    aCtx.fill();

    const bShade = Math.floor(128 + (rand() - 0.5) * 78);
    const bGrad = bCtx.createRadialGradient(x, y, 0, x, y, r);
    bGrad.addColorStop(0, `rgba(${bShade},${bShade},${bShade},0.28)`);
    bGrad.addColorStop(1, "rgba(0,0,0,0)");
    bCtx.fillStyle = bGrad;
    bCtx.beginPath();
    bCtx.arc(x, y, r, 0, Math.PI * 2);
    bCtx.fill();
  }

  // Geographically positioned dark basaltic Maria using (lat, lon)
  const mariaGeo = [
    { lat: 18.4, lon: -48, rx: 142, ry: 116, rot: -0.22, tint: "50, 58, 76" }, // Oceanus Procellarum
    { lat: 33, lon: -16, rx: 82, ry: 68, rot: 0.1, tint: "56, 65, 84" },     // Mare Imbrium
    { lat: 28, lon: 18, rx: 58, ry: 48, rot: 0.2, tint: "52, 62, 82" },      // Mare Serenitatis
    { lat: 8.5, lon: 31.4, rx: 66, ry: 52, rot: -0.28, tint: "44, 56, 78" }, // Mare Tranquillitatis
    { lat: 17, lon: 59, rx: 34, ry: 34, rot: 0, tint: "52, 60, 78" },        // Mare Crisium
    { lat: -8, lon: 51, rx: 52, ry: 44, rot: 0.3, tint: "56, 64, 80" },      // Mare Fecunditatis
    { lat: -21, lon: -16, rx: 60, ry: 44, rot: 0.15, tint: "58, 66, 82" },   // Mare Nubium
    { lat: -53, lon: -165, rx: 108, ry: 70, rot: 0, tint: "78, 86, 102" },   // South Pole-Aitken basin
    { lat: 27, lon: 148, rx: 40, ry: 36, rot: 0.1, tint: "62, 70, 86" },     // Mare Moscoviense
  ];

  for (const m of mariaGeo) {
    const { u, vTop } = latLonToUV(m.lat, m.lon);
    const cx = u * width;
    const cy = vTop * height;

    aCtx.save();
    aCtx.translate(cx, cy);
    aCtx.rotate(m.rot);
    const grad = aCtx.createRadialGradient(0, 0, m.rx * 0.15, 0, 0, m.rx);
    grad.addColorStop(0, `rgba(${m.tint}, 0.92)`);
    grad.addColorStop(0.68, `rgba(${m.tint}, 0.72)`);
    grad.addColorStop(1, `rgba(${m.tint}, 0)`);
    aCtx.fillStyle = grad;
    aCtx.scale(1, m.ry / m.rx);
    aCtx.beginPath();
    aCtx.arc(0, 0, m.rx, 0, Math.PI * 2);
    aCtx.fill();
    aCtx.restore();

    bCtx.save();
    bCtx.translate(cx, cy);
    bCtx.rotate(m.rot);
    const bGrad = bCtx.createRadialGradient(0, 0, 0, 0, 0, m.rx);
    bGrad.addColorStop(0, "rgba(84, 84, 84, 0.62)");
    bGrad.addColorStop(1, "rgba(128, 128, 128, 0)");
    bCtx.fillStyle = bGrad;
    bCtx.scale(1, m.ry / m.rx);
    bCtx.beginPath();
    bCtx.arc(0, 0, m.rx, 0, Math.PI * 2);
    bCtx.fill();
    bCtx.restore();
  }

  // Montes Apenninus ridge near Mons Huygens
  {
    const { u, vTop } = latLonToUV(19.9, -2.9);
    const mx = u * width;
    const my = vTop * height;
    bCtx.strokeStyle = "rgba(245, 245, 245, 0.68)";
    bCtx.lineWidth = 8;
    bCtx.lineCap = "round";
    bCtx.beginPath();
    bCtx.moveTo(mx - 24, my + 20);
    bCtx.quadraticCurveTo(mx, my, mx + 28, my - 24);
    bCtx.stroke();
  }

  // Multi-scale impact craters
  for (let i = 0; i < 2800; i++) {
    const x = rand() * width;
    const y = rand() * height;
    const radius = Math.pow(rand(), 3.1) * 36 + 1.5;
    const isBright = rand() > 0.6;

    aCtx.beginPath();
    aCtx.arc(x, y, radius, 0, Math.PI * 2);
    aCtx.fillStyle = isBright
      ? "rgba(232, 238, 246, 0.28)"
      : "rgba(88, 96, 112, 0.28)";
    aCtx.fill();

    aCtx.beginPath();
    aCtx.arc(x, y, radius * 0.92, 0, Math.PI * 2);
    aCtx.strokeStyle = "rgba(244, 247, 252, 0.28)";
    aCtx.lineWidth = Math.max(0.7, radius * 0.13);
    aCtx.stroke();

    bCtx.beginPath();
    bCtx.arc(x, y, radius, 0, Math.PI * 2);
    bCtx.fillStyle = "rgba(56, 56, 56, 0.5)";
    bCtx.fill();

    bCtx.beginPath();
    bCtx.arc(x, y, radius * 1.05, 0, Math.PI * 2);
    bCtx.strokeStyle = "rgba(232, 232, 232, 0.52)";
    bCtx.lineWidth = Math.max(0.8, radius * 0.2);
    bCtx.stroke();
  }

  // Tycho & Copernicus bright ejecta rays
  const rayCraters = [
    { lat: -43.3, lon: -11.2, len: 195, r: 9.5 },
    { lat: 9.6, lon: -20.1, len: 120, r: 10 },
  ];
  for (const rc of rayCraters) {
    const { u, vTop } = latLonToUV(rc.lat, rc.lon);
    const rx = u * width;
    const ry = vTop * height;
    for (let r = 0; r < 28; r++) {
      const angle = (r / 28) * Math.PI * 2 + rand() * 0.2;
      const dist = rc.len * (0.45 + rand() * 0.78);
      const grad = aCtx.createLinearGradient(
        rx,
        ry,
        rx + Math.cos(angle) * dist,
        ry + Math.sin(angle) * dist
      );
      grad.addColorStop(0, "rgba(248, 250, 252, 0.78)");
      grad.addColorStop(1, "rgba(248, 250, 252, 0)");
      aCtx.strokeStyle = grad;
      aCtx.lineWidth = rand() * 2.2 + 0.8;
      aCtx.beginPath();
      aCtx.moveTo(rx, ry);
      aCtx.lineTo(rx + Math.cos(angle) * dist, ry + Math.sin(angle) * dist);
      aCtx.stroke();
    }
    aCtx.beginPath();
    aCtx.arc(rx, ry, rc.r, 0, Math.PI * 2);
    aCtx.fillStyle = "#f1f5f9";
    aCtx.fill();
  }

  const albedoTex = new THREE.CanvasTexture(albedoCanvas);
  albedoTex.colorSpace = THREE.SRGBColorSpace;
  albedoTex.wrapS = THREE.RepeatWrapping;

  const bumpTex = new THREE.CanvasTexture(bumpCanvas);
  bumpTex.wrapS = THREE.RepeatWrapping;

  return { albedoTex, bumpTex };
}

export const Moon3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [sunAngle, setSunAngle] = useState(30);
  const [selectedLandmark, setSelectedLandmark] = useState<LunarLandmark>(
    LUNAR_LANDMARKS[0]
  );
  const [webglFallback, setWebglFallback] = useState(false);

  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;

  const lightRef = useRef<THREE.DirectionalLight | null>(null);
  const moonMeshRef = useRef<THREE.Mesh | null>(null);
  const markerGroupRef = useRef<THREE.Group | null>(null);
  const targetRotRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!lightRef.current) return;
    const rad = (sunAngle * Math.PI) / 180;
    lightRef.current.position.set(
      Math.cos(rad) * 6,
      1.1,
      Math.sin(rad) * 6
    );
  }, [sunAngle]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglFallback(true);
      return;
    }

    const width = container.clientWidth || 540;
    const height = container.clientHeight || 540;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.z = 3.55;

    const { albedoTex, bumpTex } = createLunarTextures();

    const MOON_RADIUS = 1.24;
    const geometry = new THREE.SphereGeometry(MOON_RADIUS, 88, 88);
    const material = new THREE.MeshStandardMaterial({
      map: albedoTex,
      bumpMap: bumpTex,
      bumpScale: 0.046,
      roughness: 0.9,
      metalness: 0.04,
    });

    const moon = new THREE.Mesh(geometry, material);
    moon.rotation.y = -Math.PI / 2 - 0.18;
    moon.rotation.x = 0.08;
    moonMeshRef.current = moon;
    scene.add(moon);

    // Target Landmark Pinpoint Reticle attached to Moon surface
    const markerGroup = new THREE.Group();
    const ringGeo = new THREE.RingGeometry(0.036, 0.052, 32);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.95,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    const dotGeo = new THREE.CircleGeometry(0.015, 16);
    const dotMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      side: THREE.DoubleSide,
    });
    const dotMesh = new THREE.Mesh(dotGeo, dotMat);
    markerGroup.add(ringMesh);
    markerGroup.add(dotMesh);
    moon.add(markerGroup);
    markerGroupRef.current = markerGroup;

    const initialVec = latLonToSphereVec(
      LUNAR_LANDMARKS[0].lat,
      LUNAR_LANDMARKS[0].lon,
      MOON_RADIUS + 0.012
    );
    markerGroup.position.copy(initialVec);
    markerGroup.lookAt(initialVec.clone().multiplyScalar(2));

    // Atmospheric icy-cyan & soft lavender Fresnel rim glow shell
    const glowGeometry = new THREE.SphereGeometry(MOON_RADIUS * 1.13, 56, 56);
    const glowMaterial = new THREE.ShaderMaterial({
      uniforms: {
        glowColor: { value: new THREE.Color(0x7dd3fc) },
        secondaryColor: { value: new THREE.Color(0xc4b5fd) },
      },
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 glowColor;
        uniform vec3 secondaryColor;
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.65 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
          vec3 mixed = mix(glowColor, secondaryColor, 0.32);
          gl_FragColor = vec4(mixed, clamp(intensity, 0.0, 0.65));
        }
      `,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
    });
    const atmosphereGlow = new THREE.Mesh(glowGeometry, glowMaterial);
    scene.add(atmosphereGlow);

    // Delicate tilted orbital ring around Moon
    const orbitPts: THREE.Vector3[] = [];
    const orbitRadius = 1.54;
    for (let i = 0; i <= 128; i++) {
      const a = (i / 128) * Math.PI * 2;
      orbitPts.push(new THREE.Vector3(Math.cos(a) * orbitRadius, 0, Math.sin(a) * orbitRadius));
    }
    const orbitGeo = new THREE.BufferGeometry().setFromPoints(orbitPts);
    const orbitMat = new THREE.LineBasicMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.18,
    });
    const orbitRing = new THREE.LineLoop(orbitGeo, orbitMat);
    orbitRing.rotation.x = 0.42;
    orbitRing.rotation.z = -0.18;
    scene.add(orbitRing);

    const sunLight = new THREE.DirectionalLight(0xffffff, 2.85);
    const initialRad = (sunAngle * Math.PI) / 180;
    sunLight.position.set(
      Math.cos(initialRad) * 6,
      1.1,
      Math.sin(initialRad) * 6
    );
    lightRef.current = sunLight;
    scene.add(sunLight);

    const earthshine = new THREE.AmbientLight(0x93c5fd, 0.28);
    scene.add(earthshine);

    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      targetRotRef.current = null;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      moon.rotation.y += dx * 0.007;
      moon.rotation.x = Math.max(
        -1.1,
        Math.min(1.1, moon.rotation.x + dy * 0.005)
      );
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.style.cursor = "grab";
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let frameId = 0;
    let clockTime = 0;
    const animate = () => {
      clockTime += 0.04;
      const pulse = 1 + Math.sin(clockTime) * 0.14;
      ringMesh.scale.set(pulse, pulse, 1);

      if (targetRotRef.current && !isDragging) {
        const dx = targetRotRef.current.x - moon.rotation.x;
        let dy = targetRotRef.current.y - moon.rotation.y;
        while (dy > Math.PI) dy -= Math.PI * 2;
        while (dy < -Math.PI) dy += Math.PI * 2;

        moon.rotation.x += dx * 0.09;
        moon.rotation.y += dy * 0.09;

        if (Math.abs(dx) < 0.005 && Math.abs(dy) < 0.005) {
          targetRotRef.current = null;
        }
      } else if (autoRotateRef.current && !isDragging && !prefersReducedMotion) {
        moon.rotation.y += 0.0016;
      }

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      material.dispose();
      glowGeometry.dispose();
      glowMaterial.dispose();
      orbitGeo.dispose();
      orbitMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      dotGeo.dispose();
      dotMat.dispose();
      albedoTex.dispose();
      bumpTex.dispose();
      renderer.dispose();
    };
  }, []);

  const focusCoords = (lat: number, lon: number) => {
    const vec = latLonToSphereVec(lat, lon, 1.24 + 0.012);
    if (markerGroupRef.current) {
      markerGroupRef.current.position.copy(vec);
      markerGroupRef.current.lookAt(vec.clone().multiplyScalar(2));
    }
    const targetY = -Math.atan2(vec.x, vec.z);
    const targetX = ((lat * Math.PI) / 180) * 0.65;
    targetRotRef.current = { x: targetX, y: targetY };
  };

  const focusLandmark = (landmark: LunarLandmark) => {
    setSelectedLandmark(landmark);
    setAutoRotate(false);
    focusCoords(landmark.lat, landmark.lon);
  };

  const syncTodayPhase = () => {
    const status = getLunarPhaseForDate(new Date());
    const angleDeg = Math.round(status.phaseFraction * 360 - 90);
    setSunAngle(Math.max(-80, Math.min(140, angleDeg)));
  };

  return (
    <div className="flex flex-col items-center w-full">
      {/* Expansive Focal 3D Lunar Sphere Stage */}
      <div className="relative w-full max-w-[540px] aspect-square flex items-center justify-center">
        {/* Soft silver-cyan-lavender lunar halo */}
        <div
          className="absolute inset-2 rounded-full bg-[radial-gradient(circle,rgba(186,230,253,0.28)_0%,rgba(125,211,252,0.14)_44%,rgba(167,139,250,0.08)_64%,transparent_76%)] pointer-events-none animate-lunar-breathe"
          aria-hidden="true"
        />

        {webglFallback ? (
          <div className="w-80 h-80 rounded-full bg-[radial-gradient(circle_at_35%_35%,#f8fafc,#94a3b8_55%,#0f172a_92%)] shadow-[0_0_80px_rgba(125,211,252,0.3)] border border-sky-200/25" />
        ) : (
          <div
            ref={containerRef}
            className="w-full h-full touch-none select-none"
            aria-label="Interactive 3D rotating Moon globe. Drag to inspect lunar landmarks."
          />
        )}

        {/* Quiet Corner Drag Prompt */}
        <div className="pointer-events-none absolute top-3 right-3 text-[11px] font-mono-tabular text-sky-200/75 hidden sm:block">
          Drag Globe to Rotate
        </div>
      </div>

      {/* Sleek Translucent Horizon Control Strip (No Heavy Dashboard Box) */}
      <div className="w-full max-w-xl mt-2 pt-4 border-t border-sky-200/15 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoRotate((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-sky-200/20 bg-white/[0.06] text-slate-100 hover:bg-sky-400/20 hover:border-sky-300/45 transition-colors cursor-pointer whitespace-nowrap"
            >
              {autoRotate ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-sky-300" />
                  Pause Spin
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-sky-300" />
                  Auto Spin
                </>
              )}
            </button>

            <button
              type="button"
              onClick={syncTodayPhase}
              title="Set solar lighting angle to approximate today's lunar phase"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-indigo-200/25 bg-indigo-400/15 text-indigo-100 hover:bg-indigo-400/25 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Sun className="w-3.5 h-3.5 text-sky-300" />
              Today&apos;s Light
            </button>

            <button
              type="button"
              onClick={() => {
                setSunAngle(30);
                setAutoRotate(true);
                targetRotRef.current = { x: 0.08, y: -Math.PI / 2 - 0.18 };
              }}
              aria-label="Reset 3D Moon view"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-600/60 text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          <label className="flex items-center gap-2 text-xs text-slate-200">
            <span className="whitespace-nowrap">Sun Angle</span>
            <input
              type="range"
              min={-80}
              max={140}
              value={sunAngle}
              onChange={(e) => setSunAngle(Number(e.target.value))}
              className="w-24 accent-sky-300 cursor-pointer"
              aria-label="Adjust solar illumination angle on 3D Moon"
            />
          </label>
        </div>

        {/* Landmark Quick Focus & Near/Far Hemisphere */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tabular text-sky-200/90 uppercase tracking-wider">
            <span className="inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-sky-300" />
              Target Surface Landmarks
            </span>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setAutoRotate(false);
                  targetRotRef.current = { x: 0.05, y: -Math.PI / 2 };
                }}
                className="text-[11px] text-slate-200 hover:text-sky-300 transition-colors cursor-pointer"
              >
                Near Side
              </button>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <button
                type="button"
                onClick={() => {
                  setAutoRotate(false);
                  targetRotRef.current = { x: 0.05, y: Math.PI / 2 };
                }}
                className="text-[11px] text-slate-200 hover:text-sky-300 transition-colors cursor-pointer"
              >
                Far Side
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {LUNAR_LANDMARKS.map((lm) => {
              const active = selectedLandmark.id === lm.id;
              return (
                <button
                  key={lm.id}
                  type="button"
                  onClick={() => focusLandmark(lm)}
                  className={`px-2.5 py-1 text-xs rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? "bg-sky-300 text-slate-950 font-semibold"
                      : "text-slate-200 hover:text-white border border-sky-200/20 bg-white/[0.04] hover:border-sky-300/45"
                  }`}
                >
                  {lm.name.split(" (")[0]}
                </button>
              );
            })}
          </div>

          <div className="pt-1.5 text-xs text-slate-300 leading-relaxed">
            <span className="text-white font-semibold">{selectedLandmark.name}</span>
            <span aria-hidden="true" className="mx-1.5 text-slate-500">·</span>
            <span className="font-mono-tabular text-sky-300">{selectedLandmark.coordinates}</span>
            <span aria-hidden="true" className="mx-1.5 text-slate-500">·</span>
            <span className="text-slate-300">{selectedLandmark.summary}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
