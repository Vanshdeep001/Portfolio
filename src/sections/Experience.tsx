import { motion } from 'framer-motion'
import { EXPERIENCE } from '../data'

const Experience = () => (
  <section
    id="experience"
    className="relative w-full min-h-screen bg-black flex items-center justify-center px-6 py-32"
  >
    <div className="max-w-3xl w-full text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1 }}
      >
        <p className="text-white/40 text-[13px] sm:text-[14px] tracking-[0.2em] uppercase mb-8">
          Experience
        </p>
        <h2 className="text-white font-light text-[clamp(28px,6vw,56px)] leading-[1.15] tracking-[-0.02em] mb-10">
          Building. Leading. Shipping.
        </h2>
        <p className="text-white/45 text-[15px] sm:text-[17px] leading-relaxed max-w-xl mx-auto">
          From leading intern feature delivery to running technical societies —
          I take ownership of the work and the people around it.
        </p>
      </motion.div>

      {/* Experience cards */}
      <motion.div
        className="mt-20 flex flex-col items-center gap-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.2, delay: 0.3 }}
      >
        {EXPERIENCE.map((e) => (
          <div
            key={e.index}
            className="w-full max-w-xl min-h-[72px] border border-white/10 rounded-lg flex items-center justify-between px-6 py-4 gap-4 hover:border-white/25 transition-colors"
          >
            <div className="flex items-center gap-4 text-left">
              <span className="text-white/30 text-[12px] tracking-[0.15em] uppercase shrink-0">
                {e.index}
              </span>
              <div>
                <div className="text-white text-[15px] sm:text-[17px] font-light">
                  {e.org}
                </div>
                <div className="text-white/45 text-[12px] sm:text-[13px] mt-0.5">
                  {e.role}
                </div>
              </div>
            </div>
            <span className="text-white/40 text-[11px] sm:text-[13px] text-right shrink-0">
              {e.period}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
)

export default Experience
