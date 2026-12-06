import { AnimatePresence, motion } from "framer-motion";
import { profile, projects, skills, experience } from "../data/portfolioData";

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
          className="absolute inset-0 z-30 overflow-y-auto bg-[#030308]/85 px-4 pb-20 pt-52 backdrop-blur-sm sm:px-6 sm:pt-40 lg:pt-36"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="mx-auto max-w-5xl">
            <section aria-labelledby="portfolio-intro">
              <p className="mono text-[10px] tracking-[0.2em] text-cyan-200/70">
                PORTFOLIO / SELECTED WORK
              </p>
              <h2
                id="portfolio-intro"
                className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
              >
                Built to solve.
              </h2>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mono mt-4 inline-flex min-h-10 items-center rounded-full border border-amber-300/50 px-4 py-2 text-xs transition hover:bg-amber-300 hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
              >
                Connect on LinkedIn
              </a>
            </section>
            <section aria-labelledby="projects-heading" className="mt-8 sm:mt-10">
              <div className="flex items-end justify-between gap-3">
                <h2
                  id="projects-heading"
                  className="text-lg font-semibold text-cyan-200"
                >
                  Projects
                </h2>
                <span className="mono text-[10px] text-white/45">
                  {projects.length.toString().padStart(2, "0")} CASE STUDIES
                </span>
              </div>
              <div className="mt-3 grid gap-3 sm:gap-4 md:grid-cols-2 xl:grid-cols-3">
                {projects.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => onOpenProject(p.id)}
                    className="group min-w-0 rounded-xl border border-white/10 bg-white/[0.04] p-3 text-left transition duration-200 hover:-translate-y-0.5 hover:border-amber-300/50 hover:bg-white/[0.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:p-4"
                  >
                    <div
                      className="mb-3 h-20 rounded-lg border border-white/5 transition-colors group-hover:border-white/10 sm:h-28"
                      style={{
                        background: `radial-gradient(circle at 30% 30%, hsl(${p.hue} 90% 60% / .8), transparent 65%), #0a0a1a`,
                      }}
                    />
                    <div className="font-semibold leading-snug">{p.title}</div>
                    <div className="mono mt-1 text-[11px] text-amber-200/80 sm:text-xs">
                      {p.role}
                    </div>
                    <p className="mt-2 text-sm leading-5 text-white/70">
                      {p.summary}
                    </p>
                    <div className="mono mt-3 break-words text-[10px] leading-5 text-cyan-200/70 sm:text-[11px]">
                      {p.stack.join(" · ")}
                    </div>
                  </button>
                ))}
              </div>
            </section>
            <section aria-labelledby="about-heading" className="mt-8 sm:mt-10">
              <h2
                id="about-heading"
                className="text-lg font-semibold text-cyan-200"
              >
                About
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-white/75 sm:text-base">
                {profile.about}
              </p>
            </section>
            <div className="mt-8 grid gap-6 sm:mt-10 sm:grid-cols-2 sm:gap-8">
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
