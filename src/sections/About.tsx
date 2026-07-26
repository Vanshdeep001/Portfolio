import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { PROFILE_PHOTO_ALT, SOCIALS } from '../data'
import './About.css'

const LINKS = [
  { name: 'GitHub', handle: '@Vanshdeep001', icon: 'bi-github', href: SOCIALS.github },
  { name: 'Resume', handle: 'Download PDF', icon: 'bi-file-earmark-text', href: SOCIALS.resume },
  { name: 'LinkedIn', handle: 'Vansh Deep Srivastav', icon: 'bi-linkedin', href: SOCIALS.linkedin },
  { name: 'LeetCode', handle: '@vanshdeep__', icon: 'bi-code-slash', href: SOCIALS.leetcode },
]

const WORDS = ['architect.', 'build.', 'deploy.', 'automate.', 'scale.', 'ship.']

// Reveal applied to each card's inner content as it scrolls into view.
const reveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.7, ease: [0.215, 0.61, 0.355, 1] as const },
}

/**
 * A sticky stacking card that rotates in from `angle` degrees and straightens
 * to flat as it scrolls up onto the stack (scroll-linked, so it feels tied to
 * the wheel). The gaps left by the tilt reveal the card beneath it.
 */
function StackCard({
  angle,
  className,
  children,
}: {
  angle: number
  className: string
  children: ReactNode
}) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start start'],
  })
  const rotate = useTransform(scrollYProgress, [0, 1], [angle, 0])

  return (
    <motion.article ref={ref} className={className} style={{ rotate }}>
      {children}
    </motion.article>
  )
}

// How-I-build disciplines (three columns).
const BUILD = [
  {
    n: '01',
    t: 'Full-Stack Web',
    d: 'Scalable apps end to end — from database schema to the pixels on screen.',
    stack: ['React', 'Next.js', 'Node', 'Express', 'PostgreSQL'],
  },
  {
    n: '02',
    t: 'DevOps & Cloud',
    d: 'Microservice infra wired into automated CI/CD, packaged for scale.',
    stack: ['AWS', 'Docker', 'K8s', 'Kafka', 'CI/CD'],
  },
  {
    n: '03',
    t: 'AI / ML',
    d: 'Data pipelines and LLM integration that put intelligence inside products.',
    stack: ['Python', 'LLMs', 'scikit-learn', 'Pandas'],
  },
]

