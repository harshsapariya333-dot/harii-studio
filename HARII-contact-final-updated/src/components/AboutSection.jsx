import { useRef, useEffect } from 'react'
import { ArrowDownRight } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HARII_PILLARS } from '../data/hariiData'

gsap.registerPlugin(ScrollTrigger)

export function AboutSection({ onExploreServices }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="studio-section about-section">
      <div className="section-container">
        <div className="about-grid">
          <div className="about-copy-col">
            <span className="section-eyebrow about-reveal">01 / ABOUT HARII</span>
            <h2 className="section-heading about-reveal">
              Where sharp code meets bold visual storytelling.
            </h2>
            <p className="section-lead about-reveal">
              <strong>HARII</strong> is an independent creative and digital service brand
              built around one simple standard: every digital touchpoint should feel
              intentional, fast, and unforgettable.
            </p>
            <p className="section-body about-reveal">
              Instead of splitting web engineering, motion, video, and graphic craft across
              disconnected freelancers, HARII brings Website Development, Frontend
              Interactions, Video Editing, Graphic Design, and Photoshop Retouching together
              under one cohesive visual identity—just like the live interactive pendulum
              experience above.
            </p>

            <div className="about-actions about-reveal">
              <button
                type="button"
                className="studio-btn studio-btn--primary"
                onClick={onExploreServices}
              >
                <span>Explore 6 Services</span>
                <ArrowDownRight size={16} />
              </button>
            </div>
          </div>

          <div className="about-visual-col about-reveal">
            <div className="atelier-frame">
              <img
                src="/images/studio-atelier.jpg"
                alt="HARII creative studio workstation featuring dark architectural walls, grading monitor, and warm brass light"
                className="atelier-img"
                loading="lazy"
              />
              <div className="atelier-caption">
                <span className="atelier-badge">HARII STUDIO</span>
                <span className="atelier-sub">
                  Web · Frontend · Video · Graphics · Photoshop
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="pillars-grid">
          {HARII_PILLARS.map((pillar) => (
            <article key={pillar.code} className="pillar-card about-reveal">
              <span className="pillar-code">{pillar.code}</span>
              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-desc">{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
