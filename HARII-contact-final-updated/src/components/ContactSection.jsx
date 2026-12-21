import { useState, useEffect, useRef } from 'react'
import { Send, Sparkles, RotateCcw } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HARII_SERVICES } from '../data/hariiData'

gsap.registerPlugin(ScrollTrigger)

export function ContactSection({ preselectedService }) {
  const sectionRef = useRef(null)
  const [selectedServices, setSelectedServices] = useState([
    'Professional Website Development',
  ])
  const [form, setForm] = useState({
    name: '',
    email: '',
    brief: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [copiedBrief, setCopiedBrief] = useState(false)

  useEffect(() => {
    if (!preselectedService) return
    setSelectedServices((prev) =>
      prev.includes(preselectedService) ? prev : [...prev, preselectedService]
    )
    setSubmitted(false)
  }, [preselectedService])

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('.contact-anim', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const toggleService = (title) => {
    setSelectedServices((prev) => {
      if (prev.includes(title)) {
        return prev.length > 1 ? prev.filter((item) => item !== title) : prev
      }
      return [...prev, title]
    })
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.'
    }
    if (!form.brief.trim() || form.brief.trim().length < 10) {
      next.brief = 'Share a short description of your project or goals.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
    if (!accessKey || accessKey === 'PASTE_YOUR_ACCESS_KEY_HERE') {
      setSubmitError(
        'Email setup is not finished yet. Add your Web3Forms access key to the .env.local file, then restart the website.'
      )
      return
    }

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 15000)

    setIsSending(true)
    setSubmitError('')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: accessKey,
          name: form.name,
          email: form.email,
          replyto: form.email,
          services: selectedServices.join(', '),
          message: form.brief,
          subject: 'New website inquiry — HARII Studio',
          from_name: 'HARII Studio Website',
          botcheck: '',
        }),
      })

      const result = await response.json().catch(() => null)
      if (!response.ok || result?.success !== true) {
        throw new Error(
          result?.message || result?.body?.message ||
            'Your message could not be sent. Please try again or email us directly.'
        )
      }

      setSubmitted(true)
    } catch (error) {
      if (error?.name === 'AbortError') {
        setSubmitError(
          'The email service did not respond within 15 seconds. Delivery was not confirmed. Please try again or use the direct email option below.'
        )
      } else {
        setSubmitError(
          error?.message || 'Message could not be sent right now. Please try again or email harshsapariya00@gmail.com directly.'
        )
      }
    } finally {
      clearTimeout(timeoutId)
      setIsSending(false)
    }
  }

    const formattedBrief = `HARII Message\nName: ${form.name || '—'}\nEmail: ${
    form.email || '—'
  }\nServices: ${selectedServices.join(', ')}\nMessage:\n${form.brief || '—'}`
  const directEmailHref = `mailto:harshsapariya00@gmail.com?subject=${encodeURIComponent(
    'New website inquiry — HARII Studio'
  )}&body=${encodeURIComponent(formattedBrief)}`

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief)
      setCopiedBrief(true)
      setTimeout(() => setCopiedBrief(false), 2200)
    } catch {
      setCopiedBrief(false)
    }
  }

  const handleReset = () => {
    setForm({ name: '', email: '', brief: '' })
    setErrors({})
    setSubmitError('')
    setSubmitted(false)
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="studio-section contact-section"
    >
      <div className="section-container">
        <div className="contact-grid">
          <div className="contact-info-col">
            <span className="section-eyebrow contact-anim">
              04 / START A PROJECT
            </span>
            <h2 className="section-heading contact-anim">
              Let&apos;s build something people remember.
            </h2>
            <p className="section-lead contact-anim">
              Whether you need a custom website, fluid frontend engineering, sharp video
              editing, graphic design, or Photoshop artwork—share your scope here and
              HARII will shape a clear plan.
            </p>

            <div className="contact-workflow-box contact-anim">
              <div className="workflow-row">
                <span className="workflow-dot" />
                <div>
                  <strong>Direct Creative Execution</strong>
                  <p>
                    One studio pipeline across web development, motion, video, and visual
                    design.
                  </p>
                </div>
              </div>
              <div className="workflow-row">
                <span className="workflow-dot" />
                <div>
                  <strong>Tailored Scope &amp; Interactive Preview</strong>
                  <p>
                    Select the exact services you need on the right and export or submit
                    your structured brief instantly.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-col contact-anim">
            <div className="contact-card">
              {submitted ? (
                <div className="contact-success" role="status">
                  <div className="success-icon-ring">
                    <Sparkles size={22} />
                  </div>
                  <h3>Message Sent</h3>
                  <p>Thanks — your message has been sent. I'll reply soon.</p>

                  <div className="success-actions">
                    <button
                      type="button"
                      className="studio-btn studio-btn--ghost"
                      onClick={handleReset}
                    >
                      <RotateCcw size={14} />
                      <span>New Inquiry</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="contact-form">
                  <div className="form-section">
                    <label className="form-label">Services Needed</label>
                    <div className="chip-group">
                      {HARII_SERVICES.filter((svc) => svc.id !== 'creative-digital-solutions').map((svc) => {
                        const active = selectedServices.includes(svc.title)
                        return (
                          <button
                            key={svc.id}
                            type="button"
                            className={`service-chip ${
                              active ? 'service-chip--active' : ''
                            }`}
                            onClick={() => toggleService(svc.title)}
                            aria-pressed={active}
                          >
                            {svc.shortLabel}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="form-section">
                      <label htmlFor="contact-name" className="form-label">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        className="form-input"
                        placeholder="Alex Patel"
                        value={form.name}
                        onChange={(e) => {
                          setForm((f) => ({ ...f, name: e.target.value }))
                          if (errors.name) setErrors((er) => ({ ...er, name: '' }))
                        }}
                      />
                      {errors.name && (
                        <span className="form-error">{errors.name}</span>
                      )}
                    </div>

                    <div className="form-section">
                      <label htmlFor="contact-email" className="form-label">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        className="form-input"
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(e) => {
                          setForm((f) => ({ ...f, email: e.target.value }))
                          if (errors.email) setErrors((er) => ({ ...er, email: '' }))
                        }}
                      />
                      {errors.email && (
                        <span className="form-error">{errors.email}</span>
                      )}
                    </div>
                  </div>

                  <div className="form-section">
                    <label htmlFor="contact-brief" className="form-label">
                      Message *
                    </label>
                    <textarea
                      id="contact-brief"
                      className="form-textarea"
                      rows={4}
                      placeholder="Tell HARII what you want to build, edit, or design..."
                      value={form.brief}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, brief: e.target.value }))
                        if (errors.brief) setErrors((er) => ({ ...er, brief: '' }))
                      }}
                    />
                    {errors.brief && (
                      <span className="form-error">{errors.brief}</span>
                    )}
                  </div>

                  {submitError && (
                    <div className="form-error" role="alert">
                      <p>{submitError}</p>
                      <a href={directEmailHref}>Open your email app with this message</a>
                      <button type="button" className="studio-btn studio-btn--ghost" onClick={handleCopyBrief}>
                        {copiedBrief ? 'Brief Copied' : 'Copy Message'}
                      </button>
                    </div>
                  )}
                  <button
                    type="submit"
                    className="studio-btn studio-btn--primary form-submit"
                    disabled={isSending}
                  >
                    <span>{isSending ? 'Sending Message…' : 'Send Message'}</span>
                    <Send size={15} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
