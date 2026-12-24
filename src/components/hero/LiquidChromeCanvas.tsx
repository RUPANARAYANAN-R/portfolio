"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

interface SculptureMeshProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

function LiquidChromeSculpture({ pointerRef }: SculptureMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const targetX = pointerRef.current.y * 0.28;
    const targetY = pointerRef.current.x * 0.36;

    if (groupRef.current) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX + Math.sin(state.clock.elapsedTime * 0.35) * 0.06,
        dt * 3.2
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY + Math.cos(state.clock.elapsedTime * 0.28) * 0.08,
        dt * 3.2
      );
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = THREE.MathUtils.lerp(
        ringRef.current.rotation.z,
        pointerRef.current.x * 0.45,
        dt * 2.4
      );
    }
  });

  return (
    <group ref={groupRef}>
      <mesh castShadow receiveShadow>
        <icosahedronGeometry args={[1.34, 48]} />
        <MeshDistortMaterial
          color="#dce0e4"
          metalness={1}
          roughness={0.075}
          distort={0.34}
          speed={1.25}
          envMapIntensity={1.7}
        />
      </mesh>

      <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0.24, 0]}>
        <torusGeometry args={[2.02, 0.014, 16, 128]} />
        <meshStandardMaterial
          color="#c8cdd1"
          metalness={0.96}
          roughness={0.18}
          envMapIntensity={1.4}
        />
      </mesh>
    </group>
  );
}

interface LiquidChromeCanvasProps {
  onContextLost: () => void;
}

export default function LiquidChromeCanvas({
  onContextLost,
}: LiquidChromeCanvasProps) {
  const pointerRef = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current = { x: nx, y: ny };
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
  };

  return (
    <div
      className="relative h-full w-full cursor-grab active:cursor-grabbing"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Interactive liquid-chrome 3D sculpture"
      role="img"
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 4.7], fov: 36 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          const dom = gl.domElement;
          dom.addEventListener("webglcontextlost", (event) => {
            event.preventDefault();
            onContextLost();
          });
        }}
      >
        <ambientLight intensity={0.22} />
        <directionalLight position={[4, 5, 4]} intensity={2.2} color="#f2f3f4" />
        <directionalLight position={[-5, -3, 2]} intensity={1.1} color="#92999f" />

        {/* Local procedural Lightformer studio rig — zero external HDR fetch */}
        <Environment resolution={256} frames={1}>
          <color attach="background" args={["#050607"]} />
          <Lightformer
            form="rect"
            intensity={3.4}
            color="#f2f3f4"
            scale={[10, 2.5, 1]}
            position={[0, 4.5, 3]}
            rotation={[Math.PI / 3, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2.1}
            color="#c8cdd1"
            scale={[6, 8, 1]}
            position={[-5, 0.5, 2]}
            rotation={[0, Math.PI / 2.2, 0]}
          />
          <Lightformer
            form="ring"
            intensity={1.9}
            color="#92999f"
            scale={5}
            position={[4.5, -2, -2]}
            rotation={[0, -Math.PI / 2.5, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.1}
            color="#343a40"
            scale={[12, 4, 1]}
            position={[0, -4.5, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          />
        </Environment>

        <LiquidChromeSculpture pointerRef={pointerRef} />
      </Canvas>

      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap border border-gunmetal/70 bg-black-glass/85 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-silver uppercase">
        CHROME_CORE // INTERACTIVE_3D
      </div>
    </div>
  );
}
