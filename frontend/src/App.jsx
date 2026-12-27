import { useState } from 'react'
import './App.css'

const skillGroups = [
  {
    number: '01',
    title: 'Languages',
    skills: ['JavaScript', 'Python', 'Java', 'SQL'],
  },
  {
    number: '02',
    title: 'Frontend',
    skills: ['React', 'HTML & CSS', 'Responsive UI', 'Accessibility'],
  },
  {
    number: '03',
    title: 'Tools & backend',
    skills: ['Git & GitHub', 'Node.js', 'REST APIs', 'MySQL'],
  },
]

const projects = [
  {
    number: '01',
    name: 'Campus Commute',
    type: 'CAMPUS MOBILITY',
    description:
      'A simpler way for students to coordinate rides, find campus routes, and make the daily commute a little more connected.',
    tags: ['React', 'Node.js', 'Maps API'],
    variant: 'commute',
  },
  {
    number: '02',
    name: 'Student ERP System',
    type: 'EDUCATION PLATFORM',
    description:
      'A student-first academic portal for keeping timetables, attendance, and course information together in one clear place.',
    tags: ['React', 'REST API', 'MySQL'],
    variant: 'erp',
  },
]

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const API_BASE_URL = (
  import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:5000' : '')
).replace(/\/+$/, '')

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

