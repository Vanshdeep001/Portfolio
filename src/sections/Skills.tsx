import { motion } from 'framer-motion'
import { CAPABILITIES } from '../data'

const Skills = () => (
  <section
    id="skills"
    className="relative w-full bg-black overflow-hidden flex flex-col px-8 sm:px-12 md:px-16 py-24 sm:py-32"
  >
    <div className="w-full max-w-6xl mx-auto">
      {/* Top area */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6 mb-16">
        <motion.h2
          className="text-white font-light text-[clamp(36px,8vw,72px)] leading-[0.95] tracking-[-0.03em]"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
        >
          Full-Stack
          <br />
          Engineering
        </motion.h2>

        <motion.p
          className="text-white/50 text-[13px] sm:text-[15px] leading-relaxed max-w-xs md:text-right md:pt-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          From front-end interfaces to cloud infrastructure — I work across the
          entire stack, with a focus on systems that stay fast and reliable
          under load.
        </motion.p>
      </div>

      {/* Capability grid */}
      <motion.div
        className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        {CAPABILITIES.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
          >
            <h3 className="text-white text-[14px] sm:text-[16px] font-normal mb-2">
              {c.title}
            </h3>
            <p className="text-white/40 text-[12px] sm:text-[14px] leading-relaxed">
              {c.desc}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
)

export default Skills
