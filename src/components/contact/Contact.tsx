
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
  const email = 'nemukulavhugala921@gmail.com'

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      alert('Email address copied!')
    } catch {
      window.location.href = `mailto:${email}`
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

            <a
              className="contact-email"
              href={`mailto:${email}`}
            >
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

        <footer className="contact-footer">
          <p>Designed and built with curiosity.</p>
          <p>© {new Date().getFullYear()} Vhugala Nemukula</p>
        </footer>
      </div>
    </section>
  )
}

export default Contact
