"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { motion, useReducedMotion } from "framer-motion";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const nodes = [
  { name: "OpenAI", position: [-2.2, 1.2, 0.1], color: "#70a5ff" },
  { name: "Supabase", position: [-1.6, -1.45, 0.25], color: "#4ee6a8" },
  { name: "Vercel", position: [0.15, 2.05, -0.2], color: "#ffffff" },
  { name: "Airtable", position: [2.2, 1.25, 0.15], color: "#ffbd66" },
  { name: "Zoho", position: [2.4, -1.05, -0.1], color: "#ff806f" },
  { name: "GitHub", position: [0.55, -2.15, 0.05], color: "#b69cff" },
  { name: "PostgreSQL", position: [-0.15, 0.05, -1.25], color: "#76b7ff" },
] as const;

function HubScene({ reduceMotion }: { reduceMotion: boolean | null }) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);

  const connections = useMemo(
    () =>
      nodes.map((node) => {
        const geometry = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(...node.position),
        ]);
        const material = new THREE.LineBasicMaterial({
          color: node.color,
          transparent: true,
          opacity: 0.34,
        });
        return new THREE.Line(geometry, material);
      }),
    [],
  );

  useFrame((state, delta) => {
    if (!group.current || !core.current || reduceMotion) return;
    group.current.rotation.y += delta * 0.08;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      state.pointer.y * 0.13,
      0.035,
    );
    group.current.rotation.z = THREE.MathUtils.lerp(
      group.current.rotation.z,
      -state.pointer.x * 0.09,
      0.035,
    );
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 2.4) * 0.07;
    core.current.scale.setScalar(pulse);
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight color="#4f7cff" intensity={28} distance={8} position={[0, 0, 2]} />
      <pointLight color="#f3a83d" intensity={18} distance={7} position={[2.8, 2, 3]} />
      <group ref={group}>
        <mesh ref={core}>
          <icosahedronGeometry args={[0.72, 3]} />
          <meshStandardMaterial
            color="#dce8ff"
            emissive="#326dff"
            emissiveIntensity={3.5}
            metalness={0.72}
            roughness={0.15}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.15, 0.1, 0]}>
          <torusGeometry args={[1.28, 0.012, 12, 120]} />
          <meshBasicMaterial color="#6c8dff" transparent opacity={0.5} />
        </mesh>
        <mesh rotation={[Math.PI / 2.4, 0.65, 0.15]}>
          <torusGeometry args={[2.25, 0.008, 12, 160]} />
          <meshBasicMaterial color="#e9a23a" transparent opacity={0.35} />
        </mesh>
        {connections.map((connection, index) => (
          <primitive key={nodes[index].name} object={connection} />
        ))}
        {nodes.map((node, index) => (
          <mesh key={node.name} position={node.position}>
            <sphereGeometry args={[index === 6 ? 0.28 : 0.21, 28, 28]} />
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={1.3}
              metalness={0.4}
              roughness={0.3}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}

export function OperationsHub() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="operations-hub"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="hub-chrome">
        <div>
          <span className="hub-live-dot" />
          DIGITAL OPERATIONS HUB
        </div>
        <span>7 SYSTEMS CONNECTED</span>
      </div>
      <div className="hub-canvas" aria-label="Interactive network of connected technologies">
        <Canvas
          camera={{ position: [0, 0, 6.6], fov: 46 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <HubScene reduceMotion={reduceMotion} />
        </Canvas>
      </div>
      <div className="hub-labels" aria-hidden="true">
        {nodes.map((node, index) => (
          <motion.span
            key={node.name}
            className={`hub-label hub-label-${index + 1}`}
            animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 3.5 + index * 0.25, repeat: Infinity, ease: "easeInOut" }}
          >
            <i style={{ background: node.color, boxShadow: `0 0 12px ${node.color}` }} />
            {node.name}
          </motion.span>
        ))}
      </div>
      <div className="hub-panel hub-panel-left">
        <span>AUTOMATIONS</span>
        <strong>12 active</strong>
        <small>+4 this quarter</small>
      </div>
      <div className="hub-panel hub-panel-right">
        <span>SYSTEM HEALTH</span>
        <strong>99.9%</strong>
        <small>All services normal</small>
      </div>
      <div className="hub-scanline" />
    </motion.div>
  );
}
