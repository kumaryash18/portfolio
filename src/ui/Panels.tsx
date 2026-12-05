import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { profile, projects, skills, experience } from "../data/portfolioData";

export function InfoPanel({
  which,
  onClose,
}: {
  which: "about" | "skills" | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {which && (
        <motion.div
          key={which}
          className="fixed bottom-4 left-4 right-4 z-40 max-h-[60vh] overflow-y-auto rounded-xl border border-white/10 bg-[#050912]/80 p-5 backdrop-blur-xl sm:left-auto sm:w-96"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
        >
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 text-white/60 hover:text-white"
          >
            <X size={16} />
          </button>
          {which === "about" ? (
            <>
              <h2 className="mb-2 font-semibold text-cyan-200">About</h2>
              <p className="text-white/80">{profile.about}</p>
            </>
          ) : (
            <>
              <h2 className="mb-3 font-semibold text-cyan-200">Skills</h2>
              {Object.entries(skills).map(([k, v]) => (
                <div key={k} className="mb-3">
                  <div className="mono text-xs text-amber-200/90">{k}</div>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {v.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-white/15 px-2 py-0.5 text-xs"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function StandardIndex({
  open,
  onOpenProject,
}: {
  open: boolean;
  onOpenProject: (id: string) => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="absolute inset-0 z-30 overflow-y-auto bg-[#030308]/85 px-4 pb-16 pt-28 backdrop-blur-sm sm:px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="mx-auto max-w-5xl">
            <p className="max-w-2xl text-white/80">{profile.about}</p>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mono mt-4 inline-block rounded-full border border-amber-300/50 px-4 py-1.5 text-xs"
            >
              Connect on LinkedIn
            </a>
            <h2 className="mt-10 text-lg font-semibold text-cyan-200">
              Projects
            </h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) => (
                <button
                  key={p.id}
                  onClick={() => onOpenProject(p.id)}
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-4 text-left transition hover:border-amber-300/50"
                >
                  <div
                    className="mb-3 h-24 rounded-md"
                    style={{
                      background: `radial-gradient(circle at 30% 30%, hsl(${p.hue} 90% 60% / .8), transparent 65%), #0a0a1a`,
                    }}
                  />
                  <div className="font-semibold">{p.title}</div>
                  <div className="mono text-xs text-amber-200/80">{p.role}</div>
                  <p className="mt-1 text-sm text-white/70">{p.summary}</p>
                  <div className="mono mt-2 text-[11px] text-cyan-200/70">
                    {p.stack.join(" · ")}
                  </div>
                </button>
              ))}
            </div>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h2 className="text-lg font-semibold text-cyan-200">Skills</h2>
                {Object.entries(skills).map(([k, v]) => (
                  <p key={k} className="mt-2 text-sm">
                    <span className="mono text-amber-200/90">{k}:</span>{" "}
                    {v.join(", ")}
                  </p>
                ))}
              </div>
              <div>
                <h2 className="text-lg font-semibold text-cyan-200">
                  Experience
                </h2>
                {experience.map((e) => (
                  <p key={e.role} className="mt-2 text-sm">
                    {e.role}, {e.org}{" "}
                    <span className="mono text-white/50">({e.years})</span>
                  </p>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
