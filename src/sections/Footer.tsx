import Logo from '../components/Logo'
import { VIDEOS, SOCIALS } from '../data'

const SOCIAL_LINKS = [
  { icon: 'bi-github', href: SOCIALS.github, label: 'GitHub' },
  { icon: 'bi-linkedin', href: SOCIALS.linkedin, label: 'LinkedIn' },
  { icon: 'bi-code-slash', href: SOCIALS.leetcode, label: 'LeetCode' },
  { icon: 'bi-instagram', href: SOCIALS.instagram, label: 'Instagram' },
  { icon: 'bi-twitter-x', href: SOCIALS.twitter, label: 'Twitter' },
]

const Footer = () => (
  <footer
    id="contact"
    className="relative w-full bg-black overflow-hidden flex flex-col md:flex-row min-h-[400px]"
  >
    {/* Left: video */}
    <div className="w-full md:w-1/2 h-[300px] md:h-auto relative overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={VIDEOS.footer}
        autoPlay
        muted
        loop
        playsInline
      />
    </div>

    {/* Right: content */}
    <div className="w-full md:w-1/2 flex flex-col justify-between p-10 sm:p-16">
      <div>
        <div className="flex items-center gap-2 mb-8 text-white/70">
          <Logo size={18} />
          <span className="text-[15px] font-medium tracking-tight">
            Vansh Deep Srivastava
          </span>
        </div>
        <p className="text-white/40 text-[14px] sm:text-[15px] leading-relaxed max-w-sm">
          Aspiring Cloud & DevOps engineer building products that combine
          technical architecture with design detail. Open to internships and
          collaboration — let's build something that scales.
        </p>

        <a
          href={`mailto:${SOCIALS.email}`}
          className="inline-flex items-center gap-2 mt-8 text-white text-[14px] sm:text-[15px] border-b border-white/30 hover:border-white pb-0.5 transition-colors"
        >
          <i className="bi bi-envelope" /> {SOCIALS.email}
        </a>

        <div className="flex gap-5 mt-8 text-white/50 text-[20px]">
          {SOCIAL_LINKS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={s.label}
              className="hover:text-white transition-colors"
            >
              <i className={`bi ${s.icon}`} />
            </a>
          ))}
        </div>
      </div>

      <p className="text-white/25 text-[12px] mt-12">
        © 2026 Vansh Deep Srivastava. All rights reserved.
      </p>
    </div>
  </footer>
)

export default Footer
