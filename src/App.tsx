import { useEffect, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Scene } from "./scene/Scene";
import { Hud } from "./ui/Hud";
import { CaseStudy } from "./ui/CaseStudy";
import { InfoPanel, StandardIndex } from "./ui/Panels";
import { projects } from "./data/portfolioData";

export default function App() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [index, setIndex] = useState(false);
  const [panel, setPanel] = useState<"about" | "skills" | null>(null);

  const isMobile = useMemo(() => matchMedia("(max-width: 768px)").matches, []);
  const low = useMemo(
    () =>
      isMobile ||
      (navigator.hardwareConcurrency || 8) <= 4 ||
      matchMedia("(prefers-reduced-motion: reduce)").matches,
    [isMobile],
  );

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
          dpr={low ? [1, 1] : [1, 2]}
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
        onPanel={setPanel}
      />
      <StandardIndex open={index} onOpenProject={select} />
      <InfoPanel which={panel} onClose={() => setPanel(null)} />
      {isMobile && !index && (
        <div className="absolute inset-x-0 bottom-0 z-20 flex gap-3 overflow-x-auto p-4">
          {projects.map((p) => (
            <button
              key={p.id}
              onClick={() => select(p.id)}
              className="mono min-w-44 shrink-0 rounded-lg border border-white/15 bg-[#050912]/80 p-3 text-left text-xs backdrop-blur"
            >
              <div className="font-semibold text-white">{p.title}</div>
              <div className="text-amber-200/80">{p.role}</div>
            </button>
          ))}
        </div>
      )}
      <CaseStudy
        project={
          drawerOpen ? (projects.find((p) => p.id === selected) ?? null) : null
        }
        onClose={close}
      />
    </div>
  );
}
