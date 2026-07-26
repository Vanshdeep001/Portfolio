import { motion } from 'framer-motion'
import { VIDEOS, METRICS } from '../data'

const Metrics = () => (
  <section className="relative w-full min-h-screen overflow-hidden flex items-center">
    <video
      className="absolute inset-0 w-full h-full object-cover"
      src={VIDEOS.metrics}
      autoPlay
      muted
      loop
      playsInline
    />
    <div className="absolute inset-0 bg-black/55" />

    <div className="relative z-10 w-full max-w-6xl mx-auto pt-32 pb-32 px-6">
      <motion.p
        className="text-white/40 text-[13px] sm:text-[14px] tracking-[0.2em] uppercase mb-20 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.2 }}
      >
        By The Numbers
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
        {METRICS.map((m, i) => (
          <motion.div
            key={m.label}
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: i * 0.15 }}
          >
            <div className="text-white text-[clamp(48px,10vw,96px)] font-light tracking-[-0.04em] leading-none">
              {m.value}
            </div>
            <div className="text-white/40 text-[13px] sm:text-[15px] mt-4 tracking-wide">
              {m.label}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
)

export default Metrics
