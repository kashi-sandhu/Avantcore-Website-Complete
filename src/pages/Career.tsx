import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { PageHero, Reveal } from '../components/Layout'
import { careerJobs, img, pageBanners } from '../data/content'

const steps = [
  {
    title: 'Application',
    image: img('career/hire-v2-apply.jpg'),
    desc: 'Submit your profile and portfolio for review.',
  },
  {
    title: 'Screening',
    image: img('career/hire-v2-screen.jpg'),
    desc: 'Our recruitment team reviews skills and experience.',
  },
  {
    title: 'Assessment',
    image: img('career/hire-v2-assess.jpg'),
    desc: 'Technical or role-based assessment with the hiring team.',
  },
  {
    title: 'Offer',
    image: img('career/hire-v2-offer.jpg'),
    desc: 'Successful candidates receive an offer to join AvantCore.',
  },
]

export default function Career() {
  const { jobId } = useParams()
  const activeJob = jobId ? careerJobs.find((j) => j.id === jobId) : undefined

  useEffect(() => {
    if (!activeJob) return
    const el = document.getElementById(activeJob.id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [activeJob])

  if (jobId && !activeJob) {
    return <Navigate to="/career" replace />
  }

  return (
    <>
      <PageHero
        title={activeJob ? activeJob.title : "Find out what you're capable of at"}
        accent={activeJob ? undefined : 'Avantcore Technologies'}
        subtitle={
          activeJob
            ? `Full-time opening · Skills: ${activeJob.skills.join(', ')}. Apply now and join AVANTCORE Technologies.`
            : 'Explore careers and grow with a team building enterprise technology for global organizations.'
        }
        image={pageBanners.career}
      />

      <section className="section">
        <div className="container split">
          <Reveal className="split-media">
            <img src={img('career/career.jpg')} alt="Careers at AvantCore" />
          </Reveal>
          <Reveal className="split-copy">
            <span className="eyebrow">Join the Team</span>
            <h2>Build the future with AVANTCORE</h2>
            <p>
              We empower our team to drive innovation, deliver excellence, and create lasting impact
              for clients across US, UK, KSA & Pakistan.
            </p>
            <Link to="/contact" className="btn btn-sky">
              Explore Careers
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section-mist hire-section">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">Hiring Journey</span>
            <h2>How we hire</h2>
            <p>A clear, structured process from application to offer.</p>
          </Reveal>
          <div className="hire-grid">
            {steps.map((s, i) => (
              <Reveal key={s.title}>
                <article className="hire-card">
                  <div className="hire-media">
                    <span className="hire-index" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <img src={s.image} alt={s.title} />
                  </div>
                  <div className="hire-body">
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-mist jobs-section">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">Open Roles</span>
            <h2>Current Openings</h2>
            <p>Join us and be part of the future of enterprise technology.</p>
          </Reveal>
          <div className="job-list">
            {careerJobs.map((job, i) => (
              <Reveal key={job.id}>
                <article
                  className={`job-item${activeJob?.id === job.id ? ' is-active-job' : ''}`}
                  id={job.id}
                >
                  <div className="job-index" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div className="job-main">
                    <div className="job-title-row">
                      <h3>
                        <Link to={`/career/${job.id}`}>{job.title}</Link>
                      </h3>
                      <span className="job-type">{job.type}</span>
                    </div>
                    <div className="job-skills">
                      {job.skills.map((sk) => (
                        <span className="job-skill" key={sk}>
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Link to={`/contact?intent=consultation&role=${encodeURIComponent(job.title)}`} className="job-apply">
                    Apply Now
                    <span aria-hidden="true">→</span>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
