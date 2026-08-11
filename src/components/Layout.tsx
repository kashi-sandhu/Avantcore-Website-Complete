import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { company, nav } from '../data/content'

export function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [closedMega, setClosedMega] = useState<string | null>(null)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    setOpen(false)
    setClosedMega(null)
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur()
    }
  }, [location.pathname])

  const closeMega = (label: string) => {
    setClosedMega(label)
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur()
    }
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <header className={`site-header ${solid ? 'is-solid' : 'is-top'}`}>
        <div className="container-wide header-inner">
          <Link to="/" className="brand" onClick={() => setOpen(false)}>
            <img src={company.logo} alt={company.fullName} />
          </Link>

          <nav className="nav-desktop" aria-label="Primary">
            {nav.map((item) => (
              <div
                className={`nav-item${closedMega === item.label ? ' is-closed' : ''}`}
                key={item.label}
                onMouseLeave={() => {
                  if (closedMega === item.label) setClosedMega(null)
                }}
              >
                <NavLink
                  to={item.href}
                  className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
                  onClick={() => {
                    if (item.columns) closeMega(item.label)
                  }}
                >
                  {item.label}
                  {item.columns ? <span className="nav-caret" /> : null}
                </NavLink>
                {item.columns ? (
                  <div
                    className={`mega${item.featured ? ' mega-featured' : ''}${
                      item.columns.length <= 2 ? ' mega-compact' : ''
                    }`}
                  >
                    <div className="mega-panel">
                      {item.featured ? (
                        <Link
                          to={item.featured.href}
                          className="mega-feature"
                          onClick={() => closeMega(item.label)}
                        >
                          <div className="mega-feature-media">
                            <img src={item.featured.image} alt={item.featured.title} />
                          </div>
                          <div className="mega-feature-body">
                            <h3>{item.featured.title}</h3>
                            <p>{item.featured.description}</p>
                            <span className="mega-feature-link">Learn More →</span>
                          </div>
                        </Link>
                      ) : null}
                      <div
                        className={`mega-cols mega-cols-${item.columns.length}${
                          item.columns.length === 1 ? ' mega-cols-one' : ''
                        }`}
                      >
                        {item.columns.map((col) => (
                          <div className="mega-col" key={col.title}>
                            <h4>{col.title}</h4>
                            {col.items.map((link) => (
                              <Link
                                key={link.label}
                                to={link.href}
                                onClick={() => closeMega(item.label)}
                              >
                                {link.label}
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            ))}
            <NavLink
              to="/career"
              className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
            >
              Career
            </NavLink>
            <NavLink
              to="/news-events"
              className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
            >
              News &amp; Events
            </NavLink>
          </nav>

          <div className="header-cta">
            <Link to="/contact" className="btn btn-amber">
              Get in Touch
            </Link>
          </div>

          <button
            className="menu-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </header>

      <nav className={`mobile-nav${open ? ' open' : ''}`} aria-label="Mobile">
        {nav.map((item) =>
          item.columns ? (
            <details key={item.label}>
              <summary>{item.label}</summary>
              <Link to={item.href} onClick={() => setOpen(false)}>
                Overview
              </Link>
              {item.columns.flatMap((col) =>
                col.items.map((link) => (
                  <Link key={link.label} to={link.href} onClick={() => setOpen(false)}>
                    {link.label}
                  </Link>
                )),
              )}
            </details>
          ) : (
            <Link key={item.label} to={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ),
        )}
        <Link to="/career" onClick={() => setOpen(false)}>
          Career
        </Link>
        <Link to="/news-events" onClick={() => setOpen(false)}>
          News &amp; Events
        </Link>
        <Link to="/contact" onClick={() => setOpen(false)}>
          Get in Touch
        </Link>
      </nav>
    </>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src={company.logo} alt={company.fullName} />
          <h3>Our Mission</h3>
          <p>
            We strive to empower businesses with cutting-edge tools and strategies, driving them
            towards unparalleled success in the digital landscape. Through relentless innovation and
            a commitment to excellence, we aim to shape the future of technology.
          </p>
          <div className="socials">
            <a href={company.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              in
            </a>
            <a href={company.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              f
            </a>
            <a
              href={`https://wa.me/${company.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              wa
            </a>
          </div>
        </div>

        <div>
          <h3>Company</h3>
          <ul>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/about">Leadership</Link>
            </li>
            <li>
              <Link to="/career">Career</Link>
            </li>
            <li>
              <Link to="/news-events">News &amp; Events</Link>
            </li>
            <li>
              <Link to="/products">Products</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3>Explore</h3>
          <ul>
            <li>
              <Link to="/services">Services</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>
          {company.addresses.map((a) => (
            <p key={a.label} style={{ marginBottom: '0.75rem' }}>
              <strong style={{ display: 'block', marginBottom: '0.2rem', color: '#fff' }}>{a.label}</strong>
              {a.lines}
            </p>
          ))}
          {company.phones.map((p) => (
            <p key={p}>
              <a href={`tel:${p.replace(/[^\d+]/g, '')}`}>{p}</a>
            </p>
          ))}
          <p>
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </p>
        </div>
      </div>
    </footer>
  )
}

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const [ref, setRef] = useState<HTMLDivElement | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (!ref) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true)
      },
      { threshold: 0.16, rootMargin: '0px 0px -40px 0px' },
    )
    obs.observe(ref)
    return () => obs.disconnect()
  }, [ref])

  return (
    <div ref={setRef} className={`reveal${inView ? ' in' : ''} ${className}`.trim()}>
      {children}
    </div>
  )
}

export function PageHero({
  title,
  accent,
  subtitle,
  image,
}: {
  title: string
  accent?: string
  subtitle: string
  image?: string
}) {
  const heading = accent ? `${title} ${accent}` : title
  return (
    <section className={`page-hero${image ? ' has-image' : ''}`} aria-label={heading}>
      {image ? (
        <div className="page-hero-bg">
          <img src={image} alt="" role="presentation" />
          <div className="page-hero-veil" aria-hidden="true" />
        </div>
      ) : null}
      <div className="container page-hero-content">
        <h1>
          {title}
          {accent ? (
            <>
              {' '}
              <span>{accent}</span>
            </>
          ) : null}
        </h1>
        <p>{subtitle}</p>
      </div>
    </section>
  )
}
