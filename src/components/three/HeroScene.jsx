import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

/* Palette-matched scene: electric-blue accent on charcoal, no neon noise. */
const ACCENT = new THREE.Color("#2E5BFF");
const ACCENT_LIGHT = new THREE.Color("#6E8DFF");
const BG = "#0A0B10";

/* ------------------------------ particles ------------------------------ */

function Particles({ count = 170 }) {
  const ref = useRef(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      // spherical shell, biased away from the copy on the left
      const r = 4.4 + Math.random() * 3.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta) + 1.6;
      arr[i * 3 + 1] = (r * Math.sin(phi) * Math.sin(theta)) * 0.62;
      arr[i * 3 + 2] = -1.2 - Math.random() * 3.2;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.014;
  });

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.022}
        color={ACCENT_LIGHT}
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* --------------------------- node constellation --------------------------- */

function Constellation({ nodes = 14 }) {
  const group = useRef(null);

  const { points, linePositions } = useMemo(() => {
    const pts = [];
    for (let i = 0; i < nodes; i += 1) {
      pts.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 7.6 + 2.2,
          (Math.random() - 0.5) * 4.6,
          (Math.random() - 0.5) * 3.4 - 0.6
        )
      );
    }
    const lines = [];
    for (let i = 0; i < pts.length; i += 1) {
      for (let j = i + 1; j < pts.length; j += 1) {
        if (pts[i].distanceTo(pts[j]) < 2.6) {
          lines.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }
    return { points: pts, linePositions: new Float32Array(lines) };
  }, [nodes]);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = Math.sin(t * 0.08) * 0.14;
    group.current.rotation.z = Math.sin(t * 0.06) * 0.05;
    group.current.position.y = Math.sin(t * 0.22) * 0.16;
  });

  return (
    <group ref={group}>
      {points.map((p, i) => (
        <mesh key={`node-${i}`} position={p}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshStandardMaterial
            color={i % 3 === 0 ? ACCENT : ACCENT_LIGHT}
            emissive={i % 3 === 0 ? ACCENT : ACCENT_LIGHT}
            emissiveIntensity={0.85}
            roughness={0.35}
          />
        </mesh>
      ))}
      <lineSegments frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={ACCENT_LIGHT} transparent opacity={0.16} depthWrite={false} />
      </lineSegments>
    </group>
  );
}

/* --------------------------- hero centerpiece --------------------------- */

function Structure({ pointer }) {
  const group = useRef(null);
  const inner = useRef(null);
  const ring = useRef(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (inner.current) {
      inner.current.rotation.x = t * 0.16;
      inner.current.rotation.y = t * 0.21;
    }
    if (ring.current) {
      ring.current.rotation.z = t * 0.1;
      ring.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.3) * 0.08;
    }
    if (group.current && pointer.current) {
      // gentle mouse-responsive depth without stealing focus
      group.current.rotation.y += (pointer.current.x * 0.16 - group.current.rotation.y) * 0.035;
      group.current.rotation.x += (-pointer.current.y * 0.12 - group.current.rotation.x) * 0.035;
      group.current.position.y = Math.sin(t * 0.4) * 0.12;
    }
  });

  return (
    <group ref={group} position={[2.9, 0.15, 0]}>
      {/* solid metallic core */}
      <mesh ref={inner}>
        <icosahedronGeometry args={[0.92, 0]} />
        <meshStandardMaterial color="#171A24" metalness={0.72} roughness={0.28} envMapIntensity={0.6} />
      </mesh>
      {/* wireframe shell */}
      <mesh>
        <icosahedronGeometry args={[1.28, 1]} />
        <meshBasicMaterial color={ACCENT} wireframe transparent opacity={0.22} />
      </mesh>
      {/* glass ring */}
      <mesh ref={ring}>
        <torusGeometry args={[1.78, 0.02, 16, 90]} />
        <meshStandardMaterial
          color={ACCENT_LIGHT}
          metalness={0.1}
          roughness={0.12}
          transparent
          opacity={0.32}
        />
      </mesh>
      {/* small glass shards orbiting the structure */}
      <Float speed={1.6} rotationIntensity={0.9} floatIntensity={1.4}>
        <mesh position={[-2.05, 0.85, 0.4]}>
          <octahedronGeometry args={[0.19, 0]} />
          <meshStandardMaterial color="#1B1E29" metalness={0.65} roughness={0.2} transparent opacity={0.9} />
        </mesh>
      </Float>
      <Float speed={1.2} rotationIntensity={0.7} floatIntensity={1.7}>
        <mesh position={[1.9, -1.0, 0.7]}>
          <octahedronGeometry args={[0.15, 0]} />
          <meshStandardMaterial color={ACCENT} metalness={0.4} roughness={0.25} transparent opacity={0.8} />
        </mesh>
      </Float>
      <Float speed={1.45} rotationIntensity={0.8} floatIntensity={1.5}>
        <mesh position={[2.3, 1.25, -0.6]}>
          <boxGeometry args={[0.22, 0.22, 0.22]} />
          <meshStandardMaterial color="#14161F" metalness={0.7} roughness={0.3} transparent opacity={0.9} />
        </mesh>
      </Float>
    </group>
  );
}

/* --------------------------------- scene --------------------------------- */

export default function HeroScene({ pointer, paused = false }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 8.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={paused ? "never" : "always"}
      style={{ background: "transparent" }}
    >
      <fog attach="fog" args={[BG, 9, 16]} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 5, 6]} intensity={1.15} />
      <pointLight position={[-3, -2, 2]} intensity={9} color={ACCENT_LIGHT} distance={14} decay={2} />
      <pointLight position={[6, 2, -2]} intensity={6} color="#ffffff" distance={12} decay={2} />
      <Structure pointer={pointer} />
      <Constellation />
      <Particles />
    </Canvas>
  );
}
