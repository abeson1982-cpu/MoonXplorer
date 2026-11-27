import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Pause, Play, RotateCcw } from "lucide-react";
import { LUNAR_LANDMARKS } from "../data/lunarData";
import type { LunarLandmark } from "../types";

// Procedural deterministic lunar surface albedo & elevation canvas generator
function createLunarTextures() {
  const width = 1024;
  const height = 512;

  const albedoCanvas = document.createElement("canvas");
  albedoCanvas.width = width;
  albedoCanvas.height = height;
  const aCtx = albedoCanvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext("2d")!;

  // Deterministic PRNG
  let seed = 421969;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  // Base highland albedo
  aCtx.fillStyle = "#b5bac2";
  aCtx.fillRect(0, 0, width, height);

  bCtx.fillStyle = "#888888";
  bCtx.fillRect(0, 0, width, height);

  // Broad terrain brightness mottling
  for (let i = 0; i < 650; i++) {
    const x = rand() * width;
    const y = rand() * height;
    const r = rand() * 55 + 12;
    const shade = Math.floor(155 + (rand() - 0.5) * 45);
    const grad = aCtx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, `rgba(${shade},${shade + 2},${shade + 6},0.25)`);
    grad.addColorStop(1, "rgba(0,0,0,0)");
    aCtx.fillStyle = grad;
    aCtx.beginPath();
    aCtx.arc(x, y, r, 0, Math.PI * 2);
    aCtx.fill();

    const bShade = Math.floor(128 + (rand() - 0.5) * 60);
    const bGrad = bCtx.createRadialGradient(x, y, 0, x, y, r);
    bGrad.addColorStop(0, `rgba(${bShade},${bShade},${bShade},0.22)`);
    bGrad.addColorStop(1, "rgba(0,0,0,0)");
    bCtx.fillStyle = bGrad;
    bCtx.beginPath();
    bCtx.arc(x, y, r, 0, Math.PI * 2);
    bCtx.fill();
  }

  // Realistic dark basaltic Maria on the near side (centered around u = 0.45..0.62)
  const mariaRegions = [
    { x: 0.42 * width, y: 0.37 * height, rx: 85, ry: 70, rot: -0.2 }, // Oceanus Procellarum
    { x: 0.47 * width, y: 0.28 * height, rx: 52, ry: 44, rot: 0.1 },  // Mare Imbrium
    { x: 0.55 * width, y: 0.33 * height, rx: 38, ry: 34, rot: 0.2 },  // Mare Serenitatis
    { x: 0.59 * width, y: 0.43 * height, rx: 42, ry: 32, rot: -0.3 }, // Mare Tranquillitatis
    { x: 0.65 * width, y: 0.38 * height, rx: 22, ry: 22, rot: 0 },    // Mare Crisium
    { x: 0.62 * width, y: 0.52 * height, rx: 34, ry: 28, rot: 0.3 },  // Mare Fecunditatis
    { x: 0.45 * width, y: 0.56 * height, rx: 40, ry: 28, rot: 0.15 }, // Mare Nubium
    { x: 0.22 * width, y: 0.68 * height, rx: 70, ry: 45, rot: 0 },    // South Pole-Aitken tint
  ];

  for (const m of mariaRegions) {
    aCtx.save();
    aCtx.translate(m.x, m.y);
    aCtx.rotate(m.rot);
    const grad = aCtx.createRadialGradient(0, 0, m.rx * 0.15, 0, 0, m.rx);
    grad.addColorStop(0, "rgba(62, 68, 80, 0.85)");
    grad.addColorStop(0.65, "rgba(75, 82, 95, 0.68)");
    grad.addColorStop(1, "rgba(110, 116, 128, 0)");
    aCtx.fillStyle = grad;
    aCtx.scale(1, m.ry / m.rx);
    aCtx.beginPath();
    aCtx.arc(0, 0, m.rx, 0, Math.PI * 2);
    aCtx.fill();
    aCtx.restore();

    // Smooth lower elevation in maria
    bCtx.save();
    bCtx.translate(m.x, m.y);
    bCtx.rotate(m.rot);
    const bGrad = bCtx.createRadialGradient(0, 0, 0, 0, 0, m.rx);
    bGrad.addColorStop(0, "rgba(96, 96, 96, 0.55)");
    bGrad.addColorStop(1, "rgba(128, 128, 128, 0)");
    bCtx.fillStyle = bGrad;
    bCtx.scale(1, m.ry / m.rx);
    bCtx.beginPath();
    bCtx.arc(0, 0, m.rx, 0, Math.PI * 2);
    bCtx.fill();
    bCtx.restore();
  }

  // Thousands of multi-scale impact craters
  for (let i = 0; i < 1600; i++) {
    const x = rand() * width;
    const y = rand() * height;
    const radius = Math.pow(rand(), 3.2) * 26 + 1.4;
    const isBright = rand() > 0.65;

    // Albedo rim & floor
    aCtx.beginPath();
    aCtx.arc(x, y, radius, 0, Math.PI * 2);
    aCtx.fillStyle = isBright ? "rgba(218, 223, 232, 0.24)" : "rgba(92, 97, 108, 0.25)";
    aCtx.fill();

    aCtx.beginPath();
    aCtx.arc(x, y, radius * 0.92, 0, Math.PI * 2);
    aCtx.strokeStyle = "rgba(225, 230, 238, 0.22)";
    aCtx.lineWidth = Math.max(0.7, radius * 0.12);
    aCtx.stroke();

    // Bump crater depression + raised rim
    bCtx.beginPath();
    bCtx.arc(x, y, radius, 0, Math.PI * 2);
    bCtx.fillStyle = "rgba(65, 65, 65, 0.45)";
    bCtx.fill();

    bCtx.beginPath();
    bCtx.arc(x, y, radius * 1.05, 0, Math.PI * 2);
    bCtx.strokeStyle = "rgba(215, 215, 215, 0.42)";
    bCtx.lineWidth = Math.max(0.8, radius * 0.18);
    bCtx.stroke();
  }

  // Tycho-style bright ray system
  const rayCraters = [
    { x: 0.47 * width, y: 0.74 * height, len: 120 }, // Tycho
    { x: 0.44 * width, y: 0.44 * height, len: 75 },  // Copernicus
  ];
  for (const rc of rayCraters) {
    for (let r = 0; r < 22; r++) {
      const angle = (r / 22) * Math.PI * 2 + rand() * 0.2;
      const dist = rc.len * (0.45 + rand() * 0.75);
      const grad = aCtx.createLinearGradient(
        rc.x,
        rc.y,
        rc.x + Math.cos(angle) * dist,
        rc.y + Math.sin(angle) * dist
      );
      grad.addColorStop(0, "rgba(241, 245, 249, 0.65)");
      grad.addColorStop(1, "rgba(241, 245, 249, 0)");
      aCtx.strokeStyle = grad;
      aCtx.lineWidth = rand() * 2 + 0.8;
      aCtx.beginPath();
      aCtx.moveTo(rc.x, rc.y);
      aCtx.lineTo(rc.x + Math.cos(angle) * dist, rc.y + Math.sin(angle) * dist);
      aCtx.stroke();
    }
    aCtx.beginPath();
    aCtx.arc(rc.x, rc.y, 6, 0, Math.PI * 2);
    aCtx.fillStyle = "#e2e8f0";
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
  const [sunAngle, setSunAngle] = useState(32);
  const [selectedLandmark, setSelectedLandmark] = useState<LunarLandmark>(
    LUNAR_LANDMARKS[0]
  );
  const [webglFallback, setWebglFallback] = useState(false);

  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;

  const lightRef = useRef<THREE.DirectionalLight | null>(null);
  const moonMeshRef = useRef<THREE.Mesh | null>(null);

  useEffect(() => {
    if (!lightRef.current) return;
    const rad = (sunAngle * Math.PI) / 180;
    lightRef.current.position.set(
      Math.cos(rad) * 6,
      1.2,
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

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 460;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.z = 3.55;

    const { albedoTex, bumpTex } = createLunarTextures();

    const geometry = new THREE.SphereGeometry(1.12, 64, 64);
    const material = new THREE.MeshStandardMaterial({
      map: albedoTex,
      bumpMap: bumpTex,
      bumpScale: 0.032,
      roughness: 0.94,
      metalness: 0.04,
    });

    const moon = new THREE.Mesh(geometry, material);
    moon.rotation.y = -0.35;
    moon.rotation.x = 0.08;
    moonMeshRef.current = moon;
    scene.add(moon);

    // Crisp solar directional key light + ultra-subtle Earthshine fill
    const sunLight = new THREE.DirectionalLight(0xf8fafc, 2.55);
    const initialRad = (sunAngle * Math.PI) / 180;
    sunLight.position.set(Math.cos(initialRad) * 6, 1.2, Math.sin(initialRad) * 6);
    lightRef.current = sunLight;
    scene.add(sunLight);

    const earthshine = new THREE.AmbientLight(0x3b82f6, 0.18);
    scene.add(earthshine);

    // Drag rotation state
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      moon.rotation.y += dx * 0.007;
      moon.rotation.x = Math.max(
        -0.9,
        Math.min(0.9, moon.rotation.x + dy * 0.005)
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
    const animate = () => {
      if (autoRotateRef.current && !isDragging && !prefersReducedMotion) {
        moon.rotation.y += 0.0018;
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
      albedoTex.dispose();
      bumpTex.dispose();
      renderer.dispose();
    };
  }, []);

  const focusLandmark = (landmark: LunarLandmark) => {
    setSelectedLandmark(landmark);
    if (moonMeshRef.current) {
      // Rotate sphere so landmark longitude/latitude faces viewer cleanly
      moonMeshRef.current.rotation.y = (-landmark.lon * Math.PI) / 180 - 0.3;
      moonMeshRef.current.rotation.x = (landmark.lat * Math.PI) / 180 * 0.5;
    }
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-full max-w-[440px] aspect-square flex items-center justify-center">
        {/* Subtle lunar halo */}
        <div
          className="absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(148,163,184,0.16)_0%,rgba(56,189,248,0.06)_48%,transparent_72%)] pointer-events-none"
          aria-hidden="true"
        />

        {webglFallback ? (
          <div className="w-72 h-72 rounded-full bg-[radial-gradient(circle_at_35%_35%,#e2e8f0,#64748b_55%,#0f172a_92%)] shadow-[0_0_60px_rgba(148,163,184,0.2)] border border-slate-700/50" />
        ) : (
          <div
            ref={containerRef}
            className="w-full h-full touch-none select-none"
            aria-label="Interactive 3D rotating Moon globe. Drag to rotate."
          />
        )}
      </div>

      {/* Interactive 3D Controls & Landmark Selector */}
      <div className="w-full max-w-md mt-2 border border-slate-800/90 bg-slate-950/75 backdrop-blur-sm rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoRotate((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              {autoRotate ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-sky-400" />
                  Pause Spin
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-sky-400" />
                  Auto Spin
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setSunAngle(32);
                if (moonMeshRef.current) {
                  moonMeshRef.current.rotation.set(0.08, -0.35, 0);
                }
              }}
              aria-label="Reset 3D Moon view"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/70 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          <label className="flex items-center gap-2 text-xs text-slate-400">
            <span className="whitespace-nowrap">Sun Angle</span>
            <input
              type="range"
              min={-80}
              max={140}
              value={sunAngle}
              onChange={(e) => setSunAngle(Number(e.target.value))}
              className="w-24 accent-sky-400 cursor-pointer"
              aria-label="Adjust solar illumination angle on 3D Moon"
            />
          </label>
        </div>

        {/* Landmark Quick Focus */}
        <div className="pt-2 border-t border-slate-800/80">
          <div className="flex flex-wrap gap-1.5 mb-2.5">
            {LUNAR_LANDMARKS.map((lm) => {
              const active = selectedLandmark.id === lm.id;
              return (
                <button
                  key={lm.id}
                  type="button"
                  onClick={() => focusLandmark(lm)}
                  className={`px-2.5 py-1 text-xs rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? "bg-sky-500/20 text-sky-300 border border-sky-400/40"
                      : "text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-slate-700"
                  }`}
                >
                  {lm.name.split(" (")[0]}
                </button>
              );
            })}
          </div>
          <div className="text-xs text-slate-400 flex items-center gap-2 font-mono-tabular">
            <span className="text-slate-200 font-medium font-sans">{selectedLandmark.name}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedLandmark.coordinates}</span>
          </div>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
            {selectedLandmark.summary}
          </p>
        </div>
      </div>
    </div>
  );
};
