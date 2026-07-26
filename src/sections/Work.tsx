import { motion } from 'framer-motion'
import { VIDEOS, PROJECTS } from '../data'

const Work = () => (
  <section
    id="work"
    className="relative w-full overflow-hidden flex flex-col px-8 sm:px-12 md:px-16 py-20 sm:py-28"
  >
    <video
      className="absolute inset-0 w-full h-full object-cover"
      src={VIDEOS.work}
      autoPlay
      muted
      loop
      playsInline
    />
    <div className="absolute inset-0 bg-black/70" />

    <div className="relative z-10 w-full max-w-6xl mx-auto">
      {/* Top area */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6 mb-16">
        <motion.h2
          className="text-white font-light text-[clamp(36px,8vw,72px)] leading-[0.95] tracking-[-0.03em]"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
        >
          Selected
          <br />
          Work
        </motion.h2>

        <motion.p
          className="text-white/50 text-[13px] sm:text-[15px] leading-relaxed max-w-xs md:text-right md:pt-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Three products shipped to production — from real-time collaboration to
          queue-driven code execution and AI-assisted learning.
        </motion.p>
      </div>

      {/* Project cards */}
      <div className="flex flex-col gap-5">
        {PROJECTS.map((p, i) => (
          <motion.div
            key={p.title}
            className="group border border-white/10 rounded-xl p-6 sm:p-8 bg-black/20 backdrop-blur-sm hover:border-white/30 transition-colors"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-baseline gap-3 flex-wrap">
                  <h3 className="text-white text-[22px] sm:text-[28px] font-light tracking-[-0.02em]">
                    {p.title}
                  </h3>
                  <span className="text-white/40 text-[12px] tracking-[0.15em] uppercase">
                    {p.tag}
                  </span>
                </div>
                <p className="text-white/50 text-[13px] sm:text-[15px] leading-relaxed mt-3 max-w-2xl">
                  {p.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="text-white/60 text-[11px] sm:text-[12px] border border-white/15 rounded-full px-3 py-1"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex md:flex-col gap-3 shrink-0 md:items-end">
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center gap-2 text-[13px] text-black bg-white rounded-full px-4 py-2 hover:bg-white/80 transition-colors whitespace-nowrap"
                >
                  <i className="bi bi-box-arrow-up-right" /> Live
                </a>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center gap-2 text-[13px] text-white/70 border border-white/20 rounded-full px-4 py-2 hover:text-white hover:border-white/40 transition-colors whitespace-nowrap"
                >
                  <i className="bi bi-github" /> Code
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
)

export default Work
