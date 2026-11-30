
import './App.css'
import HeroGlobe from './components/hero/HeroGlobe'

function App() {
  return (
    <main className="portfolio">
      {/* Navigation */}
      <nav className="navbar">
        <a href="#" className="logo">
          VN<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#journey">Journey</a>
          <a href="#projects">Projects</a>
          <a href="#knowledge">Knowledge</a>
        </div>

        <a href="#contact" className="nav-contact">
          Let's Connect <span>↗</span>
        </a>
      </nav>

      {/* Hero */}
      <section className="hero" id="about">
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

        
        <HeroGlobe />

      </section>

      {/* Future sections */}
      <section id="journey" className="placeholder-section">
        <p>01 / THE JOURNEY</p>
        <h2>My academic journey.</h2>
      </section>

      <section id="projects" className="placeholder-section">
        <p>02 / WHAT I BUILD</p>
        <h2>Ideas into experiences.</h2>
      </section>

      <section id="knowledge" className="placeholder-section">
        <p>03 / SHARING KNOWLEDGE</p>
        <h2>Learning never stops.</h2>
      </section>

      <section id="contact" className="placeholder-section">
        <p>04 / GET IN TOUCH</p>
        <h2>Let's build something meaningful.</h2>
      </section>
    </main>
  )
}

export default App
