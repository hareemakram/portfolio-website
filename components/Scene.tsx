"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { store } from "@/lib/store";
import { projects } from "@/lib/projects";
import {
  orbFragment, orbVertex, pointsFragment, pointsVertex, ringFragment, ringVertex,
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

    mesh.current.rotation.y += dt * 0.12 + store.velocity * 0.0004;
    mesh.current.rotation.x = THREE.MathUtils.lerp(mesh.current.rotation.x, store.pointer.y * 0.3, k);
  });

  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1, 128]} />
      <shaderMaterial vertexShader={orbVertex} fragmentShader={orbFragment} uniforms={uniforms} />
    </mesh>
  );
}

// A wireframe "network" cage: nodes on a sphere linked to their nearest neighbours
function Network({ count = 140, radius = 1.75 }) {
  const group = useRef<THREE.Group>(null!);
  const lineMat = useRef<THREE.LineBasicMaterial>(null!);
  const nodeMat = useRef<THREE.PointsMaterial>(null!);
  const [nodes, lines] = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      const jitter = 1 + (Math.sin(i * 12.9898) * 0.5) * 0.12;
      pts.push(new THREE.Vector3(Math.cos(t) * r, y, Math.sin(t) * r).multiplyScalar(radius * jitter));
    }
    const seg: number[] = [];
    for (let i = 0; i < count; i++) {
      const d = pts
        .map((p, j) => ({ j, d: p.distanceTo(pts[i]) }))
        .filter((x) => x.j > i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 2);
      for (const { j } of d) seg.push(...pts[i].toArray(), ...pts[j].toArray());
    }
    const nodeArr = new Float32Array(pts.flatMap((p) => p.toArray()));
    return [nodeArr, new Float32Array(seg)];
  }, [count, radius]);

  useFrame((state, dt) => {
    group.current.rotation.y -= dt * 0.05;
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.1) * 0.2;
    const pulse = 0.12 + Math.sin(state.clock.elapsedTime * 1.2) * 0.04 + Math.min(Math.abs(store.velocity) * 0.01, 0.2);
    lineMat.current.opacity = pulse;
    lineMat.current.color.copy(accent);
    nodeMat.current.color.copy(accent);
  });

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial ref={lineMat} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodes, 3]} />
        </bufferGeometry>
        <pointsMaterial ref={nodeMat} size={0.035} transparent opacity={0.8} depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
    </group>
  );
}

function DataRings({ perRing = 420, rings = 3 }) {
  const { gl } = useThree();
  const geo = useMemo(() => {
    const n = perRing * rings;
    const angle = new Float32Array(n), rad = new Float32Array(n), ring = new Float32Array(n), size = new Float32Array(n);
    for (let r = 0; r < rings; r++)
      for (let i = 0; i < perRing; i++) {
        const k = r * perRing + i;
        angle[k] = (i / perRing) * Math.PI * 2;
        rad[k] = 2.05 + r * 0.32 + (Math.random() - 0.5) * 0.06;
        ring[k] = r;
        size[k] = 0.6 + Math.random() * 0.8;
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    g.setAttribute("aAngle", new THREE.BufferAttribute(angle, 1));
    g.setAttribute("aRadius", new THREE.BufferAttribute(rad, 1));
    g.setAttribute("aRing", new THREE.BufferAttribute(ring, 1));
    g.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 4);
    return g;
  }, [perRing, rings]);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSpeed: { value: 1 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
      uColor: { value: new THREE.Color() },
    }),
    [gl]
  );
  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uSpeed.value = 1 + Math.min(Math.abs(store.velocity) * 0.05, 3);
    uniforms.uColor.value.copy(accent);
  });
  return (
    <points geometry={geo}>
      <shaderMaterial
        vertexShader={ringVertex}
        fragmentShader={ringFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Orb + cage + rings move together between layout positions per section
function Core() {
  const group = useRef<THREE.Group>(null!);
  const { viewport } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);
  useFrame((state, dt) => {
    const k = 1 - Math.pow(0.001, dt) * 1;
    const wide = viewport.aspect > 1;
    let scale = wide ? 1.15 : 0.7;
    switch (store.section) {
      case "hero":
        target.set(wide ? viewport.width * 0.2 : 0, wide ? 0 : 1.2, 0);
        break;
      case "about":
        target.set(wide ? -viewport.width * 0.28 : 0, 0, -2);
        break;
      case "work":
        target.set(wide ? viewport.width * 0.24 : 0, wide ? 0 : 1.6, -0.3);
        scale = wide ? 0.95 : 0.55;
        break;
      case "journey":
        target.set(wide ? viewport.width * 0.42 : 0, wide ? -0.4 : 2, -3.5);
        scale = wide ? 0.9 : 0.6;
        break;
      default:
        target.set(0, 0, -0.8);
        scale = wide ? 1.25 : 0.55;
    }
    group.current.position.lerp(target, k * 0.5);
    const s = THREE.MathUtils.lerp(group.current.scale.x, scale, k * 0.5);
    group.current.scale.setScalar(s);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -store.pointer.x * 0.15, k);
  });
  return (
    <group ref={group}>
      <Orb />
      <Network />
      <DataRings />
    </group>
  );
}

function Dust({ count = 1600 }) {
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
    const dolly = 5 + Math.sin(store.scroll * Math.PI * 3) * 0.6;
    cam.position.x += (store.pointer.x * 0.5 - cam.position.x) * k;
    cam.position.y += (store.pointer.y * 0.35 - cam.position.y) * k;
    cam.position.z += (dolly - cam.position.z) * k;
    cam.lookAt(0, 0, 0);
    cam.rotation.z = Math.sin(store.scroll * Math.PI * 2) * 0.04;
  });
  return null;
}

export default function Scene() {
  const ca = useMemo(() => new THREE.Vector2(0.0006, 0.0006), []);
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
        <Bloom mipmapBlur intensity={0.75} luminanceThreshold={0.55} luminanceSmoothing={0.2} />
        <ChromaticAberration blendFunction={BlendFunction.NORMAL} offset={ca} radialModulation={false} modulationOffset={0} />
        <Vignette eskil={false} offset={0.2} darkness={0.75} />
      </EffectComposer>
    </Canvas>
  );
}
