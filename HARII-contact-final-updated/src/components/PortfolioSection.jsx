import { useState, useRef, useEffect } from 'react'
import { ArrowUpRight, ArrowUp, X, Layers, CheckCircle2 } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HARII_PROJECTS } from '../data/hariiData'

gsap.registerPlugin(ScrollTrigger)

const FILTERS = ['All', 'Web & Frontend', 'Illustration & Art', 'Posters & Ads', 'Print & Branding']

function MiniPendulumPreview({ isModal = false }) {
  return (
    <div
      className={`mini-pendulum-preview ${
        isModal ? 'mini-pendulum-preview--modal' : ''
      }`}
      aria-hidden="true"
    >
      {/* Split glow half-plane anchored at exact top-center pivot */}
      <div className="mini-pendulum-bg-pivot">
        <div className="mini-pendulum-split" />
      </div>

      {/* Left & Right hero words spaced cleanly away from the center rope */}
      <div className="mini-pendulum-words">
        <span className="mini-pendulum-word mini-pendulum-word--left">
          WE GOT
          <br />
          YOU.
        </span>
        <span className="mini-pendulum-word mini-pendulum-word--right">
          NEED A
          <br />
          WEBSITE?
        </span>
      </div>

      {/* Rope + eyelet + H badge locked to the exact same pivot & angle */}
      <div className="mini-pendulum-arm-pivot">
        <div className="mini-pendulum-rope" />
        <div className="mini-pendulum-badge-wrap">
          <span className="mini-pendulum-eyelet" />
          <div className="mini-pendulum-badge">H</div>
        </div>
      </div>

      <span className="mini-pendulum-brand">HARII studio</span>
    </div>
  )
}

export function PortfolioSection({ onTryLiveHero }) {
  const [filter, setFilter] = useState('All')
  const [activeProject, setActiveProject] = useState(null)
  const sectionRef = useRef(null)

  const filtered =
    filter === 'All'
      ? HARII_PROJECTS
      : HARII_PROJECTS.filter((p) => p.category === filter)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('.portfolio-anim', {
        y: 28,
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

  useEffect(() => {
    if (!activeProject) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeProject])

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="studio-section portfolio-section"
    >
      <div className="section-container">
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow portfolio-anim">
              03 / SELECTED WORK
            </span>
            <h2 className="section-heading portfolio-anim">
              Selected design work &amp; visual craft.
            </h2>
          </div>

          <div
            className="filter-pills portfolio-anim"
            role="tablist"
            aria-label="Filter projects"
          >
            {FILTERS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={filter === tab}
                className={`filter-pill ${
                  filter === tab ? 'filter-pill--active' : ''
                }`}
                onClick={() => setFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="portfolio-grid">
          {filtered.map((project) => (
            <article
              key={project.id}
              className={`project-card portfolio-anim ${
                project.isLiveHero ? 'project-card--featured' : ''
              }`}
            >
              <div
                className="project-media"
                style={project.mediaBg ? { background: project.mediaBg } : undefined}
                onClick={() => setActiveProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setActiveProject(project)
                  }
                }}
              >
                {project.isLiveHero ? (
                  <MiniPendulumPreview />
                ) : (
                  <img
                    src={project.image}
                    alt={project.imageAlt || project.title}
                    className={`project-img ${
                      project.mediaFit === 'contain' ? 'project-img--contain' : ''
                    }`}
                    loading="lazy"
                  />
                )}
                <span className="project-kind-badge">{project.kindLabel}</span>
              </div>

              <div className="project-body">
                <div className="project-meta-row">
                  <span className="project-category">{project.category}</span>
                  <span className="project-year">{project.year}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-summary">{project.summary}</p>

                <div className="project-stack">
                  {project.stack.map((tech) => (
                    <span key={tech} className="stack-chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <button
                    type="button"
                    className="project-btn"
                    onClick={() => setActiveProject(project)}
                  >
                    <Layers size={14} />
                    <span>Inspect Work</span>
                  </button>

                  {project.isLiveHero && (
                    <button
                      type="button"
                      className="project-btn project-btn--accent"
                      onClick={() => onTryLiveHero(project.presetAction)}
                    >
                      <span>Try Live Hero</span>
                      <ArrowUp size={14} />
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeProject && (
        <div
          className="project-modal-backdrop"
          onClick={() => setActiveProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
        >
          <div
            className="project-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="project-modal-head">
              <div>
                <span className="project-category">{activeProject.kindLabel}</span>
                <h3 className="project-modal-title">{activeProject.title}</h3>
              </div>
              <button
                type="button"
                className="panel-close"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
              >
                <X size={16} />
              </button>
            </div>

            {activeProject.isLiveHero ? (
              <div className="project-modal-media project-modal-media--live">
                <MiniPendulumPreview isModal />
              </div>
            ) : activeProject.image ? (
              <div
                className="project-modal-media"
                style={
                  activeProject.mediaBg ? { background: activeProject.mediaBg } : undefined
                }
              >
                <img
                  src={activeProject.image}
                  alt={activeProject.imageAlt || activeProject.title}
                />
              </div>
            ) : null}

            <p className="project-modal-summary">{activeProject.summary}</p>

            <div className="project-modal-section">
              <h4>Design &amp; Craft Highlights</h4>
              <ul className="project-highlights">
                {activeProject.highlights.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={15} className="highlight-icon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="project-modal-footer">
              <div className="project-stack">
                {activeProject.stack.map((tech) => (
                  <span key={tech} className="stack-chip">
                    {tech}
                  </span>
                ))}
              </div>

              {activeProject.isLiveHero && (
                <button
                  type="button"
                  className="studio-btn studio-btn--primary"
                  onClick={() => {
                    const preset = activeProject.presetAction
                    setActiveProject(null)
                    onTryLiveHero(preset)
                  }}
                >
                  <span>Jump to Live Hero</span>
                  <ArrowUpRight size={15} />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
