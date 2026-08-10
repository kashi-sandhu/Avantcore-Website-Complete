import { Link } from 'react-router-dom'
import { PageHero, Reveal } from '../components/Layout'
import { detailedServices, pageBanners, services } from '../data/content'

export default function Services() {
  return (
    <>
      <PageHero
        title="Our"
        accent="Services"
        subtitle="Comprehensive IT services and technology solutions designed to streamline your operations and accelerate growth."
        image={pageBanners.services}
      />

      <section className="section">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">What We Offer</span>
            <h2>Core Service Capabilities</h2>
            <p>From strategy to delivery, we partner with you to drive success.</p>
          </Reveal>
          <div className="detail-grid three">
            {services.map((s) => (
              <Reveal key={s.title}>
                <article className="detail-card">
                  <div className="detail-card-media">
                    <img src={s.image} alt={s.title} />
                  </div>
                  <div className="pad">
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-mist">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">Professional Services</span>
            <h2>How We Deliver</h2>
            <p>Building enterprise solutions that drive real business transformation</p>
          </Reveal>
          <div className="detail-grid">
            {detailedServices.map((s) => (
              <Reveal key={s.id}>
                <Link to={`/services/${s.id}`} className="detail-card">
                  <div className="detail-card-media">
                    <img src={s.image} alt={s.title} />
                  </div>
                  <div className="pad">
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/contact" className="btn btn-amber">
              Let&apos;s Architect Your Future
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
