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
                    className="group min-w-0 rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.055] to-white/[0.015] p-3 text-left shadow-[0_12px_40px_rgba(0,0,0,.12)] transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:from-white/[0.09] hover:to-white/[0.025] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:p-4"
                  >
                    <div
                      aria-hidden="true"
                      className="relative mb-4 h-24 overflow-hidden rounded-xl border border-white/[0.08] transition-colors group-hover:border-white/20 sm:h-32"
                      style={{
                        background: `radial-gradient(circle at 70% 45%, hsl(${p.hue} 90% 60% / .3), transparent 32%), radial-gradient(circle at 20% 10%, hsl(${p.hue} 90% 55% / .17), transparent 60%), linear-gradient(135deg,#080a12,#101322)`,
                      }}
                    >
                      <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:24px_24px]" />
                      <div className="absolute -right-3 top-1/2 aspect-square w-28 -translate-y-1/2 rounded-full border border-white/10 transition-transform duration-500 group-hover:scale-110 sm:right-5 sm:w-32">
                        <div className="absolute inset-[20%] rounded-full border border-white/10" />
                        <div
                          className="absolute inset-[40%] rounded-full border"
                          style={{
                            borderColor: `hsl(${p.hue} 90% 70% / .65)`,
                            boxShadow: `0 0 20px hsl(${p.hue} 90% 60% / .3)`,
                          }}
                        />
                        <span
                          className="absolute left-[14%] top-[22%] h-1.5 w-1.5 rounded-full"
                          style={{
                            backgroundColor: `hsl(${p.hue} 95% 75%)`,
                            boxShadow: `0 0 10px hsl(${p.hue} 95% 65% / .9)`,
                          }}
                        />
                      </div>
                      <span className="mono absolute bottom-3 left-3 text-[9px] tracking-[0.16em] text-white/40">
                        {String(projects.indexOf(p) + 1).padStart(2, "0")}{" "}
                        <span className="text-white/20">/</span> PROJECT
                      </span>
                    </div>
                    <div className="font-semibold leading-snug tracking-tight text-white/90 transition-colors group-hover:text-white">
                      {p.title}
                    </div>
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
