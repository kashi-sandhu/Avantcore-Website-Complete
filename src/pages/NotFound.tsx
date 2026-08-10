import { Link } from 'react-router-dom'
import { PageHero } from '../components/Layout'

export default function NotFound() {
  return (
    <>
      <PageHero
        title="Page not found"
        subtitle="The page you’re looking for doesn’t exist or may have moved. Head back to explore AVANTCORE services and products."
      />
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <p style={{ color: 'var(--muted)', marginBottom: '1.5rem' }}>
            Error 404 — please check the URL or use one of the links below.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn-amber">
              Go Home
            </Link>
            <Link to="/services" className="btn btn-dark">
              Services
            </Link>
            <Link to="/contact" className="btn btn-dark">
              Contact
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
