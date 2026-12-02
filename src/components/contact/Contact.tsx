
import { useState, type FormEvent } from 'react'
import {
  ArrowUpRight,
  Code2,
  Mail,
  Copy,
  BriefcaseBusiness,
  Phone,
} from 'lucide-react'
import './Contact.css'

const contactLinks = [
  {
    label: 'Email',
    value: 'nemukulavhugala921@gmail.com',
    href: 'mailto:nemukulavhugala921@gmail.com',
    icon: Mail,
  },
  {
    label: 'Phone',
    value: '+27 63 610 3141',
    href: 'tel:+27636103141',
    icon: Phone,
  },
  {
    label: 'GitHub',
    value: 'Explore my repositories',
    href: 'https://github.com/nemukulavhugala921-stack',
    icon: Code2,
  },
  {
    label: 'LinkedIn',
    value: 'Connect with me professionally',
    href: 'https://www.linkedin.com/in/nemukula-vhugala-33625b356/',
    icon: BriefcaseBusiness,
  },
]

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  })

  const [submissionStatus, setSubmissionStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle')

  const [feedback, setFeedback] = useState('')

  const email = 'nemukulavhugala921@gmail.com'

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      alert('Email address copied!')
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (submissionStatus === 'loading') return

    setSubmissionStatus('loading')
    setFeedback('')

    try {
      const apiUrl = import.meta.env.VITE_API_URL

      if (!apiUrl) {
        throw new Error('Contact service is not configured.')
      }

      const response = await fetch(`${apiUrl}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error(
          response.status === 429
            ? 'Too many messages. Please wait a minute before trying again.'
            : 'We could not send your message. Please try again.',
        )
      }

      setSubmissionStatus('success')
      setFeedback(
        'Your message has been sent successfully! Thank you for reaching out.',
      )

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        website: '',
      })
    } catch (error) {
      setSubmissionStatus('error')
      setFeedback(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.',
      )
    }
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-heading">
          <p className="section-eyebrow">06 / GET IN TOUCH</p>

          <h2>
            Have an idea?
            <br />
            <span>Let's make it happen.</span>
          </h2>

          <p className="contact-description">
            I'm always interested in connecting with people, exploring
            opportunities, and working on meaningful projects.
            Whether you have an opportunity, an idea, or simply want
            to talk technology, I'd love to hear from you.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-primary">
            <p className="contact-label">THE BEST WAY TO REACH ME</p>

            <a className="contact-email" href={`mailto:${email}`}>
              {email}
              <ArrowUpRight size={22} aria-hidden="true" />
            </a>

            <button
              className="copy-email-button"
              type="button"
              onClick={copyEmail}
            >
              <Copy size={15} aria-hidden="true" />
              Copy email address
            </button>
          </div>

          <div className="contact-links">
            {contactLinks.map((link) => {
              const Icon = link.icon

              return (
                <a
                  className="contact-link"
                  href={link.href}
                  key={link.label}
                  target={link.href.startsWith('https') ? '_blank' : undefined}
                  rel={link.href.startsWith('https') ? 'noreferrer' : undefined}
                >
                  <span className="contact-link-icon">
                    <Icon size={20} aria-hidden="true" />
                  </span>

                  <span className="contact-link-text">
                    <span className="contact-link-label">{link.label}</span>
                    <span className="contact-link-value">{link.value}</span>
                  </span>

                  <ArrowUpRight
                    className="contact-link-arrow"
                    size={18}
                    aria-hidden="true"
                  />
                </a>
              )
            })}
          </div>
        </div>

        <div className="contact-form-section">
          <div className="contact-form-heading">
            <p className="contact-label">SEND A MESSAGE</p>
            <h3>Let's start a conversation.</h3>
            <p>Have something in mind? Fill in the details below.</p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <label>
                Your name
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Your full name"
                  minLength={2}
                  maxLength={80}
                  required
                  value={formData.name}
                  onChange={(event) =>
                    setFormData({ ...formData, name: event.target.value })
                  }
                />
              </label>

              <label>
                Email address
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  maxLength={254}
                  required
                  value={formData.email}
                  onChange={(event) =>
                    setFormData({ ...formData, email: event.target.value })
                  }
                />
              </label>
            </div>

            <label>
              Subject
              <input
                type="text"
                name="subject"
                placeholder="What's this about?"
                minLength={3}
                maxLength={120}
                required
                value={formData.subject}
                onChange={(event) =>
                  setFormData({ ...formData, subject: event.target.value })
                }
              />
            </label>

            <label>
              Your message
              <textarea
                name="message"
                placeholder="Tell me a little about what you have in mind..."
                minLength={10}
                maxLength={3000}
                rows={6}
                required
                value={formData.message}
                onChange={(event) =>
                  setFormData({ ...formData, message: event.target.value })
                }
              />
            </label>

            <div className="contact-honeypot" aria-hidden="true">
              <label htmlFor="contact-website">
                Leave this field empty
              </label>
              <input
                id="contact-website"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={formData.website}
                onChange={(event) =>
                  setFormData({ ...formData, website: event.target.value })
                }
              />
            </div>

            <button
              className="contact-submit-button"
              type="submit"
              disabled={submissionStatus === 'loading'}
            >
              {submissionStatus === 'loading'
                ? 'Sending message...'
                : 'Send message'}
            </button>

            <p
              className={`contact-form-feedback ${submissionStatus}`}
              role="status"
              aria-live="polite"
            >
              {feedback}
            </p>
          </form>
        </div>

        <footer className="contact-footer">
          <p>Designed and built with curiosity.</p>
          <p>© {new Date().getFullYear()} Vhugala Nemukula</p>
        </footer>
      </div>
    </section>
  )
}

export default Contact
