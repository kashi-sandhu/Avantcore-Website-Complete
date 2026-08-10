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

  const featured = newsEvents.filter((n) => n.category === 'featured')
  const primary = featured[0]
  const secondary = featured[1]
  const visible = filter === 'all' ? newsEvents : newsEvents.filter((n) => n.category === filter)
  const active = lightbox !== null ? newsEvents[lightbox] : null

  const openItem = (id: number) => {
    const idx = newsEvents.findIndex((n) => n.id === id)
    if (idx >= 0) setLightbox(idx)
  }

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
        subtitle="Moments that define our culture, celebrations, and milestones."
        image={pageBanners.news}
      />

      {primary ? (
        <section className="section news-spotlight">
          <div className="container">
            <div className="news-spotlight-grid">
              <Reveal className="news-spotlight-copy">
                <span className="eyebrow">Spotlight</span>
                <h2>Inside AVANTCORE</h2>
                <p>
                  A look at the people, celebrations, and milestones behind our enterprise teams in
                  the UK and Pakistan.
                </p>
                <div className="news-spotlight-meta">
                  <span>{newsEvents.length} moments</span>
                  <span aria-hidden="true">·</span>
                  <span>Team · Culture · Growth</span>
                </div>
              </Reveal>

              <Reveal className="news-spotlight-media">
                <button type="button" className="news-hero-shot" onClick={() => openItem(primary.id)}>
                  <picture>
                    <source srcSet={primary.webp} type="image/webp" />
                    <img src={primary.src} alt={primary.title} />
                  </picture>
                  <span className="news-hero-shot-label">
                    <span className="news-chip">Featured</span>
                    <strong>{primary.title}</strong>
                    <em>{primary.location}</em>
                  </span>
                </button>

                {secondary ? (
                  <button
                    type="button"
                    className="news-hero-shot is-secondary"
                    onClick={() => openItem(secondary.id)}
                  >
                    <picture>
                      <source srcSet={secondary.webp} type="image/webp" />
                      <img src={secondary.src} alt={secondary.title} />
                    </picture>
                    <span className="news-hero-shot-label">
                      <span className="news-chip">Featured</span>
                      <strong>{secondary.title}</strong>
                      <em>{secondary.location}</em>
                    </span>
                  </button>
                ) : null}
              </Reveal>
            </div>
          </div>
        </section>
      ) : null}

      <section className="section section-mist news-gallery-section">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">Gallery</span>
            <h2>Our Moments</h2>
            <p>Filter the collection, then open any image fullscreen.</p>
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

          <div className="news-bento">
            {visible.map((item, i) => {
              const size =
                i % 7 === 0 ? 'is-wide' : i % 5 === 0 ? 'is-tall' : i % 11 === 0 ? 'is-large' : ''
              return (
                <Reveal key={item.id} className={`news-bento-item ${size}`.trim()}>
                  <button
                    type="button"
                    className="news-tile"
                    onClick={() => openItem(item.id)}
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
              )
            })}
          </div>
        </div>
      </section>

      <section className="section news-cta-section">
        <div className="container">
          <Reveal className="news-cta-band">
            <div>
              <span className="eyebrow">Connect</span>
              <h2>Be part of the next chapter</h2>
              <p>Partnerships, careers, and enterprise delivery — let’s build what comes next.</p>
            </div>
            <div className="news-cta-actions">
              <Link to="/contact" className="btn btn-amber">
                Get in Touch
              </Link>
              <Link to="/career" className="btn btn-ghost">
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
              {String(lightbox + 1).padStart(2, '0')} / {String(newsEvents.length).padStart(2, '0')}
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
