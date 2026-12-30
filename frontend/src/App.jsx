import { useEffect, useRef, useState } from 'react'
import brandSymbol from './assets/brand-symbol.png'
import './App.css'

const GITHUB_URL = 'https://github.com/Satyam-Sonawane'
const LINKEDIN_URL = 'https://linkedin.com/in/satyamsonawane589'
const EMAIL_URL = 'mailto:satyamsonawane06@gmail.com'

const skillGroups = [
  { title: 'Programming', number: '01', skills: ['C', 'C++', 'Java', 'JavaScript'] },
  { title: 'Frontend', number: '02', skills: ['HTML5', 'CSS3', 'React.js', 'Responsive Web Design'] },
  { title: 'Backend', number: '03', skills: ['Node.js', 'Express.js', 'REST APIs', 'Socket.IO'] },
  { title: 'Database', number: '04', skills: ['SQL', 'Microsoft SQL Server', 'MongoDB'] },
  { title: 'Core Computer Science', number: '05', skills: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Computer Networks'] },
  { title: 'Data Analytics', number: '06', skills: ['Microsoft Excel', 'Google Sheets', 'Python', 'Pandas', 'NumPy', 'Matplotlib', 'Microsoft Power BI'] },
  { title: 'IoT', number: '07', skills: ['ESP32', 'Smart IoT Systems'] },
]

const projects = [
  {
    title: 'Campus Commute',
    subtitle: 'Campus Carpooling Platform',
    domain: 'Full-Stack Web Development',
    category: 'In Progress',
    accent: 'blue',
    description: 'A student carpooling platform for ride creation, ride discovery, and booking requests.',
    features: [
      'Student registration and login with college email verification.',
      'Create, search, and manage rides.',
      'Booking requests and seat management.',
      'Student dashboard and ride management.',
      'Chat and notification functionality.',
      'Admin dashboard.',
    ],
    workflow: 'Students register and log in, create or search for available rides, send booking requests, manage their rides, and communicate with other students.',
    tags: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Twilio', 'Git', 'GitHub'],
  },
  {
    title: 'Student ERP',
    subtitle: 'Academic Management Platform',
    domain: 'Full-Stack Development & Database Management',
    category: 'Collaborative Team Project',
    accent: 'mint',
    description: 'A student ERP system designed to manage academic activities and streamline institutional processes.',
    contribution: [
      'Examination and marks management.',
      'Student marks record management.',
      'Grade management.',
      'SGPA and CGPA calculations.',
      'Report card generation.',
    ],
    workflow: 'The frontend provides interfaces for examination-related operations, the backend handles requests and business logic, and Microsoft SQL Server stores academic records.',
    tags: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'Microsoft SQL Server', 'SSMS', 'Postman', 'Git', 'GitHub'],
  },
  {
    title: 'ChronoSync',
    subtitle: 'Smart IoT Task Scheduling Clock',
    domain: 'Internet of Things & Embedded Systems',
    category: 'January 2026 - June 2026',
    accent: 'violet',
    description: 'An ESP32-based smart clock designed to display real-time information and provide reminders for scheduled tasks and daily activities.',
    features: [
      'Real-time clock functionality.',
      'Scheduled task and reminder management.',
      'LCD and digital display for time and task information.',
      'Buzzer notifications for scheduled activities.',
      'Web interface for remote task management.',
    ],
    workflow: 'The ESP32 acts as the main controller. The RTC module provides accurate time, and the controller checks scheduled activities to trigger visual and audio reminders. The web interface allows users to manage tasks remotely.',
    tags: ['ESP32', 'DS1307 RTC', '16x2 I2C LCD', 'TM1637 Display', 'Buzzer', 'Push Button'],
  },
  {
    title: 'Personal Portfolio',
    subtitle: 'Full-Stack Developer Portfolio',
    domain: 'Full-Stack Web Development',
    category: 'Cognevance Technologies Internship',
    accent: 'portfolio',
    description: 'A personal portfolio website developed during a Full Stack Web Developer Internship at Cognevance Technologies.',
    features: [
      'Responsive and interactive user interface.',
      'Interactive animations.',
      'Technical skills, education, experience, projects, achievements, and certifications sections.',
      'Fully functional contact form.',
      'MongoDB-backed contact form submissions.',
    ],
    workflow: 'The React.js frontend presents portfolio information and interactive experiences. The Express.js and Node.js backend handles contact submissions, while MongoDB stores the submitted information.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    liveUrl: 'https://cognevance-portfolio-sage.vercel.app/',
    githubUrl: 'https://github.com/Satyam-Sonawane/cognevance_responsive_portfolio',
  },
]

