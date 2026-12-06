import { Activity, LayoutGrid, Orbit } from "lucide-react";
import { profile } from "../data/portfolioData";

interface Props {
  indexOpen: boolean;
  onIndex: () => void;
}

const seg = (on: boolean) =>
  `mono flex min-h-9 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200 ${on ? "bg-amber-300 font-semibold text-black shadow-[0_0_18px_rgba(252,211,77,.18)]" : "text-white/60 hover:bg-white/[0.07] hover:text-white"}`;

export function Hud({ indexOpen, onIndex }: Props) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-50 flex flex-col justify-between gap-4 bg-gradient-to-b from-[#030308]/90 via-[#030308]/50 to-transparent p-4 pb-12 sm:flex-row sm:items-start sm:p-6 sm:pb-16">
      <header className="max-w-sm">
        <p className="mono mb-1 text-[9px] tracking-[0.24em] text-cyan-100/45">
          PERSONAL PORTFOLIO <span className="text-white/20">/</span> 2026
        </p>
        <h1 className="text-2xl font-semibold leading-none tracking-[-0.045em] sm:text-3xl">
          {profile.name}
        </h1>
        <p className="mt-1 text-sm text-white/55">{profile.title}</p>
        <p className="mono mt-3 flex items-center gap-2 text-[9px] tracking-[0.12em] text-cyan-200/65">
          <Activity size={11} className="animate-pulse text-cyan-200" />
          <span className="h-px w-5 bg-cyan-200/40" />
          ORBITAL SYSTEMS ONLINE
        </p>
      </header>
      <div className="pointer-events-auto flex flex-wrap items-start gap-2 sm:justify-end">
        <div
          role="group"
          aria-label="View mode"
          className="flex rounded-full border border-white/10 bg-[#090b13]/70 p-1 shadow-[0_8px_32px_rgba(0,0,0,.28)] backdrop-blur-xl"
        >
          <button
            onClick={() => indexOpen && onIndex()}
            aria-pressed={!indexOpen}
            className={seg(!indexOpen)}
          >
            <Orbit size={13} /> Orbit view
          </button>
          <button
            onClick={() => !indexOpen && onIndex()}
            aria-pressed={indexOpen}
            className={seg(indexOpen)}
          >
            <LayoutGrid size={13} /> Standard view
          </button>
        </div>
      </div>
    </div>
  );
}
