import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html, Line } from "@react-three/drei";
import * as THREE from "three";
import { BlackHoleBackdrop } from "./BlackHole";
import { projects, type Project } from "../data/portfolioData";

const TILT = 0.28;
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
        opacity={isH ? 0.8 : selected && !isS ? 0.09 : 0.2}
        lineWidth={isH ? 1.8 : 1}
      />
      <group ref={g}>
        <mesh rotation={[Math.PI / 2.8, 0.15, 0]}>
          <torusGeometry args={[0.2, isH ? 0.008 : 0.004, 8, 48]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={isH ? 0.85 : 0.28}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[isH ? 0.105 : 0.085, 24, 24]} />
          <meshBasicMaterial color={color} />
        </mesh>
        <mesh>
          <sphereGeometry args={[isH ? 0.28 : 0.2, 24, 24]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={isH ? 0.38 : 0.22}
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
            <div className="mono -translate-y-28 w-60 rounded-xl border border-white/10 bg-[#080b14]/90 p-3.5 text-xs shadow-[0_12px_40px_rgba(0,0,0,.45)] backdrop-blur-xl">
              <div className="mb-2 flex items-center gap-2 text-[9px] tracking-[0.15em] text-white/40">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    backgroundColor: `hsl(${p.hue} 95% 70%)`,
                    boxShadow: `0 0 10px hsl(${p.hue} 95% 65% / .8)`,
                  }}
                />
                PROJECT SIGNAL
              </div>
              <div className="text-sm font-semibold text-white">{p.title}</div>
              <div className="mt-0.5 text-amber-200/80">{p.role}</div>
              <div className="mt-2 max-w-52 text-[10px] leading-4 text-cyan-100/55">
                {p.summary}
              </div>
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
