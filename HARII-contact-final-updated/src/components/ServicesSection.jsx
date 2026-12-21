import { useRef, useEffect } from 'react'
import {
  Globe,
  Code2,
  Film,
  PenTool,
  Image as ImageIcon,
  Sparkles,
  ArrowUpRight,
  Check,
} from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HARII_SERVICES } from '../data/hariiData'

gsap.registerPlugin(ScrollTrigger)

const SERVICE_ICONS = {
  'website-development': Globe,
  'frontend-development': Code2,
  'video-editing': Film,
  'graphic-design': PenTool,
  'photoshop-editing': ImageIcon,
  'creative-digital-solutions': Sparkles,
}

function ServiceCard({ service, onSelectService }) {
  const cardRef = useRef(null)
  const Icon = SERVICE_ICONS[service.id] || Sparkles

  const handleMouseMove = (e) => {
    const el = cardRef.current
    if (!el) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const px = x / rect.width - 0.5
    const py = y / rect.height - 0.5

    el.style.setProperty('--mx', `${x}px`)
    el.style.setProperty('--my', `${y}px`)
    el.style.transform = `perspective(900px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg) translateY(-4px)`
  }

  const handleMouseLeave = () => {
    const el = cardRef.current
    if (!el) return
    el.style.transform = ''
  }

  return (
    <article
      ref={cardRef}
      className={`service-card ${service.featured ? 'service-card--featured' : ''}`}
      style={{ '--service-accent': service.accent }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="service-spotlight" aria-hidden="true" />

      <div className="service-card-top">
        <span className="service-code">{service.code}</span>
        <span className="service-icon-box">
          <Icon size={18} strokeWidth={2.1} />
        </span>
      </div>

      <h3 className="service-title">{service.title}</h3>
      <p className="service-headline">{service.headline}</p>
      <p className="service-desc">{service.description}</p>

      <ul className="service-deliverables">
        {service.deliverables.map((item) => (
          <li key={item}>
            <Check size={13} className="deliverable-check" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="service-action"
        onClick={() => onSelectService(service.title)}
      >
        <span>Start with {service.shortLabel}</span>
        <ArrowUpRight size={15} />
      </button>
    </article>
  )
}

export function ServicesSection({ onSelectService }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('.services-header-anim', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      })

      gsap.from('.service-card', {
        y: 34,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 82%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="studio-section services-section">
      <div className="section-container">
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow services-header-anim">
              02 / CORE SERVICES
            </span>
            <h2 className="section-heading services-header-anim">
              Six disciplines. One cohesive creative standard.
            </h2>
          </div>
          <p className="section-header-note services-header-anim">
            Select any capability below to pre-fill your project brief in the contact
            section.
          </p>
        </div>

        <div className="services-grid">
          {HARII_SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onSelectService={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
