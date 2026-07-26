import { useEffect, useRef, useState } from 'react'

const CHARS =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><'

const randomChar = () => CHARS[Math.floor(Math.random() * CHARS.length)]

interface ScrambleTextProps {
  text: string
  isHovered: boolean
  className?: string
}

/**
 * Hover-driven scramble. On hover: scrambles all chars with random chars, then
 * reveals left-to-right at 4 frames/char (interval 25ms). On unhover: instantly
 * resets to the original text.
 */
const ScrambleText = ({ text, isHovered, className }: ScrambleTextProps) => {
  const [display, setDisplay] = useState(text)
  const frameRef = useRef(0)

  useEffect(() => {
    if (!isHovered) {
      setDisplay(text)
      return
    }

    frameRef.current = 0
    const interval = setInterval(() => {
      frameRef.current += 1
      const revealed = Math.floor(frameRef.current / 4)

      let out = ''
      for (let i = 0; i < text.length; i++) {
        const ch = text[i]
        if (ch === ' ') {
          out += ' '
        } else if (i < revealed) {
          out += ch
        } else {
          out += randomChar()
        }
      }
      setDisplay(out)

      if (revealed >= text.length) {
        setDisplay(text)
        clearInterval(interval)
      }
    }, 25)

    return () => clearInterval(interval)
  }, [isHovered, text])

  return <span className={className}>{display}</span>
}

export default ScrambleText