// Skills as colored Devicon logos, grouped by category.
const dev = (p: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${p}.svg`

const SKILLS: { cat: string; items: { name: string; icon: string }[] }[] = [
  {
    cat: 'Languages',
    items: [
      { name: 'JavaScript', icon: dev('javascript/javascript-original') },
      { name: 'TypeScript', icon: dev('typescript/typescript-original') },
      { name: 'Python', icon: dev('python/python-original') },
      { name: 'Java', icon: dev('java/java-original') },
      { name: 'C++', icon: dev('cplusplus/cplusplus-original') },
    ],
  },
  {
    cat: 'Frontend',
    items: [
      { name: 'React', icon: dev('react/react-original') },
      { name: 'Next.js', icon: dev('nextjs/nextjs-original') },
      { name: 'Tailwind', icon: dev('tailwindcss/tailwindcss-original') },
      { name: 'HTML5', icon: dev('html5/html5-original') },
      { name: 'CSS3', icon: dev('css3/css3-original') },
    ],
  },
  {
    cat: 'Backend & Data',
    items: [
      { name: 'Node.js', icon: dev('nodejs/nodejs-original') },
      { name: 'Express', icon: dev('express/express-original') },
      { name: 'Spring', icon: dev('spring/spring-original') },
      { name: 'MongoDB', icon: dev('mongodb/mongodb-original') },
      { name: 'PostgreSQL', icon: dev('postgresql/postgresql-original') },
      { name: 'Redis', icon: dev('redis/redis-original') },
    ],
  },
  {
    cat: 'Cloud / DevOps',
    items: [
      { name: 'AWS', icon: dev('amazonwebservices/amazonwebservices-original-wordmark') },
      { name: 'Docker', icon: dev('docker/docker-original') },
      { name: 'Kubernetes', icon: dev('kubernetes/kubernetes-original') },
      { name: 'Terraform', icon: dev('terraform/terraform-original') },
      { name: 'Jenkins', icon: dev('jenkins/jenkins-original') },
      { name: 'Kafka', icon: dev('apachekafka/apachekafka-original') },
      { name: 'Git', icon: dev('git/git-original') },
    ],
  },
  {
    cat: 'AI / ML',
    items: [
      { name: 'scikit-learn', icon: dev('scikitlearn/scikitlearn-original') },
      { name: 'NumPy', icon: dev('numpy/numpy-original') },
      { name: 'Pandas', icon: dev('pandas/pandas-original') },
    ],
  },
]

const skillCount = SKILLS.reduce((n, g) => n + g.items.length, 0)

const About = () => {
  return (
    <>
      {/* ---- Section 1: sticky word-cycling intro (self-contained) ---- */}
      <section
        id="about"
        className="about-word-hero"
        style={{ ['--count' as string]: WORDS.length } as React.CSSProperties}
      >
        <header className="word-header">
          <div className="word-row">
            <span className="word-label">i can&nbsp;</span>
            <ul aria-label={`i can ${WORDS.join(' ')}`}>
              {WORDS.map((word, i) => (
                <li key={i} aria-hidden="true">
                  {word}
                </li>
              ))}
            </ul>
          </div>
        </header>
      </section>

      {/* ---- Section 2: stacking colour cards (own sticky context) ---- */}
      <section className="about-stack">
        {/* Card 1 — About (orange) */}
        <StackCard angle={0} className="about-card about-card--orange">
          <motion.div className="card-inner" {...reveal}>
            <span className="card-index">01 — About</span>
            <div className="about-grid">
              <div className="photo-wrap">
                <img src={PROFILE_PHOTO_ALT} alt="Vansh Deep Srivastava" />
              </div>
              <div className="about-col">
                <h2>
                  Full-stack &amp; cloud engineer, building products people{' '}
                  <span className="soft">actually use.</span>
                </h2>
                <p>
                  <b>B.Tech CSE</b> at <b>UPES</b> (9.3 CGPA), specialising in{' '}
                  <b>Cloud Computing</b> — building production systems end to
                  end, from real-time collaboration to queue-driven code
                  execution.
                </p>
                <p>
                  Architecture that stays fast under load, interfaces that feel
                  effortless. <b>200+</b> DSA problems solved, <b>three</b>{' '}
                  products shipped.
                </p>
              </div>
            </div>
          </motion.div>
        </StackCard>

        {/* Card 2 — How I Build (blue) */}
        <StackCard angle={-6} className="about-card about-card--blue">
          <motion.div className="card-inner" {...reveal}>
            <span className="card-index">02 — How I Build</span>
            <h2>
              Three disciplines,{' '}
              <span className="soft">one continuous stack.</span>
            </h2>
            <div className="disc-grid">
              {BUILD.map((e) => (
                <div className="disc" key={e.t}>
                  <div className="disc-n">{e.n}</div>
                  <div className="disc-t">{e.t}</div>
                  <div className="disc-d">{e.d}</div>
                  <div className="disc-stack">
                    {e.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </StackCard>

        {/* Card 3 — Skills (cream) */}
        <StackCard angle={6} className="about-card about-card--cream">
          <motion.div className="card-inner" {...reveal}>
            <span className="card-index">03 — Skills</span>
            <div className="skills-head">
              <h2>
                The tools I reach for{' '}
                <span className="soft">to make it real.</span>
              </h2>
              <span className="skills-count">{skillCount} technologies</span>
            </div>

            {SKILLS.map((group) => (
              <div className="skill-cat" key={group.cat}>
                <div className="cat-k">{group.cat}</div>
                <div className="logo-grid">
                  {group.items.map((s) => (
                    <div className="logo-item" key={s.name}>
                      <div className="logo-tile">
                        <img src={s.icon} alt={s.name} loading="lazy" />
                      </div>
                      <span>{s.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </StackCard>

        {/* Card 4 — Connect (black) */}
        <StackCard angle={-6} className="about-card about-card--black">
          <motion.div className="card-inner" {...reveal}>
            <span className="card-index">04 — Connect</span>
            <h2>
              Let's build{' '}
              <span className="soft">something that scales.</span>
            </h2>
            <p className="connect-sub">
              Open to internships &amp; collaboration. Find me here:
            </p>
            <div className="links">
              {LINKS.map((l) => (
                <a
                  className="link-row"
                  key={l.name}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <span className="link-left">
                    <i className={`bi ${l.icon}`} />
                    <span className="link-name">{l.name}</span>
                  </span>
                  <span className="link-right">
                    <span className="link-handle">{l.handle}</span>
                    <i className="bi bi-arrow-up-right link-arrow" />
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
        </StackCard>
      </section>
    </>
  )
}

export default About
