import React from 'react'
import Header from './components/Header'
import About from './components/About'
import SkillsList from './components/SkillsList'
import Contact from './components/Contact'
import './App.css'

function App() {
  const skills = [
    { name: 'HTML5', percentage: 95 },
    { name: 'CSS3', percentage: 90 },
    { name: 'JavaScript', percentage: 85 },
    { name: 'ReactJS', percentage: 88 },
    { name: 'Node.js', percentage: 75 },
    { name: 'Git', percentage: 80 },
    { name: 'Responsive Design', percentage: 92 },
    { name: 'UI/UX Design', percentage: 78 }
  ]

  return (
    <div className="App">
      <Header />
      <main>
        <section id="home" className="hero-section">
          <div className="hero-background">
            <div className="floating-shape shape-1"></div>
            <div className="floating-shape shape-2"></div>
            <div className="floating-shape shape-3"></div>
            <div className="floating-shape shape-4"></div>
            <div className="gradient-orb orb-1"></div>
            <div className="gradient-orb orb-2"></div>
          </div>
          <div className="hero-content">
            <div className="hero-badge">
              <span>✨ Full Stack Developer</span>
            </div>
            <h1 className="hero-title">
              <span className="title-line">I'M RASOOL</span>
              <span className="title-main">A Creative Developer</span>
            </h1>
            <p className="hero-subtitle">
              I craft beautiful, functional, and user-friendly web experiences
              that bring ideas to life through code and design.
            </p>
            <div className="hero-buttons">
              <a
                href="#contact"
                className="cta-button primary"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                <span>Get In Touch</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a
                href="#skills"
                className="cta-button secondary"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                <span>View My Work</span>
              </a>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">50+</div>
                <div className="stat-label">Projects</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">3+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">100%</div>
                <div className="stat-label">Satisfaction</div>
              </div>
            </div>
          </div>
          <div className="scroll-indicator">
            <div className="scroll-mouse">
              <div className="scroll-wheel"></div>
            </div>
            <span>Scroll Down</span>
          </div>
        </section>

        <About />

        <section id="skills" className="skills-section">
          <div className="container">
            <h2 className="section-title">My Skills</h2>
            <SkillsList skills={skills} />
          </div>
        </section>

        <Contact />
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 My Portfolio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App

