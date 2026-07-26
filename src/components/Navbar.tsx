import { useState } from 'react'
import { motion } from 'framer-motion'
import Logo from './Logo'
import SquashHamburger from './SquashHamburger'
import ScrambleText from './ScrambleText'
import { SOCIALS } from '../data'

interface NavbarProps {
  entranceComplete: boolean
}

const scrollToId = (id: string) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const NAV_LINKS = [
  { label: 'Work', id: 'work' },
  { label: 'Experience', id: 'experience' },
]

const Navbar = ({ entranceComplete }: NavbarProps) => {
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)

  const spring = { type: 'spring' as const, stiffness: 350, damping: 28 }

  return (
    <motion.nav
      className="fixed top-0 left-0 z-50 w-full h-20 px-4 sm:px-6 md:px-8 flex items-center justify-between"
      initial={{ opacity: 0 }}
      animate={{ opacity: entranceComplete ? 1 : 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* ---------------- Desktop ---------------- */}
      <div className="hidden sm:flex items-center gap-2">
        {/* Logo pill */}
        <motion.button
          onClick={() => scrollToId('hero')}
          className={`${open ? 'hidden md:flex' : 'flex'} items-center gap-2 h-12 px-5 bg-white/15 backdrop-blur-md rounded-[14px]`}
          whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.22)' }}
          whileTap={{ scale: 0.98 }}
        >
          <Logo size={18} className="text-white" />
          <span className="text-[16px] font-medium tracking-tight text-white">
            Vansh Deep
          </span>
        </motion.button>

        {/* Expanding menu pill */}
        <motion.div
          className="flex items-center h-12 bg-white/15 backdrop-blur-md rounded-[14px] overflow-hidden"
          animate={{ width: open ? 290 : 48 }}
          transition={spring}
        >
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className={
              open
                ? 'flex items-center justify-center w-9 h-9 rounded-[11px] bg-white/10 hover:bg-white/20 ml-1.5 transition-colors shrink-0'
                : 'flex items-center justify-center w-12 h-12 rounded-[14px] shrink-0'
            }
          >
            <SquashHamburger isOpen={open} />
          </button>

          {open && (
            <div className="flex items-center gap-5 pl-4 pr-5 whitespace-nowrap">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.id}
                  onClick={() => {
                    scrollToId(link.id)
                    setOpen(false)
                  }}
                  onMouseEnter={() => setHovered(link.id)}
                  onMouseLeave={() => setHovered(null)}
                  className="text-[16px] font-normal text-white/85 hover:text-white transition-colors"
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.06 }}
                >
                  <ScrambleText text={link.label} isHovered={hovered === link.id} />
                </motion.button>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Desktop CTA */}
      <motion.a
        href={`mailto:${SOCIALS.email}`}
        className="hidden sm:flex items-center gap-2 h-12 px-6 bg-white rounded-full text-black"
        whileHover={{ scale: 1.03, backgroundColor: '#e2e2e6' }}
        whileTap={{ scale: 0.97 }}
        onMouseEnter={() => setHovered('cta')}
        onMouseLeave={() => setHovered(null)}
      >
        <i className="bi bi-envelope text-[15px]" />
        <span className="text-[15px] font-medium">
          <ScrambleText text="Get in touch" isHovered={hovered === 'cta'} />
        </span>
      </motion.a>

      {/* ---------------- Mobile ---------------- */}
      <div className="flex sm:hidden items-center gap-1.5 w-full">
        <motion.button
          onClick={() => scrollToId('hero')}
          className="flex items-center gap-1.5 h-9 px-3 bg-white/15 backdrop-blur-md rounded-[10px] overflow-hidden shrink-0"
          animate={{ width: open ? 0 : 'auto', paddingLeft: open ? 0 : 12, paddingRight: open ? 0 : 12 }}
          transition={spring}
        >
          <Logo size={14} className="text-white" />
          <span className="text-[13px] font-medium tracking-tight text-white whitespace-nowrap">
            Vansh Deep
          </span>
        </motion.button>

        <motion.div
          className="flex items-center h-9 bg-white/15 backdrop-blur-md rounded-[10px] overflow-hidden"
          animate={{ width: open ? '100%' : 36 }}
          transition={spring}
        >
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="flex items-center justify-center w-9 h-9 rounded-[10px] shrink-0"
          >
            <SquashHamburger isOpen={open} mobile />
          </button>

          {open && (
            <div className="flex items-center gap-4 pl-2 pr-4 whitespace-nowrap">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    scrollToId(link.id)
                    setOpen(false)
                  }}
                  className="text-[13px] font-normal text-white/85"
                >
                  {link.label}
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {!open && (
          <a
            href={`mailto:${SOCIALS.email}`}
            className="flex items-center justify-center gap-1.5 h-9 px-3.5 bg-white rounded-full text-black ml-auto shrink-0"
          >
            <i className="bi bi-envelope text-[13px]" />
            <span className="text-[13px] font-medium">Contact</span>
          </a>
        )}
      </div>
    </motion.nav>
  )
}

export default Navbar
