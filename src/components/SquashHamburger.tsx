import { motion } from 'framer-motion'

interface SquashHamburgerProps {
  isOpen: boolean
  mobile?: boolean
}

/**
 * Animated 3-bar hamburger. Top/bottom bars rotate & translate to a centered
 * X; middle bar fades + scales out. Spring: stiffness 300, damping 20.
 */
const SquashHamburger = ({ isOpen, mobile = false }: SquashHamburgerProps) => {
  const w = mobile ? 15 : 18
  const h = mobile ? 10 : 12
  const bar = mobile ? 1.2 : 1.5
  const transition = { type: 'spring' as const, stiffness: 300, damping: 20 }

  const barBase =
    'absolute left-0 w-full bg-white rounded-full origin-center'

  const mid = h / 2 - bar / 2

  return (
    <div className="relative" style={{ width: w, height: h }}>
      <motion.span
        className={barBase}
        style={{ height: bar, top: 0 }}
        animate={isOpen ? { rotate: 45, y: mid } : { rotate: 0, y: 0 }}
        transition={transition}
      />
      <motion.span
        className={barBase}
        style={{ height: bar, top: mid }}
        animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={transition}
      />
      <motion.span
        className={barBase}
        style={{ height: bar, top: h - bar }}
        animate={isOpen ? { rotate: -45, y: -mid } : { rotate: 0, y: 0 }}
        transition={transition}
      />
    </div>
  )
}

export default SquashHamburger
