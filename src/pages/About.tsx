import { Link } from 'react-router-dom'
import { PageHero, Reveal } from '../components/Layout'
import {
  aboutExpertiseImage,
  aboutImage,
  aboutMissionImage,
  aboutProfile,
  missionText,
  pageBanners,
  team,
  visionPillars,
} from '../data/content'

export default function About() {
  return (
    <>
      <PageHero
        title="About"
        accent="AvantCore"
        subtitle="Shaping the future of enterprise technology through innovation, excellence, and partnership"
        image={pageBanners.about}
      />

      <section className="section">
        <div className="container split">
          <Reveal className="split-media">
            <img src={aboutImage} alt="About AvantCore" />
          </Reveal>
          <Reveal className="split-copy">
            <span className="eyebrow">Our Company DNA</span>
            <h2>Company Profile</h2>
            <p>{aboutProfile}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section-mist">
        <div className="container split">
          <Reveal className="split-copy">
            <span className="eyebrow">Why AVANTCORE</span>
            <h2>Two Decades of Enterprise Expertise</h2>
            <p>
              AVANTCORE is a trusted technology partner to Fortune 500 enterprises and mid-market
              leaders. Our foundation is built on deep domain expertise and unwavering commitment to
              client success.
            </p>
            <p>
              From complex enterprise systems to cloud-native solutions, we deliver measurable
              business transformation through strategic thinking and technical excellence.
            </p>
          </Reveal>
          <Reveal className="split-media">
            <img src={aboutExpertiseImage} alt="Enterprise expertise" />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal className="split-media">
            <img src={aboutMissionImage} alt="Our Mission" />
          </Reveal>
          <Reveal className="split-copy">
            <span className="eyebrow">Purpose</span>
            <h2>Our Mission</h2>
            <p>{missionText}</p>
            <p>
              We empower enterprises to navigate digital transformation by architecting technology
              solutions that are secure, scalable, and strategically aligned with business
              objectives.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">Strategic Vision</span>
            <h2>Our Vision</h2>
            <p>
              We envision a world where enterprise technology is intuitive, adaptive, and built to
              unlock human potential at scale.
            </p>
          </Reveal>
          <div className="pillar-grid">
            {visionPillars.map((p) => (
              <Reveal key={p.title}>
                <article className="pillar">
                  <img src={p.image} alt={p.title} />
                  <div className="pad">
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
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
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/contact" className="btn btn-sky">
              Partner With Us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
