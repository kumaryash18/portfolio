import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html, Line } from "@react-three/drei";
import * as THREE from "three";
import { BlackHoleBackdrop } from "./BlackHole";
import { projects, type Project } from "../data/portfolioData";

export const TILT = 0.28;
const DEPTH = Math.sqrt(1 - TILT * TILT);
const orbitPoint = (a: number, R: number): [number, number, number] => [
  Math.cos(a) * R,
  -Math.sin(a) * R * TILT,
  Math.sin(a) * R * DEPTH,
];

function Rig({ zoomed }: { zoomed: boolean }) {
  useFrame((s, dt) => {
    const k = Math.min(1, dt * 2);
    s.camera.position.x += (s.pointer.x * 1.1 - s.camera.position.x) * k;
    s.camera.position.y += (s.pointer.y * 0.7 - s.camera.position.y) * k;
    s.camera.position.z +=
      ((zoomed ? 6.2 : 10) - s.camera.position.z) * Math.min(1, dt * 1.8);
    s.camera.lookAt(0, 0, 0);
  });
  return null;
}

interface NodeProps {
  project: Project;
  hovered: string | null;
  selected: string | null;
  setHovered: (id: string | null) => void;
  onSelect: (id: string) => void;
}
function OrbitNode({
  project: p,
  hovered,
  selected,
  setHovered,
  onSelect,
}: NodeProps) {
  const g = useRef<THREE.Group>(null!);
  const st = useRef({ a: p.orbit.phase, v: 1, pull: 0 });
  const isH = hovered === p.id,
    isS = selected === p.id;
  const ring = useRef(
    Array.from({ length: 129 }, (_, i) =>
      orbitPoint((i / 128) * Math.PI * 2, p.orbit.radius),
    ),
  ).current;
  const color = useRef(
    new THREE.Color().setHSL(p.hue / 360, 0.95, 0.6),
  ).current;
  useFrame((_, dt) => {
    const s = st.current;
    s.v += ((isS ? 0 : isH ? 0.04 : 1) - s.v) * Math.min(1, dt * 4);
    s.pull += ((isS ? 1 : 0) - s.pull) * Math.min(1, dt * (isS ? 1.6 : 2.5));
    s.a += dt * p.orbit.speed * s.v * (1 + s.pull * 6);
    const R = p.orbit.radius * (1 - 0.82 * s.pull);
    g.current.position.set(...orbitPoint(s.a, R));
    g.current.scale.setScalar(1 - 0.6 * s.pull);
  });
  const busy = selected !== null;
  return (
    <>
      <Line
        points={ring}
        color={color}
        transparent
        opacity={isH ? 0.95 : 0.22}
        lineWidth={isH ? 1.6 : 1}
      />
      <group ref={g}>
        <mesh>
          <sphereGeometry args={[0.09, 20, 20]} />
          <meshBasicMaterial color={color} />
        </mesh>
        <mesh>
          <sphereGeometry args={[isH ? 0.26 : 0.18, 20, 20]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.3}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
        <mesh
          onPointerOver={(e) => {
            if (busy) return;
            e.stopPropagation();
            setHovered(p.id);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            setHovered(null);
            document.body.style.cursor = "auto";
          }}
          onClick={(e) => {
            if (busy) return;
            e.stopPropagation();
            document.body.style.cursor = "auto";
            onSelect(p.id);
          }}
        >
          <sphereGeometry args={[0.35, 12, 12]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        {isH && !busy && (
          <Html center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
            <div className="mono -translate-y-24 w-56 rounded-md border border-cyan-300/30 bg-[#050912]/80 p-3 text-xs shadow-[0_0_24px_rgba(120,220,255,.25)] backdrop-blur">
              <div className="text-sm font-semibold text-white">{p.title}</div>
              <div className="text-amber-200/90">{p.role}</div>
              <div className="mt-1 text-cyan-200/70">{p.stack.join(" · ")}</div>
            </div>
          </Html>
        )}
      </group>
    </>
  );
}

export function Scene(props: Omit<NodeProps, "project"> & { low: boolean }) {
  const size = useThree((s) => s.size);
  const fit = Math.max(1, 0.9 / (size.width / size.height));
  return (
    <>
      <Rig zoomed={props.selected !== null} />
      <BlackHoleBackdrop low={props.low} fit={fit} />
      <group scale={1 / fit}>
        <mesh>
          <sphereGeometry args={[0.73, 48, 48]} />
          <meshBasicMaterial color="#000000" />
        </mesh>
        {projects.map((p) => (
          <OrbitNode
            key={p.id}
            project={p}
            hovered={props.hovered}
            selected={props.selected}
            setHovered={props.setHovered}
            onSelect={props.onSelect}
          />
        ))}
      </group>
    </>
  );
}
