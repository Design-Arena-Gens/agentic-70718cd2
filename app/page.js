'use client'

import { useState, useEffect } from 'react'

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <main className="container">
      <div
        className="glow-cursor"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`
        }}
      />

      <div className="grid-background"></div>

      <header className="header">
        <nav className="nav">
          <div className="logo">AIWINER</div>
          <div className="nav-links">
            <a href="#features" className="nav-link">Features</a>
            <a href="#about" className="nav-link">About</a>
            <a href="#contact" className="nav-link">Contact</a>
          </div>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="gradient-text">AI</span>WINNER
          </h1>
          <p className="hero-subtitle">
            Elevating Intelligence to Unprecedented Heights
          </p>
          <p className="hero-description">
            Experience the convergence of artificial intelligence and human potential
            in a neo-futuristic ecosystem designed for tomorrow's challenges.
          </p>
          <div className="cta-buttons">
            <button className="btn-primary">
              <span>Get Started</span>
              <div className="btn-glow"></div>
            </button>
            <button className="btn-secondary">
              <span>Learn More</span>
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit-container">
            <div className="orbit orbit-1"></div>
            <div className="orbit orbit-2"></div>
            <div className="orbit orbit-3"></div>
            <div className="core-sphere"></div>
          </div>
        </div>
      </section>

      <section className="features" id="features">
        <h2 className="section-title">Core Capabilities</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Neural Processing</h3>
            <p>Advanced AI algorithms that adapt and evolve with unprecedented speed</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🧠</div>
            <h3>Deep Learning</h3>
            <p>Multi-layered intelligence networks for complex problem solving</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🌐</div>
            <h3>Global Integration</h3>
            <p>Seamlessly connected across all platforms and ecosystems</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔮</div>
            <h3>Predictive Analytics</h3>
            <p>Anticipate trends and outcomes with quantum-enhanced precision</p>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="stat-item">
          <div className="stat-number">99.9%</div>
          <div className="stat-label">Accuracy</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">10M+</div>
          <div className="stat-label">Users</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">24/7</div>
          <div className="stat-label">Support</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">150+</div>
          <div className="stat-label">Countries</div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="about-content">
          <h2 className="section-title">The Future is Now</h2>
          <p>
            AIWINER represents the pinnacle of artificial intelligence technology,
            merging cutting-edge machine learning with elegant, intuitive design.
            Our neo-futuristic platform empowers organizations to transcend
            traditional limitations and unlock new dimensions of possibility.
          </p>
          <div className="tech-stack">
            <div className="tech-badge">Neural Networks</div>
            <div className="tech-badge">Quantum Computing</div>
            <div className="tech-badge">Edge AI</div>
            <div className="tech-badge">Blockchain</div>
          </div>
        </div>
      </section>

      <footer className="footer" id="contact">
        <div className="footer-content">
          <div className="footer-section">
            <h3>AIWINER</h3>
            <p>Pioneering the future of intelligence</p>
          </div>
          <div className="footer-section">
            <h4>Connect</h4>
            <a href="#">Twitter</a>
            <a href="#">LinkedIn</a>
            <a href="#">GitHub</a>
          </div>
          <div className="footer-section">
            <h4>Resources</h4>
            <a href="#">Documentation</a>
            <a href="#">API</a>
            <a href="#">Support</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 AIWINER. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
