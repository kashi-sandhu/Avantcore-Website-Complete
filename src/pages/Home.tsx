import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/Layout'
import {
  aboutImage,
  aboutProfile,
  clients,
  heroSlides,
  services,
  solutions,
  team,
  techPartners,
  testimonials,
} from '../data/content'

export default function Home() {
  const [slide, setSlide] = useState(0)
  const [quote, setQuote] = useState(0)
  const current = heroSlides[slide]

  useEffect(() => {
    const id = window.setInterval(() => {
      setSlide((s) => (s + 1) % heroSlides.length)
    }, 6500)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    const id = window.setInterval(() => {
      setQuote((q) => (q + 1) % testimonials.length)
    }, 7000)
    return () => window.clearInterval(id)
  }, [])

  const t = testimonials[quote]

  return (
    <>
      <section className="hero">
        <div className="hero-bg">
          {heroSlides.map((s, i) => (
            <div
              key={s.backgroundImage}
              className={`hero-slide${i === slide ? ' is-active' : ''}`}
              aria-hidden={i !== slide}
            >
              <img src={s.backgroundImage} alt={s.title} />
            </div>
          ))}
          <div className="hero-veil" />
        </div>
        <div className="hero-content">
          <div className="hero-text" key={slide}>
            <p className="hero-subtitle">{current.subtitle}</p>
            <h1 className="hero-title">{current.title}</h1>
            <p className="hero-desc">{current.description}</p>
            <div className="hero-actions">
              <Link to={current.link} className="btn btn-amber">
                {current.buttonText}
                <span aria-hidden="true">→</span>
              </Link>
              <Link to="/contact" className="btn btn-ghost">
                Partner With Us
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
        <div className="hero-dots" role="tablist" aria-label="Hero slides">
          {heroSlides.map((s, i) => (
            <button
              key={s.title}
              type="button"
              className={i === slide ? 'active' : ''}
              aria-label={`Show ${s.title}`}
              onClick={() => setSlide(i)}
            />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal className="split-media">
            <img src={aboutImage} alt="About AVANTCORE Technologies" />
          </Reveal>
          <Reveal className="split-copy">
            <span className="eyebrow">About AVANTCORE</span>
            <h2>Company Profile</h2>
            <p>{aboutProfile}</p>
            <Link to="/about" className="btn btn-dark">
              About Our Company
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section-mist solutions-section">
        <div className="container-wide">
          <Reveal className="section-head center">
            <span className="eyebrow">Business Solutions</span>
            <h2>Comprehensive technology solutions for enterprise growth</h2>
            <p>Elevate your experience with enterprise-grade solutions.</p>
          </Reveal>
          <div className="offer-grid solutions">
            {solutions.map((item) => (
              <Reveal key={item.label}>
                <Link to={item.link} className="offer-item">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <div className="offer-body">
                    <span className="offer-label">{item.label}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                    <span className="offer-cta">
                      Explore
                      <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">Our Services</span>
            <h2>Comprehensive IT services and technology solutions</h2>
            <p>
              Comprehensive technology solutions designed to streamline your operations, enhance
              efficiency, and accelerate growth.
            </p>
          </Reveal>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {services.map((item) => (
              <Reveal key={item.title}>
                <div className="service-row">
                  <img src={item.image} alt={item.title} />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                  <Link to={item.link} className="btn btn-amber">
                    Explore Services
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">Trusted Partners</span>
            <h2>Technology Partners</h2>
            <p>Built on industry-leading platforms trusted by enterprises worldwide</p>
          </Reveal>
          <div className="marquee-wrap">
            <div className="marquee">
              {[...techPartners, ...techPartners].map((logo, i) => (
                <div className="logo-chip" key={`${logo.alt}-${i}`}>
                  <img src={logo.src} alt={logo.alt} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-mist">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">Partner Success</span>
            <h2>Why Leading Businesses Choose AVANTCORE</h2>
            <p>Trusted partnerships with leading organizations driving digital transformation</p>
          </Reveal>
          <div className="client-grid">
            {clients.map((c) => (
              <Reveal key={c.alt}>
                <div className="client-card">
                  <img src={c.src} alt={c.alt} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section testimonials-section">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">Client Voices</span>
            <h2>What Our Clients Say</h2>
            <p>Trusted by enterprises who rely on AVANTCORE to run critical operations</p>
          </Reveal>
          <Reveal>
            <div className="testimonials-wrap">
              <div className="testimonials-shell">
                <button
                  type="button"
                  className="testimonials-side-btn is-prev"
                  aria-label="Previous testimonial"
                  onClick={() => setQuote((q) => (q - 1 + testimonials.length) % testimonials.length)}
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                    <path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                <div className="testimonials-stage">
                  <div className="testimonials-meta">
                    <span className="testimonials-mark" aria-hidden="true">
                      “
                    </span>
                    <span className="testimonials-index">
                      {String(quote + 1).padStart(2, '0')}
                      <span> / {String(testimonials.length).padStart(2, '0')}</span>
                    </span>
                  </div>

                  <div className="testimonials-body">
                    <blockquote key={quote} className="testimonials-quote">
                      {t.text}
                    </blockquote>
                  </div>

                  <div className="testimonials-footer">
                    <div className="testimonials-person" key={`person-${quote}`}>
                      <img src={t.image} alt={t.name} />
                      <div>
                        <strong>{t.name}</strong>
                        <span>
                          {t.designation}
                          <em aria-hidden="true">·</em>
                          {t.company}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="testimonials-side-btn is-next"
                  aria-label="Next testimonial"
                  onClick={() => setQuote((q) => (q + 1) % testimonials.length)}
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                    <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>

              <div className="testimonials-dots" role="tablist" aria-label="Testimonial slides">
                {testimonials.map((item, i) => (
                  <button
                    key={item.name}
                    type="button"
                    role="tab"
                    aria-label={`Show testimonial from ${item.name}`}
                    aria-selected={i === quote}
                    className={i === quote ? 'is-active' : undefined}
                    onClick={() => setQuote(i)}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-mist team-section">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">Our Team</span>
            <h2>Meet Our Professional Team</h2>
            <p>Experts dedicated to delivering exceptional results</p>
          </Reveal>
          <div className="team-grid">
            {team.map((m) => (
              <Reveal key={m.name}>
                <article className="team-card">
                  <div className="team-photo">
                    <img src={m.img} alt={m.name} />
                  </div>
                  <div className="team-body">
                    <h3>{m.name}</h3>
                    <p>{m.title}</p>
                    <div className="team-divider" aria-hidden="true" />
                    <a
                      href={m.linkedin}
                      className="team-linkedin"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
                        <path
                          fill="currentColor"
                          d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.26 2.37 4.26 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.23 0z"
                        />
                      </svg>
                      LinkedIn Profile
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="cta-band">
              <div>
                <h2>Ready to Transform Your Business?</h2>
                <p>
                  Let AvantCore Technologies help you achieve your goals with our innovative
                  solutions and expert team.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Link to="/contact" className="btn btn-amber">
                  Get Started Today
                </Link>
                <Link to="/services" className="btn btn-ghost">
                  Explore Services
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
