import { useState, type FormEvent } from 'react'
import { submitContact } from '../services/contactApi'

const isValidEmail = (value: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((value || '').trim())

type Status = { type: 'success' | 'error'; text: string } | null

const ContactForm = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<Status>(null)

  const allFilled = name.trim() && email.trim() && message.trim()
  const emailValid = isValidEmail(email)
  const canSubmit = Boolean(allFilled) && emailValid && !isSubmitting

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!canSubmit) return

    setIsSubmitting(true)
    setStatus(null)

    try {
      await submitContact({ name, email, message })
      setStatus({ type: 'success', text: "Message received. I'll respond soon." })
      setName('')
      setEmail('')
      setMessage('')
    } catch (err) {
      setStatus({
        type: 'error',
        text: err instanceof Error ? err.message : 'Something went wrong. Please retry.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="cf-field">
        <label htmlFor="cf-name">Name</label>
        <input
          id="cf-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          disabled={isSubmitting}
          autoComplete="name"
          required
        />
      </div>

      <div className="cf-field">
        <label htmlFor="cf-email">Email</label>
        <input
          id="cf-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          disabled={isSubmitting}
          autoComplete="email"
          required
        />
        {email.trim() && !emailValid && (
          <span className="cf-hint">Invalid email address.</span>
        )}
      </div>

      <div className="cf-field">
        <label htmlFor="cf-message">Message</label>
        <textarea
          id="cf-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="What's on your mind?"
          rows={5}
          disabled={isSubmitting}
          required
        />
      </div>

      {status && (
        <div className={`cf-status cf-status--${status.type}`} role="alert">
          {status.text}
        </div>
      )}

      <button type="submit" className="cf-submit" disabled={!canSubmit}>
        {isSubmitting ? 'Sending…' : 'Send message →'}
      </button>
    </form>
  )
}

export default ContactForm
