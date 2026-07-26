import { useEffect, useRef, useState } from 'react'

const CHARS =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><'

const randomChar = () => CHARS[Math.floor(Math.random() * CHARS.length)]

interface ScrambleInProps {
  text: string
  delay?: number
  triggered: boolean
  className?: string
}

/**
 * Entrance reveal animation. On trigger (after `delay` ms) it steps a reveal
 * cursor left-to-right at 0.5 chars/frame every 25ms. Characters not yet
 * revealed show random chars (up to 3 ahead of the cursor); anything further
 * out renders empty. Spaces always render as spaces.
 */
const ScrambleIn = ({ text, delay = 0, triggered, className }: ScrambleInProps) => {
  const [display, setDisplay] = useState('')
  const [started, setStarted] = useState(false)
  const revealRef = useRef(0)

  useEffect(() => {
    if (!triggered) return
    let interval: ReturnType<typeof setInterval> | undefined

    const startTimeout = setTimeout(() => {
      setStarted(true)
      revealRef.current = 0

      interval = setInterval(() => {
        revealRef.current += 0.5
        const reveal = revealRef.current

        let out = ''
        for (let i = 0; i < text.length; i++) {
          const ch = text[i]
          if (ch === ' ') {
            out += ' '
          } else if (i < reveal) {
            out += ch
          } else if (i < reveal + 3) {
            out += randomChar()
          } else {
            out += ''
          }
        }
        setDisplay(out)

        if (reveal >= text.length) {
          setDisplay(text)
          if (interval) clearInterval(interval)
        }
      }, 25)
    }, delay)

    return () => {
      clearTimeout(startTimeout)
      if (interval) clearInterval(interval)
    }
  }, [triggered, text, delay])

  if (!started) {
    return <span className={className} dangerouslySetInnerHTML={{ __html: '&nbsp;' }} />
  }

  return <span className={className}>{display}</span>
}

export default ScrambleIn