function ProjectPreview({ variant }) {
  if (variant === 'commute') {
    return (
      <div className="project-preview commute-preview" aria-hidden="true">
        <div className="preview-topbar">
          <span className="preview-brand"><span className="brand-dot" /> campus<span>go</span></span>
          <span className="preview-avatar">S</span>
        </div>
        <div className="map-canvas">
          <div className="map-road road-one" />
          <div className="map-road road-two" />
          <div className="map-road road-three" />
          <div className="map-route" />
          <span className="map-pin pin-start">●</span>
          <span className="map-pin pin-end">✦</span>
          <div className="ride-card">
            <span className="ride-avatar">AK</span>
            <span className="ride-details"><b>Ride to campus</b><small>Leaving in 12 min · 2 seats</small></span>
            <span className="ride-price">$2</span>
          </div>
        </div>
        <div className="preview-caption"><span>YOUR CAMPUS, CONNECTED</span><span>↗</span></div>
      </div>
    )
  }

  return (
    <div className="project-preview erp-preview" aria-hidden="true">
      <div className="erp-sidebar">
        <span className="erp-logo">S<span>.</span></span>
        <span className="erp-side-icon active">⌂</span>
        <span className="erp-side-icon">▦</span>
        <span className="erp-side-icon">◷</span>
        <span className="erp-side-icon">⚙</span>
      </div>
      <div className="erp-main">
        <div className="erp-heading"><span>MONDAY, OCTOBER 21, 2024</span><span className="erp-bell">◌</span></div>
        <h3>Good morning, Alex <span>✦</span></h3>
        <p className="erp-subtitle">Here&apos;s what&apos;s happening today.</p>
        <div className="erp-stats">
          <div><small>ATTENDANCE</small><b>92<span>%</span></b><i>↑ 4% this month</i></div>
          <div><small>COURSES</small><b>06</b><i>2 classes today</i></div>
        </div>
        <div className="erp-class"><span className="class-time">10:30</span><span className="class-marker" /><span><b>Human Computer Interaction</b><small>Room 204 · Dr. Williams</small></span><span className="class-arrow">↗</span></div>
      </div>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formNotice, setFormNotice] = useState('')
  const [formNoticeType, setFormNoticeType] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const contact = {
      name: String(formData.get('name') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      message: String(formData.get('message') ?? '').trim(),
    }

    if (!contact.name || !contact.email || !contact.message) {
      setFormNoticeType('error')
      setFormNotice('Please complete all fields before sending your message.')
      return
    }

    if (!emailPattern.test(contact.email)) {
      setFormNoticeType('error')
      setFormNotice('Please enter a valid email address.')
      return
    }

    setIsSubmitting(true)
    setFormNotice('')
    setFormNoticeType('')

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contact),
      })

      let result
      try {
        result = await response.json()
      } catch {
        throw new Error('The server returned an unexpected response. Please try again.')
      }

      if (!response.ok) {
        throw new Error(
          typeof result?.message === 'string' && result.message
            ? result.message
            : 'Your message could not be sent. Please try again.',
        )
      }

      if (
        result?.success !== true ||
        typeof result.message !== 'string' ||
        !result.message.trim()
      ) {
        throw new Error('The server returned an unexpected response. Please try again.')
      }

      form.reset()
      setFormNoticeType('success')
      setFormNotice('Thanks for reaching out. Your message has been sent successfully.')
    } catch (error) {
      setFormNoticeType('error')
      setFormNotice(
        error instanceof TypeError
          ? 'Unable to connect to the server. Please try again in a moment.'
          : error instanceof Error
            ? error.message
            : 'Something went wrong while sending your message. Please try again.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Satyam Sonawane, home">
          ss<span>.</span>
        </a>
        <button
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <nav
          className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let&apos;s talk <ArrowIcon diagonal />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span /> OPEN TO INTERNSHIP OPPORTUNITIES</div>
            <p className="eyebrow">B.TECH STUDENT · ASPIRING SOFTWARE DEVELOPER</p>
            <h1>Thoughtful code.<br /><span>Real-world impact.</span></h1>
            <p className="hero-description">
              Hey, I&apos;m Satyam — a developer in the making, turning curious
              ideas into useful, human-centered digital experiences.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowIcon /></a>
              <a className="button button-quiet" href="#contact">Get in touch <ArrowIcon diagonal /></a>
            </div>
            <div className="hero-meta">
              <span><span className="meta-line" /> BASED IN INDIA</span>
              <span>SCROLL TO EXPLORE <span className="scroll-arrow">↓</span></span>
            </div>
          </div>

          <div className="hero-art" aria-label="A playful illustration of a developer workspace">
            <div className="art-glow" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="art-spark spark-one">✳</div>
            <div className="art-spark spark-two">✦</div>
            <div className="code-window">
              <div className="window-bar"><span /><span /><span /><small>hello-world.jsx</small></div>
              <div className="code-lines">
                <span className="line-number">01</span><span><i>const</i> developer = {'{'}</span>
                <span className="line-number">02</span><span>&nbsp;&nbsp;curiosity: <b>&apos;always-on&apos;</b>,</span>
                <span className="line-number">03</span><span>&nbsp;&nbsp;build: <em>(ideas) =&gt; reality</em>,</span>
                <span className="line-number">04</span><span>&nbsp;&nbsp;coffee: <b>true</b>,</span>
                <span className="line-number">05</span><span>{'}'}</span>
                <span className="line-number">06</span><span className="code-cursor">▍</span>
              </div>
            </div>
            <div className="floating-note note-top"><span className="note-icon">✳</span><span>Always learning<small>one commit at a time</small></span></div>
            <div className="floating-note note-bottom"><span className="note-icon note-icon-green">↗</span><span>Currently building<small>things that matter</small></span></div>
            <div className="art-caption">CREATIVE THINKING, PRACTICAL BUILDING <span>✦</span></div>
          </div>
        </section>

        <div className="ticker" aria-label="Areas of interest">
          <div className="ticker-track">
            {[0, 1].map((copy) => (
              <span className="ticker-group" key={copy} aria-hidden={copy === 1}>
                <span>FRONTEND DEVELOPMENT</span><i>✳</i><span>PRODUCT THINKING</span><i>✳</i><span>CONTINUOUS LEARNING</span><i>✳</i><span>BUILDING FOR PEOPLE</span><i>✳</i>
              </span>
            ))}
          </div>
        </div>

        <section className="about section-wrap section-spacing" id="about">
          <div className="section-heading">
            <p className="eyebrow"><span>01</span> A LITTLE ABOUT ME</p>
            <h2>Building a foundation<br />for <span>what&apos;s next.</span></h2>
          </div>
          <div className="about-content">
            <p className="about-lead">
              I&apos;m a B.Tech student with a big interest in how thoughtful
              software can make everyday things work better.
            </p>
            <p className="body-copy">
              I enjoy the whole process: understanding a problem, shaping a
              clear experience, and bringing it to life with code. Right now,
              I&apos;m growing my skills in web development, working on projects
              that solve real student problems, and looking for opportunities
              to learn alongside a great team.
            </p>
            <a className="text-link" href="#contact">A bit more about my journey <ArrowIcon /></a>
          </div>
          <div className="about-note"><span>✳</span><span>GOOD SOFTWARE STARTS WITH<br />A LITTLE CURIOSITY.</span><span>— SS</span></div>
        </section>

        <section className="skills section-wrap section-spacing" id="skills">
          <div className="section-heading skills-heading">
            <p className="eyebrow"><span>02</span> MY TOOLKIT</p>
            <h2>Tools I use to<br /><span>make things happen.</span></h2>
            <p className="body-copy">A growing set of tools, technologies, and ways of thinking I bring to every project.</p>
          </div>
          <div className="skill-groups">
            {skillGroups.map((group) => (
              <article className="skill-group" key={group.number}>
                <div className="skill-group-heading"><span>{group.number}</span><h3>{group.title}</h3><span className="skill-plus">↗</span></div>
                <div className="skill-list">
                  {group.skills.map((skill) => <span className="skill-pill" key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section-wrap section-spacing" id="projects">
          <div className="projects-heading">
            <div className="section-heading">
              <p className="eyebrow"><span>03</span> SELECTED PROJECTS</p>
              <h2>Ideas, meet <span>execution.</span></h2>
            </div>
            <p className="body-copy">A couple of projects built around real needs and a belief that useful can still feel delightful.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.name}>
                <ProjectPreview variant={project.variant} />
                <div className="project-info">
                  <div className="project-title-line"><span className="project-number">{project.number} / {project.type}</span><a href="#contact" className="project-link" aria-label={`Ask me about ${project.name}`}><ArrowIcon diagonal /></a></div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact section-wrap section-spacing" id="contact">
          <div className="contact-intro">
            <p className="eyebrow"><span>04</span> GET IN TOUCH</p>
            <h2>Have a good one<br />in <span>mind?</span></h2>
            <p className="body-copy">I&apos;m always up for talking about interesting ideas, opportunities, or what we can build together.</p>
            <a className="contact-email" href="mailto:hello@example.com">hello@example.com <ArrowIcon diagonal /></a>
            <p className="email-note">Replace this placeholder with your preferred email.</p>
          </div>
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="contact-name">YOUR NAME</label>
            <input id="contact-name" name="name" type="text" placeholder="How should I call you?" autoComplete="name" required />
            <label htmlFor="contact-email">EMAIL ADDRESS</label>
            <input id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
            <label htmlFor="contact-message">WHAT&apos;S ON YOUR MIND?</label>
            <textarea id="contact-message" name="message" rows="4" placeholder="Tell me a little about it..." required />
            <button className="button button-primary submit-button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : <>Send a message <ArrowIcon /></>}
            </button>
            <p
              className={`form-notice${formNoticeType === 'error' ? ' is-error' : ''}`}
              aria-live={formNoticeType === 'error' ? 'assertive' : 'polite'}
            >
              {formNotice}
            </p>
          </form>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="wordmark footer-wordmark" href="#home" aria-label="Back to top">ss<span>.</span></a>
        <p>Made with curiosity <span>✳</span> and a little bit of code.</p>
        <div className="social-links">
          <a href="https://github.com/" target="_blank" rel="noreferrer">GITHUB <ArrowIcon diagonal /></a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LINKEDIN <ArrowIcon diagonal /></a>
        </div>
        <span className="copyright">© 2025 SATYAM SONAWANE</span>
      </footer>
    </div>
  )
}

export default App
