import { useEffect, useRef, useState } from 'react'
import './App.css'

const apps = [
  {
    initials: 'CC',
    name: 'Care Compass',
    description: 'Client care plans, visit notes and medications',
    tone: 'blue',
  },
  {
    initials: 'WC',
    name: 'Wound Care Hub',
    description: 'Wound assessments, photos and supply orders',
    tone: 'coral',
  },
  {
    initials: 'MS',
    name: 'My Schedule',
    description: "Today's house calls, routes and mileage",
    tone: 'green',
  },
]

const visits = [
  { time: '9:00 AM', title: 'Wound care follow-up', area: 'North district', initials: 'WC' },
  { time: '11:30 AM', title: 'Medication review', area: 'East district', initials: 'MR' },
  { time: '2:00 PM', title: 'New client assessment', area: 'North district', initials: 'NC' },
]

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CalendarIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" stroke="currentColor" strokeWidth="1.7" />
      <path d="M7.5 3.5v3M16.5 3.5v3M4 9h16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M8 12.5h2M14 12.5h2M8 16h2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function AppCard({ app, onOpen }) {
  return (
    <article className="app-card">
      <div className={`app-mark app-mark--${app.tone}`} aria-hidden="true">
        {app.initials}
      </div>
      <div className="app-copy">
        <h3>{app.name}</h3>
        <p>{app.description}</p>
      </div>
      <button className="app-open" type="button" onClick={() => onOpen(app.name)}>
        Open <ArrowIcon />
      </button>
    </article>
  )
}

function App() {
  const [showPastReminders, setShowPastReminders] = useState(false)
  const [showFullReminder, setShowFullReminder] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimeout = useRef(0)

  useEffect(() => () => window.clearTimeout(toastTimeout.current), [])

  function showNotice(message) {
    setToast(message)
    window.clearTimeout(toastTimeout.current)
    toastTimeout.current = window.setTimeout(() => setToast(''), 4000)
  }

  function openApp(appName) {
    showNotice(`${appName} will open in a new tab when its link is connected.`)
  }

  return (
    <div className="dashboard-shell">
      <header className="topbar">
        <a className="brand" href="#dashboard" aria-label="Team Connection Dashboard home">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="brand-name">Team Connection</span>
          <span className="brand-divider" aria-hidden="true" />
          <span className="brand-section">Dashboard</span>
        </a>
        <div className="team-context">
          <span className="team-avatar" aria-hidden="true">CH</span>
          <span className="team-name">Community House Calls Team</span>
          <span className="user-role">Team member</span>
        </div>
      </header>

      <main id="dashboard" className="dashboard-content">
        <section className="welcome-row" aria-labelledby="welcome-title">
          <div>
            <p className="eyebrow">MONDAY, JANUARY 4, 2027</p>
            <h1 id="welcome-title">Good morning</h1>
            <p className="welcome-subtitle">Here’s what’s happening with your team today.</p>
          </div>
          <div className="today-pill">
            <span className="today-dot" />
            Your Monday overview
          </div>
        </section>

        <div className="dashboard-grid">
          <section className="panel reminder-panel" aria-labelledby="reminder-title">
            <div className="panel-heading">
              <div>
                <p className="section-kicker">A NOTE FROM YOUR TEAM LEAD</p>
                <h2 id="reminder-title">Monthly reminder</h2>
              </div>
              <div className="calendar-badge" aria-hidden="true"><CalendarIcon /></div>
            </div>

            <div className="reminder-card">
              <div className="reminder-meta">
                <span className="month-tag">JANUARY 2027</span>
                <span className="meta-divider" aria-hidden="true" />
                <span>From your team lead</span>
              </div>
              <h3>Winter house calls: safety and charting</h3>
              <p className={`reminder-copy${showFullReminder ? ' reminder-copy--expanded' : ''}`}>
                Check road conditions before your first visit and keep the winter kit in your car. Upload wound photos to Wound Care Hub within 24 hours of each visit. Log your December mileage in My Schedule by Friday, January 8. Questions? Message me any time.
              </p>
              <button
                className="read-more"
                type="button"
                aria-expanded={showFullReminder}
                onClick={() => setShowFullReminder((expanded) => !expanded)}
              >
                {showFullReminder ? 'Read less' : 'Read more'} <span>· Jan 2027</span>
              </button>
              <div className="reminder-footer">
                <span className="posted-date"><span className="check-mark" aria-hidden="true">✓</span> Posted Jan 1, 2027</span>
                <button
                  className="text-button"
                  type="button"
                  aria-expanded={showPastReminders}
                  onClick={() => setShowPastReminders((visible) => !visible)}
                >
                  {showPastReminders ? 'Hide past reminders' : 'View past reminders'}
                  <ArrowIcon />
                </button>
              </div>
            </div>

            {showPastReminders && (
              <div className="past-reminder">
                <div className="past-reminder-date">DECEMBER 2026 <span>Posted Dec 1</span></div>
                <h3>Year-end visit notes</h3>
                <p>Please complete and submit your visit notes before the holiday break. Thank you for all your care this year.</p>
              </div>
            )}
          </section>

          <section className="panel apps-panel" aria-labelledby="apps-title">
            <div className="panel-heading">
              <div>
                <p className="section-kicker">YOUR TEAM TOOLS</p>
                <h2 id="apps-title">Your apps</h2>
              </div>
              <span className="app-count">03</span>
            </div>
            <div className="app-list">
              {apps.map((app) => <AppCard key={app.name} app={app} onOpen={openApp} />)}
            </div>
            <p className="apps-help">
              Need help with an app?{' '}
              <button type="button" onClick={() => showNotice('IT service desk contact details are not configured in this prototype.')}>
                Contact the IT service desk
              </button>.
            </p>
          </section>

          <section className="panel visits-panel" aria-labelledby="visits-title">
            <div className="panel-heading visits-heading">
              <div>
                <p className="section-kicker">FROM MY SCHEDULE</p>
                <h2 id="visits-title">Today’s house calls</h2>
              </div>
              <button className="schedule-date" type="button" onClick={() => openApp('My Schedule')}>
                <CalendarIcon />
                Jan 4
                <ArrowIcon />
              </button>
            </div>
            <div className="visit-list">
              {visits.map((visit) => (
                <article className="visit-row" key={visit.time}>
                  <time className="visit-time"><ClockIcon />{visit.time}</time>
                  <span className="visit-avatar" aria-hidden="true">{visit.initials}</span>
                  <div className="visit-details">
                    <h3>{visit.title}</h3>
                    <p>{visit.area}</p>
                  </div>
                  <span className="visit-status" aria-label="Scheduled" />
                </article>
              ))}
            </div>
            <button className="schedule-link" type="button" onClick={() => openApp('My Schedule')}>
              Open My Schedule <ArrowIcon />
            </button>
          </section>
        </div>

        <footer className="page-footer">
          <span>Community House Calls Team</span>
          <span className="footer-separator" aria-hidden="true">·</span>
          <span>Here for each other, wherever the day takes us.</span>
        </footer>
      </main>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <span className="toast-icon" aria-hidden="true">i</span>
          {toast}
          <button type="button" aria-label="Dismiss notification" onClick={() => setToast('')}>×</button>
        </div>
      )}
    </div>
  )
}

export default App
