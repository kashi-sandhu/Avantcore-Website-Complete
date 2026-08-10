import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageHero, Reveal } from '../components/Layout'
import { company, contactServices, pageBanners } from '../data/content'

type FormState = {
  fullName: string
  email: string
  phone: string
  service: string
  message: string
}

type Errors = Partial<Record<keyof FormState | 'submit', string>>

const intentCopy: Record<string, { title: string; message: string; service?: string }> = {
  consultation: {
    title: 'Free Consultation',
    message: 'I would like to book a free consultation with AVANTCORE.',
    service: 'Other',
  },
  proposal: {
    title: 'Request Proposal',
    message: 'Please share a tailored proposal based on our requirements.',
    service: 'Other',
  },
  marketing: {
    title: 'Contact Marketing Team',
    message: 'I would like to connect with the AVANTCORE marketing team.',
    service: 'Other',
  },
}

const initial: FormState = {
  fullName: '',
  email: '',
  phone: '',
  service: '',
  message: '',
}

export default function Contact() {
  const [searchParams] = useSearchParams()
  const intent = searchParams.get('intent') || ''
  const [form, setForm] = useState<FormState>(initial)
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [serviceOpen, setServiceOpen] = useState(false)
  const [serviceDropUp, setServiceDropUp] = useState(false)
  const serviceListId = useId()
  const serviceWrapRef = useRef<HTMLDivElement>(null)

  const updateServicePlacement = () => {
    const el = serviceWrapRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const menuMax = 280
    const gap = 12
    const spaceBelow = window.innerHeight - rect.bottom - gap
    const spaceAbove = rect.top - gap
    setServiceDropUp(spaceBelow < menuMax && spaceAbove > spaceBelow)
  }

  useEffect(() => {
    const preset = intentCopy[intent]
    if (!preset) return
    setForm((f) => ({
      ...f,
      service: preset.service || f.service,
      message: f.message || preset.message,
    }))
  }, [intent])

  useEffect(() => {
    if (!serviceOpen) return
    updateServicePlacement()
    const onPointerDown = (e: MouseEvent) => {
      if (!serviceWrapRef.current?.contains(e.target as Node)) setServiceOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setServiceOpen(false)
    }
    const onReposition = () => updateServicePlacement()
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onReposition)
    window.addEventListener('scroll', onReposition, true)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onReposition)
      window.removeEventListener('scroll', onReposition, true)
    }
  }, [serviceOpen])

  const toggleServiceOpen = () => {
    if (serviceOpen) {
      setServiceOpen(false)
      setServiceDropUp(false)
      return
    }
    updateServicePlacement()
    setServiceOpen(true)
  }

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name as keyof FormState]) {
      setErrors((er) => ({ ...er, [name]: '' }))
    }
  }

  const setService = (service: string) => {
    setForm((f) => ({ ...f, service }))
    setServiceOpen(false)
    if (errors.service) setErrors((er) => ({ ...er, service: '' }))
  }

  const validate = () => {
    const next: Errors = {}
    if (!form.fullName.trim()) next.fullName = 'Full name is required'
    else if (form.fullName.trim().length < 2) next.fullName = 'Full name must be at least 2 characters'
    if (!form.email.trim()) next.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = 'Please enter a valid email address'
    if (form.phone && !/^[+]?\d[\d\s\-()]*$/.test(form.phone))
      next.phone = 'Please enter a valid phone number'
    if (!form.service) next.service = 'Please select a service'
    if (!form.message.trim()) next.message = 'Message is required'
    else if (form.message.trim().length < 10) next.message = 'Message must be at least 10 characters'
    return next
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const next = validate()
    if (Object.keys(next).length) {
      setErrors(next)
      return
    }

    setSending(true)
    setErrors({})
    setSent(false)

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${company.formInbox}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim() || 'Not provided',
          service: form.service,
          message: form.message.trim(),
          _subject: `AVANTCORE Contact — ${form.service}`,
          _template: 'table',
          _captcha: 'false',
        }),
      })

      const data = (await res.json().catch(() => null)) as { success?: string | boolean; message?: string } | null
      if (!res.ok || data?.success === 'false' || data?.success === false) {
        throw new Error(data?.message || 'Unable to send message right now.')
      }

      setSent(true)
      setForm(initial)
      setErrors({})
    } catch {
      setErrors({
        submit: 'Message could not be sent. Please try again or email us directly.',
      })
    } finally {
      setSending(false)
    }
  }

  const heroTitle = intentCopy[intent]?.title || 'Contact'
  const heroAccent = intentCopy[intent] ? undefined : 'Us'
  const heroSubtitle = intentCopy[intent]
    ? 'Tell us a bit about your needs and our team will get back to you shortly.'
    : 'Ready to transform your business? Get in touch with our experts to discuss your technology needs and discover how we can help you achieve your goals.'

  return (
    <>
      <PageHero title={heroTitle} accent={heroAccent} subtitle={heroSubtitle} image={pageBanners.contact} />

      <section className="section">
        <div className="container contact-grid">
          <Reveal>
            <div className="contact-form">
              <h2 style={{ marginBottom: '1rem' }}>
                Send us a <span style={{ color: 'var(--amber-deep)' }}>Message</span>
              </h2>
              {sent ? (
                <div className="success">Thank you! Your message has been sent successfully.</div>
              ) : null}
              {errors.submit ? <div className="error form-submit-error">{errors.submit}</div> : null}
              <form onSubmit={onSubmit} noValidate>
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="fullName">Full Name *</label>
                    <input
                      id="fullName"
                      name="fullName"
                      value={form.fullName}
                      onChange={onChange}
                      placeholder="Your full name"
                    />
                    {errors.fullName ? <div className="error">{errors.fullName}</div> : null}
                  </div>
                  <div className="field">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={onChange}
                      placeholder="you@company.com"
                    />
                    {errors.email ? <div className="error">{errors.email}</div> : null}
                  </div>
                  <div className="field">
                    <label htmlFor="phone">Phone</label>
                    <input
                      id="phone"
                      name="phone"
                      value={form.phone}
                      onChange={onChange}
                      placeholder="+92 ..."
                    />
                    {errors.phone ? <div className="error">{errors.phone}</div> : null}
                  </div>
                  <div className="field field-select">
                    <span className="field-label" id={`${serviceListId}-label`}>
                      Service of Interest *
                    </span>
                    <div
                      className={`service-select${serviceOpen ? ' is-open' : ''}${serviceDropUp ? ' is-drop-up' : ''}${form.service ? ' has-value' : ''}${errors.service ? ' has-error' : ''}`}
                      ref={serviceWrapRef}
                    >
                      <button
                        type="button"
                        className="service-select-trigger"
                        aria-haspopup="listbox"
                        aria-expanded={serviceOpen}
                        aria-controls={serviceListId}
                        aria-labelledby={`${serviceListId}-label`}
                        onClick={toggleServiceOpen}
                      >
                        <span>{form.service || 'Select a service'}</span>
                        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                          <path
                            d="M5 7.5L10 12.5L15 7.5"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                      {serviceOpen ? (
                        <ul
                          className="service-select-menu"
                          id={serviceListId}
                          role="listbox"
                          aria-labelledby={`${serviceListId}-label`}
                        >
                          {contactServices.map((s) => {
                            const selected = form.service === s
                            return (
                              <li key={s} role="option" aria-selected={selected}>
                                <button
                                  type="button"
                                  className={`service-select-option${selected ? ' is-selected' : ''}`}
                                  onClick={() => setService(s)}
                                >
                                  <span>{s}</span>
                                  {selected ? (
                                    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                                      <path
                                        d="M4.5 10.5L8.2 14.2L15.5 6"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  ) : null}
                                </button>
                              </li>
                            )
                          })}
                        </ul>
                      ) : null}
                    </div>
                    {errors.service ? <div className="error">{errors.service}</div> : null}
                  </div>
                  <div className="field">
                    <label htmlFor="message">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={onChange}
                      placeholder="Tell us about your project"
                    />
                    {errors.message ? <div className="error">{errors.message}</div> : null}
                  </div>
                  <button type="submit" className="btn btn-amber" disabled={sending}>
                    {sending ? 'Sending...' : 'Send Message'}
                  </button>
                  <p style={{ color: 'var(--muted)', fontSize: '0.85rem', margin: 0 }}>
                    By submitting, you agree to our Privacy Policy and Terms of Service
                  </p>
                </div>
              </form>
            </div>
          </Reveal>

          <Reveal>
            <div className="contact-aside info-block">
              <div>
                <h3>Email Addresses</h3>
                <p>{company.email}</p>
                <p>{company.support}</p>
                <p>{company.sales}</p>
              </div>
              <div>
                <h3>Phone</h3>
                {company.phones.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div>
                <h3>Office Locations</h3>
                <ul>
                  {company.locations.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Business Hours</h3>
                <ul>
                  <li>Monday - Friday: 10:00 AM - 7:00 PM</li>
                  <li>Saturday: Closed</li>
                  <li>Sunday: Closed</li>
                  <li>24/7 Emergency Support Available</li>
                </ul>
              </div>
              <div className="visit-block">
                <h3>Visit Us</h3>
                {company.addresses.map((a) => (
                  <div className="visit-office" key={a.label}>
                    <h4>{a.label}</h4>
                    <p>{a.lines}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
