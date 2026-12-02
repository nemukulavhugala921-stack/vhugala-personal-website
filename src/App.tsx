
import { useEffect, useState, lazy, Suspense } from 'react'
import './App.css'

const HeroGlobe = lazy(() => import('./components/hero/HeroGlobe'))
import AcademicJourney from './components/journey/AcademicJourney'
import Projects from './components/projects/Projects'
import Resume from './components/resume/Resume'
import Knowledge from './components/knowledge/Knowledge'
import Contact from './components/contact/Contact'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [globeReady, setGlobeReady] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
  const timer = window.setTimeout(() => {
    setGlobeReady(true)
  }, 1200)

  return () => window.clearTimeout(timer)
}, [])


useEffect(() => {
  const sections = document.querySelectorAll('section[id]')

  const observer = new IntersectionObserver(
    (entries) => {
      const visibleSections = entries
        .filter((entry) => entry.isIntersecting)
        .sort(
          (a, b) =>
            a.boundingClientRect.top - b.boundingClientRect.top
        )

      if (visibleSections.length > 0) {
        setActiveSection(visibleSections[0].target.id)
      }
    },
    {
      rootMargin: '-20% 0px -65% 0px',
      threshold: 0,
    }
  )

  sections.forEach((section) => observer.observe(section))

  return () => observer.disconnect()
}, [])


  return (
    <main className="portfolio">
      {/* Navigation */}
      <nav className="navbar" aria-label="Main navigation">
        <a href="#about" className="logo" onClick={closeMenu}>
          VN<span>.</span>
        </a>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>


<div
  id="primary-navigation"
  className={`nav-links ${menuOpen ? 'is-open' : ''}`}
>
  <a
    href="#about"
    onClick={closeMenu}
    className={activeSection === 'about' ? 'active' : ''}
  >
    About
  </a>

  <a
    href="#journey"
    onClick={closeMenu}
    className={activeSection === 'journey' ? 'active' : ''}
  >
    Journey
  </a>

  <a
    href="#projects"
    onClick={closeMenu}
    className={activeSection === 'projects' ? 'active' : ''}
  >
    Projects
  </a>

  <a
    href="#resume"
    onClick={closeMenu}
    className={activeSection === 'resume' ? 'active' : ''}
  >
    Resume
  </a>

  <a
    href="#knowledge"
    onClick={closeMenu}
    className={activeSection === 'knowledge' ? 'active' : ''}
  >
    Knowledge
  </a>

  <a
  href="#contact"
  onClick={closeMenu}
  className={`mobile-contact-link ${activeSection === 'contact' ? 'active' : ''}`}
>
  Let's Connect ↗
</a>
</div>

<a
  href="#contact"
  className={`nav-contact ${activeSection === 'contact' ? 'active' : ''}`}
>
  Let's Connect <span>↗</span>
</a>

 </nav>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot" />
            COMPUTER SCIENCE & ENGINEERING
          </div>

          <p className="eyebrow">HELLO, I'M</p>

          <h1>
            Vhugala
            <br />
            <span>Nemukula.</span>
          </h1>

          <p className="hero-description">
            I explore technology, engineer solutions and
            turn ideas into reality.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              Explore my work <span>↗</span>
            </a>

            <a href="#journey" className="secondary-button">
              My journey <span>↓</span>
            </a>
          </div>

          <div className="hero-location">
            <span>⌖</span> South Africa
            <span className="location-divider">/</span>
            University of Cape Town
          </div>
        </div>

        {globeReady ? (
  <Suspense
    fallback={
      <div className="globe-loading" aria-label="Loading 3D globe">
        Loading 3D experience...
      </div>
    }
  >
    <HeroGlobe />
  </Suspense>
) : (
  <div className="globe-loading" aria-hidden="true" />
)}
      </section>


      {/* About Section */}
      <section id="about" className="about-section">
        <div className="about-container">

          <div className="about-heading">
            <p className="section-label">01 / ABOUT ME</p>
            <h2>A little about me.</h2>
          </div>

          <div className="about-content">

            <div className="about-text">
              <h3>
                Curious by nature.
                <span> Engineer by mindset.</span>
              </h3>

              <p>
                I'm a third-year Computer Science and Computer Engineering
                student at the University of Cape Town, passionate about
                exploring technology and building solutions that solve
                meaningful problems.
              </p>

              <p>
                Beyond coding, I enjoy mentoring others, sharing the
                knowledge I have gained, and continuously learning new
                things.
              </p>

              <p>
                Outside the world of technology, you'll find me watching
                or playing football, or enjoying video games such as
                Football Manager 27 and eFootball 27.
              </p>
            </div>

            <div className="about-image-wrapper">
              <img
                src="/images/profile.jpeg"
                alt="Vhugala Nemukula at a formal event"
                className="about-image"
                loading="lazy"
              />

              <div className="image-caption">
                <span className="status-dot" />
                <span>BEYOND THE CODE</span>
              </div>
            </div>

          </div>

          <div className="about-details">

            <div className="about-detail">
              <span>EDUCATION</span>
              <h4>University of Cape Town</h4>
              <p>BSc Computer Science and Computer Engineering</p>
            </div>

            <div className="about-detail">
              <span>COMMUNITY</span>
              <h4>Mentoring & Tutoring</h4>
              <p>Supporting others through learning and leadership</p>
            </div>

            <div className="about-detail">
              <span>INTERESTS</span>
              <h4>Technology & Engineering</h4>
              <p>Building, experimenting and solving problems</p>
            </div>

            <div className="about-detail">
              <span>OUTSIDE TECHNOLOGY</span>
              <h4>Football & Gaming</h4>
              <p>Football, Football Manager and eFootball</p>
            </div>

          </div>

        </div>
      </section>

      <AcademicJourney />

      <Projects />
      <Resume />

      <Knowledge />

      <Contact />
    </main>
  )
}

export default App
