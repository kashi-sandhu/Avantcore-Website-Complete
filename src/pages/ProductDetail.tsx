import { Link, Navigate, useParams } from 'react-router-dom'
import { PageHero, Reveal } from '../components/Layout'
import { productById, products } from '../data/content'

export default function ProductDetail() {
  const { productId } = useParams()
  const product = productId ? productById[productId] : undefined

  if (!product) {
    return <Navigate to="/products" replace />
  }

  return (
    <>
      <PageHero title={product.title} subtitle={product.desc} />

      <section className="section">
        <div className="container split">
          <Reveal className="split-media">
            <img src={product.image} alt={product.title} />
          </Reveal>
          <Reveal className="split-copy">
            <span className="eyebrow">Product Overview</span>
            <h2>{product.title}</h2>
            <p>{product.desc}</p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link to="/contact?intent=consultation" className="btn btn-amber">
                Free Consultation
              </Link>
              <Link to="/products" className="btn btn-dark">
                All Products
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-mist">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">More Products</span>
            <h2>Explore the AVANTCORE suite</h2>
          </Reveal>
          <div className="detail-grid three">
            {products
              .filter((p) => p.id !== product.id)
              .slice(0, 3)
              .map((p) => (
                <Reveal key={p.id}>
                  <Link to={p.link} className="detail-card">
                    <div className="detail-card-media">
                      <img src={p.image} alt={p.title} />
                    </div>
                    <div className="pad">
                      <h3>{p.title}</h3>
                      <p>{p.desc}</p>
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
