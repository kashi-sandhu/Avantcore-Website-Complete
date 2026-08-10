import { Link, Navigate, useParams } from 'react-router-dom'
import { PageHero, Reveal } from '../components/Layout'
import { detailedServices, serviceById } from '../data/content'

export default function ServiceDetail() {
  const { serviceId } = useParams()
  const service = serviceId ? serviceById[serviceId] : undefined

  if (!service) {
    return <Navigate to="/services" replace />
  }

  return (
    <>
      <PageHero title={service.title} subtitle={service.desc} />

      <section className="section">
        <div className="container split">
          <Reveal className="split-media">
            <img src={service.image} alt={service.title} />
          </Reveal>
          <Reveal className="split-copy">
            <span className="eyebrow">Service Detail</span>
            <h2>{service.title}</h2>
            <p>{service.desc}</p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-amber">
                Get in Touch
              </Link>
              <Link to="/services" className="btn btn-dark">
                Back to Services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-mist related-section">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">More Services</span>
            <h2>Explore related capabilities</h2>
          </Reveal>
          <div className="detail-grid three">
            {detailedServices
              .filter((s) => s.id !== service.id)
              .slice(0, 3)
              .map((s, i) => (
                <Reveal key={s.id}>
                  <Link to={`/services/${s.id}`} className="detail-card related-card">
                    <div className="detail-card-media">
                      <img src={s.image} alt={s.title} />
                      <span className="related-card-index" aria-hidden="true">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="related-card-overlay" aria-hidden="true">
                        <span>
                          Explore
                          <em>→</em>
                        </span>
                      </span>
                    </div>
                    <span className="related-card-line" aria-hidden="true" />
                    <div className="pad">
                      <h3>{s.title}</h3>
                      <p>{s.desc}</p>
                      <span className="detail-card-cta">
                        View service
                        <span className="detail-arrow" aria-hidden="true">
                          →
                        </span>
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
          </div>
        </div>
      </section>
    </>
  )
}
