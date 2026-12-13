import { useEffect, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Scene } from "./scene/Scene";
import { Hud } from "./ui/Hud";
import { CaseStudy } from "./ui/CaseStudy";
import { StandardIndex } from "./ui/Panels";
import { projects } from "./data/portfolioData";

export default function App() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [index, setIndex] = useState(false);

  const isMobile = useMemo(() => matchMedia("(max-width: 768px)").matches, []);
  const isMedium = useMemo(
    () => matchMedia("(min-width: 769px) and (max-width: 1024px)").matches,
    [],
  );
  const low = useMemo(
    () =>
      isMobile ||
      (navigator.hardwareConcurrency || 8) <= 4 ||
      matchMedia("(prefers-reduced-motion: reduce)").matches,
    [isMobile],
  );
  const dpr: [number, number] = low
    ? [1, 1.5]
    : isMedium
      ? [1, 1.75]
      : [1, 2];

  // The node spirals toward the horizon first, then the case study opens.
  useEffect(() => {
    if (!selected) {
      setDrawerOpen(false);
      return;
    }
    const t = setTimeout(() => setDrawerOpen(true), index ? 0 : 1000);
    return () => clearTimeout(t);
  }, [selected, index]);

  const select = (id: string) => {
    setHovered(null);
    setSelected(id);
  };
  const close = () => setSelected(null);

  return (
    <div className="relative h-full w-full">
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${index ? "opacity-10" : "opacity-100"}`}
      >
        <Canvas
          dpr={dpr}
          camera={{ position: [0, 0, 10], fov: 40 }}
          frameloop={index && !selected ? "never" : "always"}
          gl={{ antialias: false, powerPreference: "high-performance" }}
        >
          <Scene
            low={low}
            hovered={hovered}
            selected={selected}
            setHovered={setHovered}
            onSelect={select}
          />
        </Canvas>
      </div>
      <Hud
        indexOpen={index}
        onIndex={() => setIndex((v) => !v)}
      />
      <StandardIndex open={index} onOpenProject={select} />
      <CaseStudy
        project={
          drawerOpen ? (projects.find((p) => p.id === selected) ?? null) : null
        }
        onClose={close}
      />
    </div>
  );
}
