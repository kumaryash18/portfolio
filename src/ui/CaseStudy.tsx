import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Link2, X } from "lucide-react";
import type { Project } from "../data/portfolioData";

export function CaseStudy({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    addEventListener("keydown", h);
    return () => removeEventListener("keydown", h);
  }, [onClose]);
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key={project.id}
          className="fixed inset-0 z-40 flex justify-end bg-[#030308]/50 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.aside
            onClick={(e) => e.stopPropagation()}
            className="h-full w-full max-w-2xl overflow-y-auto border-l border-white/10 bg-white/[0.04] p-6 pt-20 shadow-2xl backdrop-blur-2xl md:p-10 md:pt-24"
            initial={{ x: "100%", scale: 0.96 }}
            animate={{ x: 0, scale: 1 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 220 }}
          >
            <button
              onClick={onClose}
              aria-label="Close case study"
              className="absolute right-5 top-5 rounded-full border border-white/20 p-2 hover:bg-white/10"
            >
              <X size={18} />
            </button>
            {/* Replace this gradient with a real screenshot: <img src="..." /> */}
            <div
              className="h-48 rounded-xl border border-white/10"
              style={{
                background: `radial-gradient(circle at 30% 30%, hsl(${project.hue} 90% 60% / .85), transparent 60%), linear-gradient(135deg,#0a0a1a,#14142e)`,
              }}
            />
            <h2 className="mt-6 text-4xl font-bold tracking-tight">
              {project.title}
            </h2>
            <p className="mono mt-1 text-sm text-amber-200/90">
              {project.role}
            </p>
            <p className="mono mt-1 text-xs text-cyan-200/70">
              {project.stack.join(" · ")}
            </p>
            <p className="mt-5 text-lg text-white/80">{project.summary}</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg border border-white/10 bg-black/30 p-4"
                >
                  <div className="text-3xl font-bold text-amber-200">
                    {m.value}
                  </div>
                  <div className="mono text-xs text-white/60">{m.label}</div>
                </div>
              ))}
            </div>
            <h3 className="mt-8 text-sm font-semibold text-cyan-200">
              Problem
            </h3>
            <p className="mt-1 text-white/75">{project.problem}</p>
            <h3 className="mt-5 text-sm font-semibold text-cyan-200">
              Solution
            </h3>
            <p className="mt-1 text-white/75">{project.solution}</p>
            <div className="mt-8 flex gap-3">
              {project.links.live && (
                <a
                  href={project.links.live}
                  className="flex items-center gap-2 rounded-full bg-amber-300 px-4 py-2 text-sm font-semibold text-black"
                >
                  <ExternalLink size={14} /> Live site
                </a>
              )}
              {project.links.repo && (
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm"
                >
                  <Link2 size={14} /> Source code
                </a>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
