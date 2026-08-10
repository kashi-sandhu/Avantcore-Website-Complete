import { Link } from 'react-router-dom'
import { PageHero, Reveal } from '../components/Layout'
import { pageBanners, products } from '../data/content'

export default function Products() {
  return (
    <>
      <PageHero
        title="Our"
        accent="Products"
        subtitle="Enterprise-ready AVANTCORE products for billing, inventory, CRM, workforce, ERP, intelligence, and digital growth."
        image={pageBanners.products}
      />

      <section className="section">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">Product Suite</span>
            <h2>AVANTCORE Business Products</h2>
            <p>Purpose-built platforms to streamline operations and accelerate growth.</p>
          </Reveal>
          <div className="detail-grid three">
            {products.map((p) => (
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
