import { useRef } from 'react'
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionTemplate,
} from 'framer-motion'
import { VIDEOS } from '../data'

const Manifesto = () => {
  const ref = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const smooth = useSpring(scrollYProgress, {
    stiffness: 15,
    damping: 32,
    mass: 1.8,
  })

  const yValue = useTransform(smooth, [0, 1], [60, -120])
  const opacity = useTransform(smooth, [0.3, 0.5], [0, 1])
  const transform = useMotionTemplate`rotateX(24deg) translateY(${yValue}px) translateZ(15px)`

  return (
    <section
      ref={ref}
      className="relative w-full h-screen h-[100dvh] overflow-hidden flex items-center justify-center"
    >
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={VIDEOS.section2}
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Top gradient overlay */}
      <div
        className="absolute top-0 left-0 w-full z-10 pointer-events-none"
        style={{
          height: 180,
          background: 'linear-gradient(#010103, transparent)',
        }}
      />
      <div className="absolute inset-0 bg-black/30" />

      <div
        className="relative z-20 max-w-5xl"
        style={{ perspective: 400 }}
      >
        <motion.p
          style={{ transform, opacity }}
          className="font-sans font-normal text-[22px] sm:text-[30px] md:text-[36px] lg:text-[42px] text-white leading-[1.35] tracking-[-0.02em] select-none px-6 sm:px-12 text-center"
        >
          A developer building at the intersection of cloud infrastructure and
          product design. I engineer systems that scale — real-time
          collaboration, distributed execution, intelligent tooling. Every
          project turns a hard architectural problem into something people
          actually use. Complex backends, made effortless.
        </motion.p>
      </div>
    </section>
  )
}

export default Manifesto
