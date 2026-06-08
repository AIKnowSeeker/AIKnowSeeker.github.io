import profilePhoto from './assets/profile.png'
import CursorEffect from './components/CursorEffect'
import Reveal from './components/Reveal'
import SkillsMarquee from './components/SkillsMarquee'
import WhatIBuild from './components/WhatIBuild'
import './App.css'

const LINKS = [
  {
    label: '1 732 533 8648',
    href: 'tel:+17325338648',
    icon: 'phone',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/cheruvupraveen',
    icon: 'linkedin',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/AIKnowSeeker',
    icon: 'github',
  },
]

function LinkIcon({ type }) {
  if (type === 'phone') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.3 0 .7-.2 1L6.6 10.8z" />
      </svg>
    )
  }

  if (type === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.25a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.5v-1.7c-2.78.62-3.37-1.36-3.37-1.36-.45-1.18-1.12-1.5-1.12-1.5-.92-.64.07-.63.07-.63 1.02.07 1.55 1.07 1.55 1.07.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.32.1-2.74 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0112 6.84c.85.004 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.48.1 2.74.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.07.36.32.68.94.68 1.9v2.82c0 .27.18.6.69.5A10.04 10.04 0 0022 12.26C22 6.58 17.52 2 12 2z" />
    </svg>
  )
}

function App() {
  return (
    <>
      <CursorEffect />

      <div className="ambient" aria-hidden="true">
        <span className="ambient-orb ambient-orb--1" />
        <span className="ambient-orb ambient-orb--2" />
        <span className="ambient-orb ambient-orb--3" />
      </div>

      <div className="portfolio">
        <header className="hero">
          <div className="hero-photo hero-enter" style={{ '--enter-delay': '0.1s' }}>
            <div className="photo-wrap">
              <img
                src={profilePhoto}
                alt="Praveen Cheruvu"
                className="photo"
                width={160}
                height={160}
              />
            </div>
          </div>
          <div className="hero-content">
            <p className="eyebrow hero-enter" style={{ '--enter-delay': '0.25s' }}>
              Portfolio
            </p>
            <h1 className="hero-enter" style={{ '--enter-delay': '0.38s' }}>
              Praveen Cheruvu
            </h1>
            <p className="role hero-enter" style={{ '--enter-delay': '0.52s' }}>
              Principal Software Engineer, AI/ML Architect
            </p>
            <nav className="contact-links" aria-label="Contact links">
              {LINKS.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hero-enter"
                  style={{ '--enter-delay': `${0.66 + index * 0.1}s` }}
                  target={link.icon === 'phone' ? undefined : '_blank'}
                  rel={link.icon === 'phone' ? undefined : 'noreferrer'}
                >
                  <LinkIcon type={link.icon} />
                  <span>{link.label}</span>
                </a>
              ))}
            </nav>
          </div>
        </header>

        <Reveal className="section skills-section" delay={0.05} as="section">
          <div className="section-head">
            <h2>Skills</h2>
            <p>AI, data science, engineering, and cloud.</p>
          </div>
          <SkillsMarquee />
        </Reveal>

        <WhatIBuild />

        <Reveal className="footer" delay={0.1} as="footer">
          <p>© 2024 Praveen Cheruvu</p>
        </Reveal>
      </div>
    </>
  )
}

export default App
