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
          className="fixed inset-0 z-40 flex justify-end bg-[#02030a]/65 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.aside
            onClick={(e) => e.stopPropagation()}
            className="relative h-full w-full max-w-2xl overflow-y-auto border-l border-white/10 bg-[#080a12]/95 p-5 pt-20 shadow-[-30px_0_100px_rgba(0,0,0,.55)] backdrop-blur-2xl sm:p-7 sm:pt-20 md:p-10 md:pt-24"
            initial={{ x: "100%", scale: 0.96 }}
            animate={{ x: 0, scale: 1 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 220 }}
          >
            <button
              onClick={onClose}
              aria-label="Close case study"
              className="absolute right-5 top-5 z-10 rounded-full border border-white/15 bg-black/30 p-2 text-white/70 transition hover:border-white/35 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
            >
              <X size={18} />
            </button>
            <div
              aria-hidden="true"
              className="group relative isolate h-48 overflow-hidden rounded-2xl border border-white/10 shadow-[inset_0_0_60px_rgba(0,0,0,.45)] sm:h-56"
              style={{
                background: `radial-gradient(ellipse at 68% 48%, hsl(${project.hue} 90% 64% / .24), transparent 38%), radial-gradient(ellipse at 20% 5%, hsl(${project.hue} 80% 48% / .17), transparent 55%), linear-gradient(135deg,#090b16,#111426 55%,#080a12)`,
              }}
            >
              <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.07)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:linear-gradient(90deg,transparent,black)]" />
              <div className="absolute -right-4 top-1/2 aspect-square w-52 -translate-y-1/2 rounded-full border border-white/10 sm:right-6 sm:w-60">
                <div className="absolute inset-[14%] rounded-full border border-white/10" />
                <div className="absolute inset-[29%] rounded-full border border-white/10" />
                <div
                  className="absolute inset-[43%] rounded-full border"
                  style={{
                    borderColor: `hsl(${project.hue} 90% 70% / .6)`,
                    boxShadow: `0 0 35px hsl(${project.hue} 90% 60% / .3), inset 0 0 24px hsl(${project.hue} 90% 60% / .2)`,
                  }}
                />
                <span
                  className="absolute left-[13%] top-[25%] h-2 w-2 rounded-full"
                  style={{
                    backgroundColor: `hsl(${project.hue} 95% 75%)`,
                    boxShadow: `0 0 14px hsl(${project.hue} 95% 65% / .9)`,
                  }}
                />
              </div>
              <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5">
                <div className="mono flex items-center gap-2 text-[9px] tracking-[0.18em] text-white/45">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      backgroundColor: `hsl(${project.hue} 95% 70%)`,
                      boxShadow: `0 0 10px hsl(${project.hue} 95% 65% / .8)`,
                    }}
                  />
                  PROJECT SIGNAL
                </div>
                <div className="mt-1 text-lg font-medium tracking-tight text-white/90">
                  {project.title}
                </div>
              </div>
            </div>
            <div className="mono mt-6 flex items-center gap-2 text-[9px] tracking-[0.2em] text-cyan-100/45">
              <span className="h-px w-6 bg-cyan-200/40" />
              SELECTED PROJECT <span className="text-white/20">/</span>{" "}
              CASE FILE
            </div>
            <h2 className="mt-6 text-4xl font-bold tracking-tight">
              {project.title}
            </h2>
            <p className="mono mt-1 text-sm text-amber-200/90">
              {project.role}
            </p>
            <p className="mono mt-1 text-xs text-cyan-200/70">
              {project.stack.join(" · ")}
            </p>
            <p className="mt-5 max-w-xl text-lg leading-7 text-white/75">
              {project.summary}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-white/[0.08] bg-gradient-to-br from-white/[0.055] to-transparent p-4 transition-colors hover:border-white/15"
                >
                  <div
                    className="text-3xl font-semibold tracking-tight"
                    style={{ color: `hsl(${project.hue} 90% 78%)` }}
                  >
                    {m.value}
                  </div>
                  <div className="mono mt-1 text-[10px] tracking-[0.12em] text-white/45">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-9 space-y-6">
              <section className="border-l border-white/10 pl-4">
                <h3 className="mono text-[10px] tracking-[0.16em] text-cyan-200/80">
                  THE CHALLENGE
                </h3>
                <p className="mt-2 leading-6 text-white/70">{project.problem}</p>
              </section>
              <section
                className="border-l pl-4"
                style={{ borderColor: `hsl(${project.hue} 90% 65% / .55)` }}
              >
                <h3
                  className="mono text-[10px] tracking-[0.16em]"
                  style={{ color: `hsl(${project.hue} 90% 78%)` }}
                >
                  THE APPROACH
                </h3>
                <p className="mt-2 leading-6 text-white/70">
                  {project.solution}
                </p>
              </section>
            </div>
            <div className="mt-8 flex gap-3">
              {project.links.live && (
                <a
                  href={project.links.live}
                  className="flex min-h-10 items-center gap-2 rounded-full bg-amber-300 px-4 py-2 text-sm font-semibold text-black transition hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200"
                >
                  <ExternalLink size={14} /> Live site
                </a>
              )}
              {project.links.repo && (
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-10 items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm text-white/80 transition hover:border-white/40 hover:bg-white/[0.06] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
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
