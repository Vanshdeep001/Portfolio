import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import OptionWheel from '../components/OptionWheel'
import GitHubRepoWidget from '../components/GitHubRepoWidget'
import { projectsData } from '../projectsData'

import './Projects.css'

// Short labels for the wheel (big type); the card still shows the full name.
const WHEEL_LABELS = ['Causify', 'AlgoBench', 'CoreConcepts']

const Projects = () => {
  const [idx, setIdx] = useState(0)
  const project = projectsData[idx]

  return (
    <section id="work" className="projects-section">
      <div className="projects-inner">
        <div className="projects-head">
          <span className="proj-eyebrow">Selected Work</span>
          <h1 className="proj-title">
            Proof <span className="thin">of</span> Work
          </h1>
          <p className="proj-sub">
            Three products, shipped to production. Spin the dial on the right —
            each stop pulls up the repo.
          </p>
        </div>

        <div className="projects-body">
          {/* Left — GitHub-style repo card */}
          <div className="proj-card-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.97 }}
                transition={{ duration: 0.35, ease: [0.215, 0.61, 0.355, 1] }}
              >
                <GitHubRepoWidget project={project} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right — spin wheel of project names */}
          <div className="proj-wheel-col">
            <OptionWheel
              items={WHEEL_LABELS}
              side="right"
              defaultSelected={0}
              onChange={(i: number) => setIdx(i)}
              textColor="rgba(255,255,255,0.28)"
              activeColor="#ffffff"
              fontSize={3.4}
              spacing={1.5}
              tilt={7}
              blur={2}
              loop={false}
              inset={48}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
