import { Link } from 'react-router-dom'
import { Reveal } from './Layout'
import { engageActions } from '../data/content'

export function EngageSection() {
  return (
    <section className="engage-section">
      <div className="container">
        <Reveal className="section-head center">
          <span className="eyebrow">Next Step</span>
          <h2>How can we help you move forward?</h2>
          <p>Choose the best way to connect with AVANTCORE and start your transformation journey.</p>
        </Reveal>
        <div className="engage-grid">
          {engageActions.map((action) => (
            <Reveal key={action.id}>
              <Link to={action.href} className="engage-card">
                <h3>{action.title}</h3>
                <p>{action.desc}</p>
                <span className="engage-cta">
                  {action.cta}
                  <span className="engage-arrow" aria-hidden="true">
                    →
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
