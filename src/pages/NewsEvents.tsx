import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHero, Reveal } from '../components/Layout'
import { newsEvents, newsFilters, pageBanners, type NewsCategory } from '../data/content'

const categoryLabel: Record<Exclude<NewsCategory, 'all'>, string> = {
  featured: 'Featured',
  event: 'Event',
  news: 'News',
  milestone: 'Milestone',
}

export default function NewsEvents() {
  const [filter, setFilter] = useState<NewsCategory>('all')
  const [lightbox, setLightbox] = useState<number | null>(null)

  const featured = newsEvents.find((n) => n.category === 'featured')
  const visible = filter === 'all' ? newsEvents : newsEvents.filter((n) => n.category === filter)
  const active = lightbox !== null ? newsEvents[lightbox] : null

  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowLeft') {
        setLightbox((i) => (i === null ? i : (i - 1 + newsEvents.length) % newsEvents.length))
      }
      if (e.key === 'ArrowRight') {
        setLightbox((i) => (i === null ? i : (i + 1) % newsEvents.length))
      }
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [lightbox])

  return (
    <>
      <PageHero
        title="News &"
        accent="Events"
        subtitle="Stay updated with our latest news, events, and company celebrations."
        image={pageBanners.news}
      />

      {featured ? (
        <section className="section news-featured-section">
          <div className="container">
            <Reveal className="section-head">
              <span className="eyebrow">Spotlight</span>
              <h2>Featured Moment</h2>
              <p>A highlight from AVANTCORE Technologies.</p>
            </Reveal>
            <Reveal>
              <button
                type="button"
                className="news-featured"
                onClick={() => setLightbox(newsEvents.findIndex((n) => n.id === featured.id))}
              >
                <picture>
                  <source srcSet={featured.webp} type="image/webp" />
                  <img src={featured.src} alt={featured.title} />
                </picture>
                <div className="news-featured-veil">
                  <span className="news-chip">Featured</span>
                  <h3>{featured.title}</h3>
                  <p>{featured.location}</p>
                </div>
              </button>
            </Reveal>
          </div>
        </section>
      ) : null}

      <section className="section section-mist news-gallery-section">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">Gallery</span>
            <h2>Our Moments</h2>
            <p>Click any image to view full screen. Use arrow keys or buttons to browse.</p>
          </Reveal>

          <div className="news-filters" role="tablist" aria-label="News categories">
            {newsFilters.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                className={filter === f.id ? 'is-active' : ''}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="news-grid">
            {visible.map((item) => (
              <Reveal key={item.id}>
                <button
                  type="button"
                  className="news-tile"
                  onClick={() => setLightbox(newsEvents.findIndex((n) => n.id === item.id))}
                  aria-label={`Open ${item.title}`}
                >
                  <picture>
                    <source srcSet={item.webp} type="image/webp" />
                    <img src={item.src} alt={item.title} loading="lazy" />
                  </picture>
                  <span className="news-tile-veil">
                    <span className="news-chip">
                      {categoryLabel[item.category as Exclude<NewsCategory, 'all'>] || item.category}
                    </span>
                    <strong>{item.title}</strong>
                    <em>{item.location}</em>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container news-cta">
          <Reveal>
            <span className="eyebrow">Connect</span>
            <h2>Want to be part of the story?</h2>
            <p>Talk to our team about partnerships, careers, or your next enterprise project.</p>
            <div className="hero-actions" style={{ justifyContent: 'center' }}>
              <Link to="/contact" className="btn btn-amber">
                Get in Touch
              </Link>
              <Link to="/career" className="btn btn-dark">
                View Careers
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {active && lightbox !== null ? (
        <div
          className="news-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onClick={() => setLightbox(null)}
        >
          <button type="button" className="news-lb-close" aria-label="Close" onClick={() => setLightbox(null)}>
            ×
          </button>
          <button
            type="button"
            className="news-lb-nav is-prev"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation()
              setLightbox((i) => (i === null ? i : (i - 1 + newsEvents.length) % newsEvents.length))
            }}
          >
            ‹
          </button>
          <button
            type="button"
            className="news-lb-nav is-next"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation()
              setLightbox((i) => (i === null ? i : (i + 1) % newsEvents.length))
            }}
          >
            ›
          </button>
          <div className="news-lb-stage" onClick={(e) => e.stopPropagation()}>
            <p className="news-lb-count">
              {lightbox + 1} / {newsEvents.length}
            </p>
            <picture>
              <source srcSet={active.webp} type="image/webp" />
              <img src={active.src} alt={active.title} />
            </picture>
            <div className="news-lb-caption">
              <strong>{active.title}</strong>
              <span>{active.location}</span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