const experience = [
  {
    period: 'Data Analyst Internship',
    role: 'Data Analyst Intern',
    company: 'Bluestock Fintech',
    location: 'Remote',
    overview: 'Worked as a Data Analyst Intern in a fintech environment, gaining practical experience in data analysis with datasets primarily related to the stock market.',
    responsibilities: [
      'Cleaned, sorted, organized, and prepared datasets for analysis.',
      'Worked with stock market-related datasets.',
      'Used Excel and Google Sheets for data handling and analysis.',
      'Used SQL and Python for assigned data analysis tasks.',
      'Created charts, reports, and dashboards to present analytical findings.',
      'Completed assigned tasks involving data processing and interpretation.',
    ],
    learning: [
      'Practical understanding of data analysis workflows.',
      'Experience handling and organizing datasets.',
      'Improved analytical and problem-solving skills.',
      'Exposure to fintech and stock market data.',
    ],
    tags: ['Excel', 'Google Sheets', 'SQL', 'Python'],
  },
  {
    period: 'Full Stack Development Internship',
    role: 'Full Stack Web Developer Intern',
    company: 'Cognevance Technologies',
    location: 'Remote',
    overview: 'Worked on full-stack web development and developed a personal portfolio website, applying frontend, backend, and database concepts.',
    responsibilities: [
      'Developed a responsive personal portfolio using React.js.',
      'Designed sections for skills, education, experience, projects, achievements, and certifications.',
      'Implemented interactive animations and responsive UI elements.',
      'Developed backend functionality using Node.js and Express.js.',
      'Integrated MongoDB for database management.',
      'Implemented a functional contact form with backend and database integration.',
    ],
    learning: [
      'Practical experience in full-stack web development.',
      'Understanding of frontend and backend integration.',
      'Experience with database connectivity and API functionality.',
      'Improved responsive web design and application development skills.',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    liveUrl: 'https://cognevance-portfolio-sage.vercel.app/',
    githubUrl: 'https://github.com/Satyam-Sonawane/cognevance_responsive_portfolio',
  },
]

const education = [
  { level: 'B.Tech', name: 'Electronics and Telecommunication Engineering', school: 'Pune Institute of Computer Technology', date: 'July 2024 - Present', score: 'CGPA 7.87/10', place: 'Pune' },
  { level: 'HSC', name: 'Higher Secondary Education', school: 'Aadarsh Secondary & Higher Secondary Vidyalaya', date: 'June 2022 - March 2024', score: '87.67%', place: 'Nashik' },
  { level: 'SSC', name: 'Secondary Education', school: 'Adarsha Madhyamik Vidyalaya', date: 'June 2021 - June 2022', score: '93.80%', place: 'Nashik' },
]

const certifications = [
  'Data Structures & Algorithms (C++), PW Skills',
  'Full-Stack Web Development, Apna College',
  'Design, Technology and Innovation, NPTEL',
  'Complete Guide for Campus Interviews, NPTEL',
]

const achievements = [
  'Member, 451 Alliance, S&P Global',
  'International-Level Technical Event Participant - Impetus & Concepts',
  'First Rank in HSC Marathi Examination - Nashik Divisional Board',
]

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const API_BASE_URL = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? 'http://localhost:5000' : '')
).replace(/\/+$/, '')

function ArrowIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function GithubIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.59 2 12.24c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.2-3.37-1.2-.46-1.19-1.12-1.51-1.12-1.51-.91-.64.07-.63.07-.63 1.01.08 1.54 1.06 1.54 1.06.9 1.57 2.35 1.12 2.92.85.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 7.2c.85 0 1.69.12 2.49.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.26 10.26 0 0 0 22 12.24C22 6.59 17.52 2 12 2Z" /></svg>
}

function LinkedinIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.36V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.26 2.37 4.26 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" /></svg>
}

function SectionHeading({ number, eyebrow, title, accent }) {
  return (
    <div className="section-heading reveal">
      <p className="eyebrow"><span>{number}</span>{eyebrow}</p>
      <h2>{title} {accent && <em>{accent}</em>}</h2>
    </div>
  )
}

function ProjectPreview({ project }) {
  return (
    <div className={`project-preview project-preview-${project.accent}`} aria-label={`Concept illustration for ${project.title}. This is a mock visual, not a screenshot.`}>
      <div className="preview-status"><span /> CONCEPT PREVIEW</div>
      {project.accent === 'blue' && (
        <div className="campus-ui">
          <div className="mini-nav"><b>campus<span>go</span></b><i /></div>
          <div className="mini-map">
            <span className="road road-a" /><span className="road road-b" /><span className="road road-c" />
            <span className="route-dot route-start" /><span className="route-dot route-end" />
          </div>
          <div className="ride-pill"><span>AK</span><div><b>Ride to campus</b><small>Leaving in 12 min</small></div><strong>2 seats</strong></div>
        </div>
      )}
      {project.accent === 'mint' && (
        <div className="erp-ui">
          <aside><b>S.</b><span /><span /><span /></aside>
          <main><div className="erp-top">MONDAY <i /></div><h4>Good morning, Alex</h4><div className="erp-stats"><b>92<small>%</small><span>Attendance</span></b><b>06<span>Courses</span></b></div><div className="erp-row"><span>10:30</span><i /><b>Human Computer Interaction<small>Room 204</small></b></div></main>
        </div>
      )}
      {project.accent === 'violet' && (
        <div className="chrono-ui">
          <div className="clock-face"><span className="clock-hour" /><span className="clock-minute" /><i /></div>
          <div className="task-stack"><span><i /> Algorithm practice</span><span><i /> Project update</span><span><i /> IoT lab</span></div>
          <div className="esp-chip">ESP32</div>
        </div>
      )}
      {project.accent === 'portfolio' && (
        <div className="portfolio-ui">
          <div className="portfolio-browser">
            <div className="browser-bar"><span /><span /><span /></div>
            <div className="browser-content">
              <div className="browser-copy"><span>Hi, I&apos;m</span><b>Satyam<br />Sonawane</b><i /></div>
              <div className="browser-art"><span>SS</span></div>
            </div>
          </div>
          <div className="portfolio-stack"><span>React</span><span>API</span><span>MongoDB</span></div>
        </div>
      )}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [projectIndex, setProjectIndex] = useState(0)
  const [selectedProject, setSelectedProject] = useState(null)
  const [formNotice, setFormNotice] = useState('')
  const [formNoticeType, setFormNoticeType] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const touchStart = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))

    const handleScroll = () => setShowTop(window.scrollY > 700)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    if (!selectedProject) return undefined
    const closeOnEscape = (event) => event.key === 'Escape' && setSelectedProject(null)
    document.addEventListener('keydown', closeOnEscape)
    document.body.classList.add('modal-open')
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.classList.remove('modal-open')
    }
  }, [selectedProject])

  const closeMenu = () => setMenuOpen(false)
  const moveProject = (direction) => setProjectIndex((current) => (current + direction + projects.length) % projects.length)

  async function submitContact(event) {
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
        throw new Error(typeof result?.message === 'string' && result.message ? result.message : 'Your message could not be sent. Please try again.')
      }
      if (result?.success !== true || typeof result.message !== 'string' || !result.message.trim()) {
        throw new Error('The server returned an unexpected response. Please try again.')
      }
      form.reset()
      setFormNoticeType('success')
      setFormNotice('Thanks for reaching out. Your message has been sent successfully.')
    } catch (error) {
      setFormNoticeType('error')
      setFormNotice(error instanceof TypeError ? 'Unable to connect to the server. Please try again in a moment.' : error instanceof Error ? error.message : 'Something went wrong while sending your message. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Satyam Sonawane, home"><img src={brandSymbol} alt="" /></a>
        <button className={`menu-toggle ${menuOpen ? 'is-open' : ''}`} type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}><span /><span /></button>
        <nav className={`primary-navigation ${menuOpen ? 'is-open' : ''}`} id="primary-navigation" aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#experience" onClick={closeMenu}>Journey</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let&apos;s talk <ArrowIcon size={16} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="cloud cloud-one" /><div className="cloud cloud-two" /><div className="cloud cloud-three" />
          <div className="hero-copy">
            <p className="hello-line"><span>Hi, I&apos;m</span><b>Satyam Sonawane</b></p>
            <h1>Building ideas into <em>interactive digital experiences.</em></h1>
            <p className="hero-role">Aspiring Software Development Engineer <span>|</span> SDE Intern</p>
            <p className="hero-description">I&apos;m an aspiring Software Development Engineer with a foundation in DSA, OOP, and software development. I enjoy building practical software solutions, exploring full-stack development, and solving real-world problems.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore My Work <ArrowIcon /></a>
              <a className="button button-secondary" href="#about">About Me</a>
              <a className="button button-text" href="#contact">Contact Me</a>
            </div>
            <div className="hero-links">
              <a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
              <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
              <a className="resume-link" href="/resume.pdf" download>Download Resume <ArrowIcon size={15} /></a>
            </div>
          </div>
          <div className="hero-art" aria-label="Creative developer illustration">
            <div className="orbit orbit-large" /><div className="orbit orbit-small" />
            <div className="portrait-frame">
              <div className="portrait-halo" />
              <img
                src="/satyam-sonawane.jpg"
                alt="Satyam Sonawane, aspiring software development engineer"
                width="1024"
                height="1365"
                fetchPriority="high"
              />
              <div className="portrait-caption"><span>SS</span><b>Developer<br />&amp; problem solver</b></div>
            </div>
            <div className="floating-chip chip-one"><span>✦</span> Ideas in motion</div>
            <div className="floating-chip chip-two"><span>{'{ }'}</span> Always learning</div>
            <div className="paper-plane"><span>›</span></div>
          </div>
        </section>

        <div className="ticker" aria-label="Areas of interest">
          <div className="ticker-track">
            {[0, 1].map((copy) => <div className="ticker-group" key={copy} aria-hidden={copy === 1}><span>Full-stack development</span><i>✦</i><span>Data structures</span><i>✦</i><span>Problem solving</span><i>✦</i><span>Smart systems</span><i>✦</i></div>)}
          </div>
        </div>

        <section className="about section-wrap section-spacing" id="about">
          <SectionHeading number="01" eyebrow="A little about me" title="Curious by nature," accent="building with purpose." />
          <div className="about-story reveal">
            <p className="about-lead">I&apos;m an Electronics and Telecommunication Engineering student shaping a path in software engineering.</p>
            <p>I&apos;m interested in full-stack development, problem-solving, and IoT. I enjoy understanding how systems work, turning requirements into practical interfaces, and learning from each build.</p>
            <a className="inline-link" href="#experience">Explore my journey <ArrowIcon size={16} /></a>
          </div>
          <div className="education-rail reveal">
            {education.map((item) => (
              <article className="education-card" key={item.level}>
                <div className="education-level">{item.level}</div>
                <div><span>{item.date}</span><h3>{item.name}</h3><p>{item.school}</p><div className="education-meta"><b>{item.score}</b><i>{item.place}</i></div></div>
              </article>
            ))}
          </div>
        </section>

        <section className="skills section-wrap section-spacing" id="skills">
          <SectionHeading number="02" eyebrow="Technical toolkit" title="Tools for making," accent="things real." />
          <div className="skill-grid reveal">
            {skillGroups.map((group) => (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-head"><span>{group.number}</span><h3>{group.title}</h3></div>
                <div className="skill-badges">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section-wrap section-spacing" id="projects">
          <div className="projects-heading reveal">
            <SectionHeading number="03" eyebrow="Selected projects" title="Ideas, meet" accent="execution." />
            <div className="carousel-controls">
              <button type="button" onClick={() => moveProject(-1)} aria-label="Previous project">←</button>
              <span><b>{String(projectIndex + 1).padStart(2, '0')}</b> / {String(projects.length).padStart(2, '0')}</span>
              <button type="button" onClick={() => moveProject(1)} aria-label="Next project">→</button>
            </div>
          </div>
          <div className="project-carousel reveal" onTouchStart={(event) => { touchStart.current = event.changedTouches[0].clientX }} onTouchEnd={(event) => { if (touchStart.current !== null) { const distance = touchStart.current - event.changedTouches[0].clientX; if (Math.abs(distance) > 50) moveProject(distance > 0 ? 1 : -1) } }}>
            {projects.map((project, index) => (
              <article className={`project-card ${index === projectIndex ? 'is-active' : ''}`} key={project.title} aria-hidden={index !== projectIndex}>
                <ProjectPreview project={project} />
                <div className="project-info">
                  <div className="project-meta">
                    <p>{project.domain}</p>
                    <span className={project.category === 'In Progress' ? 'status-progress' : ''}>{project.category}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <h4>{project.subtitle}</h4>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <div className="project-actions">
                    {project.liveUrl && <a className="project-link-button" href={project.liveUrl} target="_blank" rel="noreferrer">Visit Live Website <ArrowIcon size={15} /></a>}
                    {project.githubUrl && <a className="project-link-button project-link-secondary" href={project.githubUrl} target="_blank" rel="noreferrer"><GithubIcon /> GitHub Repository</a>}
                    <button className="project-details" type="button" onClick={() => setSelectedProject(project)}>View details <ArrowIcon size={16} /></button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="experience section-wrap section-spacing" id="experience">
          <SectionHeading number="04" eyebrow="Experience" title="Learning in," accent="the real world." />
          <div className="timeline reveal">
            {experience.map((item, index) => (
              <article className="timeline-item" key={item.role}>
                <div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span></div>
                <div className="timeline-date">{item.period}</div>
                <div className="timeline-card">
                  <h3>{item.role}</h3>
                  <p className="company">{item.company} <span>{item.location}</span></p>
                  <p className="experience-overview">{item.overview}</p>
                  <h4>Responsibilities</h4>
                  <ul>{item.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}</ul>
                  <h4>Key Learning Outcomes</h4>
                  <ul>{item.learning.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul>
                  <div className="project-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  {item.liveUrl && (
                    <div className="experience-actions">
                      <a className="project-link-button" href={item.liveUrl} target="_blank" rel="noreferrer">Visit Live Website <ArrowIcon size={15} /></a>
                      <a className="project-link-button project-link-secondary" href={item.githubUrl} target="_blank" rel="noreferrer"><GithubIcon /> View GitHub Repository</a>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="credentials section-wrap section-spacing" id="credentials">
          <SectionHeading number="05" eyebrow="Recognition & learning" title="Milestones along" accent="the way." />
          <div className="credential-grid reveal">
            <article className="achievement-card">
              <p className="credential-kicker">Achievements</p>
              {achievements.map((achievement, index) => <div className="credential-row" key={achievement}><span>{String(index + 1).padStart(2, '0')}</span><p>{achievement}</p></div>)}
            </article>
            <article className="certification-card">
              <p className="credential-kicker">Certifications</p>
              {certifications.map((certification, index) => <div className="credential-row" key={certification}><span>{String(index + 1).padStart(2, '0')}</span><p>{certification}</p></div>)}
            </article>
          </div>
        </section>

        <section className="contact section-wrap section-spacing" id="contact">
          <div className="contact-copy reveal">
            <SectionHeading number="06" eyebrow="Get in touch" title="Let&apos;s create" accent="something useful." />
            <p>Have an opportunity, a project idea, or just want to talk about software? My inbox is open.</p>
            <a className="email-link" href={EMAIL_URL}>{'satyamsonawane06@gmail.com'} <ArrowIcon size={16} /></a>
          </div>
          <form className="contact-form reveal" onSubmit={submitContact} noValidate>
            <label htmlFor="contact-name">Your name</label>
            <input id="contact-name" name="name" type="text" placeholder="How should I call you?" autoComplete="name" required />
            <label htmlFor="contact-email">Email address</label>
            <input id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
            <label htmlFor="contact-message">What&apos;s on your mind?</label>
            <textarea id="contact-message" name="message" rows="4" placeholder="Tell me a little about it..." required />
            <button className="button button-primary submit-button" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending...' : <>Send a message <ArrowIcon /></>}</button>
            <p className={`form-notice ${formNoticeType === 'error' ? 'is-error' : ''}`} aria-live={formNoticeType === 'error' ? 'assertive' : 'polite'}>{formNotice}</p>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner section-wrap">
          <a className="brand" href="#home" aria-label="Back to top"><img src={brandSymbol} alt="" /></a>
          <p>Built with curiosity and clean code.</p>
          <nav aria-label="Footer navigation"><a href="#about">About</a><a href="#projects">Projects</a><a href="#contact">Contact</a></nav>
          <div className="footer-social"><a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a><a href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a></div>
          <span className="copyright">© {new Date().getFullYear()} Satyam Sonawane</span>
        </div>
      </footer>

      {showTop && <button className="back-to-top" type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>}

      {selectedProject && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setSelectedProject(null)}>
          <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
            <button className="modal-close" type="button" aria-label="Close project details" onClick={() => setSelectedProject(null)}>×</button>
            <p className="modal-kicker">{selectedProject.domain}</p>
            <h2 id="project-modal-title">{selectedProject.title}</h2>
            <h3>{selectedProject.subtitle}</h3>
            <p>{selectedProject.description}</p>
            {selectedProject.contribution && <><h4>My Contribution</h4><ul>{selectedProject.contribution.map((item) => <li key={item}>{item}</li>)}</ul></>}
            {selectedProject.features && <><h4>Key Features</h4><ul>{selectedProject.features.map((item) => <li key={item}>{item}</li>)}</ul></>}
            {selectedProject.workflow && <><h4>Workflow</h4><p>{selectedProject.workflow}</p></>}
            <div className="project-tags">{selectedProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            {(selectedProject.liveUrl || selectedProject.githubUrl) && (
              <div className="experience-actions">
                {selectedProject.liveUrl && <a className="project-link-button" href={selectedProject.liveUrl} target="_blank" rel="noreferrer">Visit Live Website <ArrowIcon size={15} /></a>}
                {selectedProject.githubUrl && <a className="project-link-button project-link-secondary" href={selectedProject.githubUrl} target="_blank" rel="noreferrer"><GithubIcon /> GitHub Repository</a>}
              </div>
            )}
            {selectedProject.accent !== 'portfolio' && <p className="mock-note">Concept preview is an original visual illustration, not a real project screenshot.</p>}
          </section>
        </div>
      )}
    </div>
  )
}

export default App
