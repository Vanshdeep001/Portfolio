// ---------------------------------------------------------------------------
// All portfolio content + external assets live here.
// Personalized for Vansh Deep Srivastava — Full-Stack & Cloud/DevOps engineer.
// ---------------------------------------------------------------------------

export const PROFILE_PHOTO = '/profile.jpeg'
export const PROFILE_PHOTO_ALT = '/profile-alt.jpeg'

// CloudFront video backgrounds (abstract, cinematic — used behind sections)
export const VIDEOS = {
  section2:
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_092455_089c54f8-3b03-4966-9df1-e9746063d0ef.mp4',
  metrics:
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_095810_ecea3dd2-fc5e-4e41-8696-4219290b6589.mp4',
  work:
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_095750_32a52ce0-2005-45c9-9093-41f03fde9530.mp4',
  footer:
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_080203_fd7f4f85-3a86-4837-8192-85e7bfe68e75.mp4',
}

export const SOCIALS = {
  email: 'vaibhavsrivastav0205@gmail.com',
  github: 'https://github.com/Vanshdeep001',
  linkedin:
    'https://www.linkedin.com/in/vanshdeep-srivastav-aa6749310?utm_source=share',
  leetcode: 'https://leetcode.com/u/vanshdeep__/',
  instagram: 'https://instagram.com/vaibhav.stv',
  twitter: 'https://twitter.com/VanshdeepS285',
  resume: '/Vansh_Deep-Srivastava_Resume.pdf',
}

export const METRICS = [
  { value: '200+', label: 'DSA Problems Solved' },
  { value: '9.3', label: 'CGPA — B.Tech CSE, UPES' },
  { value: '3', label: 'Live Production Products' },
]

export const CAPABILITIES = [
  {
    title: 'Web Development',
    desc: 'React, Next.js, Node.js and Express — responsive, scalable full-stack applications.',
  },
  {
    title: 'DevOps & Cloud',
    desc: 'AWS, Docker, Kubernetes and CI/CD pipelines for automated, reliable delivery.',
  },
  {
    title: 'AI / ML Integration',
    desc: 'Python data pipelines and large language models wired into real products.',
  },
  {
    title: 'Data Structures',
    desc: '200+ problems solved. A strong algorithmic foundation behind every system.',
  },
]

export interface Project {
  title: string
  tag: string
  description: string
  tech: string[]
  live: string
  github: string
}

export const PROJECTS: Project[] = [
  {
    title: 'Causify',
    tag: 'Collaborative Debugging',
    description:
      'Real-time collaborative debugging platform: multiplexed code editing, cursor state tracking, WebRTC voice signalling and whiteboard sync over a single WebSocket connection.',
    tech: ['Electron', 'React', 'Spring Boot', 'WebSockets', 'WebRTC', 'LLMs'],
    live: 'https://www.causify.space/',
    github: 'https://github.com/Vanshdeep001/Causify.git',
  },
  {
    title: 'AlgoBench',
    tag: 'Competitive Programming',
    description:
      'Full-stack competitive programming platform executing code across multiple languages via a BullMQ queue + worker system, with a Redis read cache, Firebase OAuth and Razorpay subscription gating.',
    tech: ['Node.js', 'BullMQ', 'MongoDB', 'Redis', 'Firebase', 'Razorpay'],
    live: 'https://www.algobench.site/',
    github: 'https://github.com/Vanshdeep001/AlgoBench.git',
  },
  {
    title: 'CoreConceptsStudio',
    tag: 'CS Learning Platform',
    description:
      '30+ interactive simulators across 7 core CS domains — OS, DBMS, Networks, OOP, System Design, Git — plus an AI mock-interview flow built on Gemini and the Web Speech API.',
    tech: ['React', 'Vite', 'Gemini AI', 'Web Speech API', 'Framer Motion'],
    live: 'https://www.coreconceptsstudio.site/',
    github: 'https://github.com/Vanshdeep001/CoreConceptsStudio.git',
  },
]

export interface Experience {
  index: string
  org: string
  role: string
  period: string
}

export const EXPERIENCE: Experience[] = [
  {
    index: '01',
    org: 'Samyukt',
    role: 'Full Stack Developer Intern · Lead',
    period: 'May 2026 — Present',
  },
  {
    index: '02',
    org: 'IET on Campus, UPES',
    role: 'Secretary',
    period: '2025 — Present',
  },
  {
    index: '03',
    org: 'UPES Hypervision',
    role: 'Technical Core Member',
    period: '2025 — Present',
  },
  {
    index: '04',
    org: 'RSVI',
    role: 'Content Writer & Intern Head',
    period: 'Jun — Jul 2025',
  },
]
