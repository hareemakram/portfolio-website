"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { store } from "@/lib/store";
import { projects } from "@/lib/projects";
import {
  orbFragment, orbVertex, pointsFragment, pointsVertex,
} from "./shaders";

const DEFAULT: [string, string] = ["#1f1d1a", "#e8e2d6"];
const HERO_WEIGHTS = new THREE.Vector4(0.8, 0.35, 0, 0);
const PROJECT_WEIGHTS = projects.map((p) => new THREE.Vector4(...p.shape));

// shared, damped colour the satellites follow
const accent = new THREE.Color(DEFAULT[1]);
const tmpA = new THREE.Color();
const tmpB = new THREE.Color();

function Orb() {
  const mesh = useRef<THREE.Mesh>(null!);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uVelocity: { value: 0 },
      uMouse: { value: new THREE.Vector2() },
      uShape: { value: HERO_WEIGHTS.clone() },
      uColorA: { value: new THREE.Color(DEFAULT[0]) },
      uColorB: { value: new THREE.Color(DEFAULT[1]) },
    }),
    []
  );
  const mouse = useMemo(() => new THREE.Vector2(), []);

  useFrame((state, dt) => {
    const k = 1 - Math.pow(0.001, dt);
    const u = uniforms;
    u.uTime.value = state.clock.elapsedTime;
    u.uVelocity.value += (Math.min(Math.abs(store.velocity) * 0.02, 0.6) - u.uVelocity.value) * k;
    u.uMouse.value.lerp(mouse.set(store.pointer.x, store.pointer.y), k);

    const p = store.active >= 0 ? projects[store.active] : null;
    const pal = p ? p.palette : DEFAULT;
    u.uColorA.value.lerp(tmpA.set(pal[0]), k * 0.6);
    u.uColorB.value.lerp(tmpB.set(pal[1]), k * 0.6);
    accent.lerp(tmpA.set(p ? pal[0] : DEFAULT[1]), k * 0.6);
    u.uShape.value.lerp(p ? PROJECT_WEIGHTS[store.active] : HERO_WEIGHTS, k * 0.5);

    mesh.current.rotation.y += dt * 0.06;
    mesh.current.rotation.x = THREE.MathUtils.lerp(mesh.current.rotation.x, store.pointer.y * 0.3, k);
  });

  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1, 128]} />
      <shaderMaterial vertexShader={orbVertex} fragmentShader={orbFragment} uniforms={uniforms} />
    </mesh>
  );
}

// The orb moves between layout positions per section
function Core() {
  const group = useRef<THREE.Group>(null!);
  const { viewport } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);
  useFrame((state, dt) => {
    const k = 1 - Math.pow(0.001, dt) * 1;
    const wide = viewport.aspect > 1;
    let scale = wide ? 0.95 : 0.6;
    switch (store.section) {
      case "hero": {
        const slot = store.heroSlot;
        if (wide || slot.bottom <= slot.top) {
          target.set(wide ? viewport.width * 0.2 : 0, wide ? 0 : 0.55, 0);
          break;
        }
        // fit the orb into the gap between navbar and tag line, and scroll it with the hero
        const h = window.innerHeight;
        const perPx = viewport.height / h;
        const gap = Math.max(slot.bottom - slot.top - 32, 40);
        const center = (slot.top + slot.bottom) / 2 - store.scrollY;
        scale = Math.min(0.6, (gap * perPx) / 2 / 1.35);
        target.set(0, (h / 2 - center) * perPx, 0);
        break;
      }
      case "about":
        target.set(wide ? -viewport.width * 0.28 : 0, 0, -2);
        break;
      case "work":
        target.set(wide ? viewport.width * 0.24 : 0, wide ? 0 : 0.85, -0.3);
        scale = wide ? 0.8 : 0.5;
        break;
      case "journey":
        target.set(wide ? viewport.width * 0.42 : 0, wide ? -0.4 : 1.3, -3.5);
        scale = wide ? 0.9 : 0.6;
        break;
      default:
        target.set(0, 0, -0.8);
        scale = wide ? 1.0 : 0.5;
    }
    group.current.position.lerp(target, k * 0.5);
    const s = THREE.MathUtils.lerp(group.current.scale.x, scale, k * 0.5);
    group.current.scale.setScalar(s);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -store.pointer.x * 0.15, k);
  });
  return (
    <group ref={group}>
      <Orb />
    </group>
  );
}

function Dust({ count = 450 }) {
  const { gl } = useThree();
  const [positions, scales, seeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sc = new Float32Array(count);
    const sd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;
      sc[i] = Math.random() * 1.2 + 0.3;
      sd[i] = Math.random();
    }
    return [pos, sc, sd];
  }, [count]);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
      uColor: { value: new THREE.Color("#e8e2d6") },
    }),
    [gl]
  );
  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uScroll.value = store.scroll;
  });
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={pointsVertex}
        fragmentShader={pointsFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Pointer parallax plus a slow dolly and roll driven by scroll, for depth
function CameraRig() {
  useFrame((state, dt) => {
    const k = 1 - Math.pow(0.01, dt);
    const cam = state.camera;
    const dolly = 5;
    cam.position.x += (store.pointer.x * 0.25 - cam.position.x) * k;
    cam.position.y += (store.pointer.y * 0.18 - cam.position.y) * k;
    cam.position.z += (dolly - cam.position.z) * k;
    cam.lookAt(0, 0, 0);
  });
  return null;
}

export default function Scene() {
  return (
    <Canvas
      className="scene"
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
      onCreated={({ gl }) => gl.setClearColor("#0b0b0a")}
    >
      <fog attach="fog" args={["#0b0b0a", 6, 14]} />
      <Core />
      <Dust />
      <CameraRig />
      <EffectComposer multisampling={4}>
        <Bloom mipmapBlur intensity={0.35} luminanceThreshold={0.7} luminanceSmoothing={0.2} />
        <Vignette eskil={false} offset={0.25} darkness={0.6} />
      </EffectComposer>
    </Canvas>
  );
}
