import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="app">
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-content">
          <div className="logo">KRAFTWORKS</div>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#work">Work</a>
            <a href="#contact" className="cta-button">Get Started</a>
          </div>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">Premium Web Development</div>
          <h1 className="hero-title">
            Craft Digital
            <span className="highlight"> Experiences</span>
            <br />
            That Convert
          </h1>
          <p className="hero-subtitle">
            We build exceptional websites for ambitious businesses in Connecticut and New York.
            Every pixel matters. Every interaction delights.
          </p>
          <div className="hero-cta">
            <a href="#contact" className="primary-button">Start Your Project</a>
            <a href="#work" className="secondary-button">View Our Work</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-card card-1"></div>
          <div className="floating-card card-2"></div>
          <div className="floating-card card-3"></div>
        </div>
      </section>

      <section id="services" className="services">
        <div className="section-header">
          <span className="section-label">What We Do</span>
          <h2 className="section-title">Services Built for Growth</h2>
        </div>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">🎨</div>
            <h3>Premium Design</h3>
            <p>Distinctive interfaces that capture attention and build trust. No generic templates.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">⚡</div>
            <h3>Modern Development</h3>
            <p>React, Node.js, and cutting-edge tech. Fast, scalable, and built to last.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">📈</div>
            <h3>Conversion Focus</h3>
            <p>Beautiful isn't enough. We optimize every element to drive results.</p>
          </div>
        </div>
      </section>

      <section id="work" className="work">
        <div className="section-header">
          <span className="section-label">Portfolio</span>
          <h2 className="section-title">Selected Work</h2>
        </div>
        <div className="work-grid">
          <div className="work-item">
            <div className="work-image placeholder-1"></div>
            <div className="work-info">
              <h3>Coming Soon</h3>
              <p>Premium business landing pages</p>
            </div>
          </div>
          <div className="work-item">
            <div className="work-image placeholder-2"></div>
            <div className="work-info">
              <h3>Coming Soon</h3>
              <p>E-commerce experiences</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="contact-content">
          <h2 className="contact-title">Ready to Build Something Exceptional?</h2>
          <p className="contact-subtitle">
            Let's discuss your project. We're based in Connecticut and serve businesses
            throughout the tri-state area.
          </p>
          <a href="mailto:hello@kraftworks.dev" className="contact-button">
            hello@kraftworks.dev
          </a>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="logo">KRAFTWORKS</div>
            <p>Premium web development for ambitious businesses.</p>
          </div>
          <div className="footer-links">
            <div className="footer-column">
              <h4>Services</h4>
              <a href="#services">Web Design</a>
              <a href="#services">Development</a>
              <a href="#services">Consulting</a>
            </div>
            <div className="footer-column">
              <h4>Company</h4>
              <a href="#work">Work</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Kraftworks. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
