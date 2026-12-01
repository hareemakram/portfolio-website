"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { store } from "@/lib/store";
import { projects } from "@/lib/projects";
import { orbFragment, orbVertex, pointsFragment, pointsVertex } from "./shaders";

const DEFAULT: [string, string] = ["#1f1d1a", "#e8e2d6"];
const SHAPE_WEIGHTS = [
  new THREE.Vector4(1, 0, 0, 0),
  new THREE.Vector4(0.2, 1, 0, 0),
  new THREE.Vector4(0.1, 0, 1, 0),
  new THREE.Vector4(0.2, 0, 0, 1),
];
const HERO_WEIGHTS = new THREE.Vector4(0.8, 0.35, 0, 0);

function Orb() {
  const mesh = useRef<THREE.Mesh>(null!);
  const { viewport } = useThree();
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
  const targetA = useMemo(() => new THREE.Color(), []);
  const targetB = useMemo(() => new THREE.Color(), []);
  const targetPos = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, dt) => {
    const k = 1 - Math.pow(0.001, dt); // frame-rate independent damping
    const u = uniforms;
    u.uTime.value = state.clock.elapsedTime;
    u.uVelocity.value += (Math.min(Math.abs(store.velocity) * 0.02, 0.6) - u.uVelocity.value) * k;
    u.uMouse.value.lerp(new THREE.Vector2(store.pointer.x, store.pointer.y), k);

    const p = store.active >= 0 ? projects[store.active] : null;
    const pal = p ? p.palette : DEFAULT;
    targetA.set(pal[0]);
    targetB.set(pal[1]);
    u.uColorA.value.lerp(targetA, k * 0.6);
    u.uColorB.value.lerp(targetB, k * 0.6);
    u.uShape.value.lerp(p ? SHAPE_WEIGHTS[p.shape] : HERO_WEIGHTS, k * 0.5);

    const wide = viewport.aspect > 1;
    let scale = wide ? 1.3 : 0.95;
    if (store.section === "hero") targetPos.set(wide ? viewport.width * 0.18 : 0, wide ? 0 : 1.1, 0);
      if (!wide) scale = 0.8;
    else if (store.section === "about") targetPos.set(wide ? -viewport.width * 0.26 : 0, 0, -1.5);
    else if (store.section === "work") {
      targetPos.set(wide ? viewport.width * 0.22 : 0, wide ? 0 : 1.3, 0);
      scale = wide ? 1.1 : 0.75;
    } else {
      targetPos.set(0, 0, -0.5);
      scale = wide ? 1.5 : 1.0;
    }
    mesh.current.position.lerp(targetPos, k * 0.6);
    const s = THREE.MathUtils.lerp(mesh.current.scale.x, scale, k * 0.6);
    mesh.current.scale.setScalar(s);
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

function Dust({ count = 1400 }) {
  const { gl } = useThree();
  const [positions, scales, seeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sc = new Float32Array(count);
    const sd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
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

function CameraRig() {
  useFrame((state, dt) => {
    const k = 1 - Math.pow(0.01, dt);
    state.camera.position.x += (store.pointer.x * 0.35 - state.camera.position.x) * k;
    state.camera.position.y += (store.pointer.y * 0.25 - state.camera.position.y) * k;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Scene() {
  return (
    <Canvas
      className="scene"
      dpr={[1, 2]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <Orb />
      <Dust />
      <CameraRig />
    </Canvas>
  );
}
