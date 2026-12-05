import { Activity, ExternalLink, LayoutGrid, Orbit } from "lucide-react";
import { profile } from "../data/portfolioData";

interface Props {
  indexOpen: boolean;
  onIndex: () => void;
  onPanel: (p: "about" | "skills") => void;
}
const pill =
  "mono rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/80 backdrop-blur transition hover:border-amber-300/60 hover:text-white";

const seg = (on: boolean) =>
  `mono flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition ${on ? "bg-amber-300 font-semibold text-black" : "text-white/70 hover:text-white"}`;

export function Hud({ indexOpen, onIndex, onPanel }: Props) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-50 flex flex-col justify-between gap-3 p-4 sm:flex-row sm:p-6">
      <header>
        <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
          {profile.name}
        </h1>
        <p className="text-sm text-white/60">{profile.title}</p>
        <p className="mono mt-2 flex items-center gap-2 text-[10px] text-cyan-300/80">
          <Activity size={12} className="animate-pulse" /> ORBITAL TELEMETRY:
          ACTIVE
        </p>
      </header>
      <div className="pointer-events-auto flex flex-wrap items-start gap-2 sm:justify-end">
        <div
          role="group"
          aria-label="View mode"
          className="flex rounded-full border border-white/15 bg-white/5 p-0.5 backdrop-blur"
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
        <button onClick={() => onPanel("about")} className={pill}>
          About
        </button>
        <button onClick={() => onPanel("skills")} className={pill}>
          Skills
        </button>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={`${pill} flex items-center gap-1.5`}
        >
          <ExternalLink size={13} /> Contact
        </a>
      </div>
    </div>
  );
}
