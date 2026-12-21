import { useState, useRef, useEffect, useCallback } from 'react'
import { Hand, X, ArrowDown } from 'lucide-react'
import { PRESETS } from './presets'
import { HeroLayer } from './components/HeroLayer'
import { PresetSwitcher } from './components/PresetSwitcher'
import { BadgeGlyph } from './components/BadgeGlyph'
import { StickyNav } from './components/StickyNav'
import { ServiceMarquee } from './components/ServiceMarquee'
import { AboutSection } from './components/AboutSection'
import { ServicesSection } from './components/ServicesSection'
import { PortfolioSection } from './components/PortfolioSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { WhyCreatorsSection } from './components/WhyCreatorsSection'

export default function App() {
  const [activePresetId, setActivePresetId] = useState('agency')
  const [config, setConfig] = useState(() => ({ ...PRESETS[0] }))
  const [physics, setPhysics] = useState({
    speed: 1.0,
    amplitudeDeg: 42,
    paused: false,
  })
  const [isDragging, setIsDragging] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)
  const [toastMsg, setToastMsg] = useState('')
  const [activeSection, setActiveSection] = useState('hero')
  const [preselectedService, setPreselectedService] = useState(null)

  const heroRef = useRef(null)
  const answerLayerRef = useRef(null)
  const ropeRef = useRef(null)
  const badgeRef = useRef(null)

  const physicsRef = useRef(physics)
  useEffect(() => {
    physicsRef.current = physics
  }, [physics])

  const simRef = useRef({
    theta: -0.62,
    omega: 0.15,
    stretch: 0,
    badgeLag: 0,
    badgeLagVel: 0,
    dragging: false,
    dragOmega: 0,
    lastPointerTime: 0,
    lastTargetTheta: -0.62,
  })

  const applyFrameToDom = useCallback(() => {
    const sim = simRef.current
    const stageEl = heroRef.current
    const vw = stageEl ? stageEl.clientWidth : window.innerWidth
    const vh = stageEl ? stageEl.clientHeight : window.innerHeight
    const px = vw * 0.5
    const py = -vh * 0.14
    const baseLength = vw < 960 ? vh * 0.64 : vh * 0.72
    const currentL = baseLength + sim.stretch

    const dx = Math.sin(sim.theta)
    const dy = Math.cos(sim.theta)
    const bx = px + currentL * dx
    const by = py + currentL * dy

    if (ropeRef.current) {
      ropeRef.current.style.height = `${currentL.toFixed(1)}px`
      ropeRef.current.style.transform = `translate3d(${(px - 1.25).toFixed(1)}px, ${py.toFixed(1)}px, 0) rotate(${(-sim.theta).toFixed(5)}rad)`
    }

    if (badgeRef.current) {
      const badgeAngle = -sim.theta + sim.badgeLag
      badgeRef.current.style.transform = `translate3d(${bx.toFixed(1)}px, ${by.toFixed(1)}px, 0) translate(-50%, 0) rotate(${badgeAngle.toFixed(5)}rad)`
    }

    if (answerLayerRef.current) {
      const nx = -dy
      const ny = dx
      const R = Math.hypot(vw, vh) * 3
      const ax = px - R * dx
      const ay = py - R * dy
      const bxLine = px + R * dx
      const byLine = py + R * dy
      const cx = bxLine + R * nx
      const cy = byLine + R * ny
      const dxPoly = ax + R * nx
      const dyPoly = ay + R * ny

      answerLayerRef.current.style.clipPath = `polygon(${ax.toFixed(1)}px ${ay.toFixed(1)}px, ${bxLine.toFixed(1)}px ${byLine.toFixed(1)}px, ${cx.toFixed(1)}px ${cy.toFixed(1)}px, ${dxPoly.toFixed(1)}px ${dyPoly.toFixed(1)}px)`
    }
  }, [])

  useEffect(() => {
    let rafId = 0
    let lastTime = performance.now()

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.032)
      lastTime = now

      const sim = simRef.current
      const { speed, amplitudeDeg, paused } = physicsRef.current
      const stageEl = heroRef.current
      const vw = stageEl ? stageEl.clientWidth : window.innerWidth
      const vh = stageEl ? stageEl.clientHeight : window.innerHeight
      const baseLength = vw < 960 ? vh * 0.64 : vh * 0.72
      const maxAmpRad = Math.min(
        (amplitudeDeg * Math.PI) / 180,
        vw < 960 ? 0.56 : 0.98
      )
      const gravity = 1220 * speed * speed

      if (!sim.dragging) {
        sim.stretch += (0 - sim.stretch) * Math.min(1, dt * 14)

        if (!paused) {
          let alpha = -(gravity / baseLength) * Math.sin(sim.theta)
          const targetEnergy = (gravity / baseLength) * (1 - Math.cos(maxAmpRad))
          const currentEnergy =
            0.5 * sim.omega * sim.omega +
            (gravity / baseLength) * (1 - Math.cos(sim.theta))

          alpha += (targetEnergy - currentEnergy) * 0.55 * sim.omega

          if (Math.abs(sim.theta) < 0.03 && Math.abs(sim.omega) < 0.03) {
            sim.omega += 0.42
          }

          sim.omega += alpha * dt
          sim.omega = Math.max(-7.5, Math.min(7.5, sim.omega))
          sim.theta += sim.omega * dt
          sim.theta = Math.max(-1.32, Math.min(1.32, sim.theta))
        }
      }

      const targetLag = Math.max(-0.24, Math.min(0.24, -sim.omega * 0.038))
      const lagForce = (targetLag - sim.badgeLag) * 140 - sim.badgeLagVel * 14
      sim.badgeLagVel += lagForce * dt
      sim.badgeLag += sim.badgeLagVel * dt

      applyFrameToDom()
      rafId = requestAnimationFrame(tick)
    }

    applyFrameToDom()
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [applyFrameToDom])

  // Track active section for sticky navigation
  useEffect(() => {
    const ids = ['hero', 'about', 'services', 'portfolio', 'contact']
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0.01 }
    )

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => setHasInteracted(true), 6000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!toastMsg) return
    const timer = setTimeout(() => setToastMsg(''), 3400)
    return () => clearTimeout(timer)
  }, [toastMsg])

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const handleSelectPreset = (id) => {
    const found = PRESETS.find((p) => p.id === id)
    if (!found) return
    setActivePresetId(id)
    setConfig({ ...found })
    const sim = simRef.current
    if (Math.abs(sim.omega) < 0.6) {
      sim.omega += sim.theta >= 0 ? -1.1 : 1.1
    }
  }

  const handleUpdateConfig = (key, value) => {
    setConfig((prev) => ({ ...prev, [key]: value }))
  }

  const handleUpdatePhysics = (key, value) => {
    setPhysics((prev) => ({ ...prev, [key]: value }))
  }

  const handleThrow = () => {
    const sim = simRef.current
    const dir = sim.theta >= 0 ? -1 : 1
    sim.omega = dir * 3.8
    setPhysics((prev) => ({ ...prev, paused: false }))
  }

  const handleReset = () => {
    const found = PRESETS.find((p) => p.id === activePresetId) || PRESETS[0]
    setConfig({ ...found })
    setPhysics({ speed: 1.0, amplitudeDeg: 42, paused: false })
  }

  const handlePointerDown = (e) => {
    e.preventDefault()
    e.stopPropagation()
    e.currentTarget.setPointerCapture(e.pointerId)

    const sim = simRef.current
    sim.dragging = true
    sim.dragOmega = 0
    sim.lastPointerTime = performance.now()
    sim.lastTargetTheta = sim.theta

    setIsDragging(true)
    setHasInteracted(true)
  }

  const handlePointerMove = (e) => {
    const sim = simRef.current
    if (!sim.dragging) return

    const now = performance.now()
    const dt = Math.max((now - sim.lastPointerTime) / 1000, 0.008)
    sim.lastPointerTime = now

    const stageEl = heroRef.current
    const rect = stageEl ? stageEl.getBoundingClientRect() : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight }
    const vw = rect.width
    const vh = rect.height
    const px = vw * 0.5
    const py = -vh * 0.14
    const baseLength = vw < 960 ? vh * 0.64 : vh * 0.72

    const localX = e.clientX - rect.left
    const localY = e.clientY - rect.top
    const dx = localX - px
    const dy = Math.max(40, localY - py)
    const targetTheta = Math.max(-1.26, Math.min(1.26, Math.atan2(dx, dy)))

    const instOmega = (targetTheta - sim.lastTargetTheta) / dt
    sim.dragOmega = sim.dragOmega * 0.55 + instOmega * 0.45
    sim.lastTargetTheta = targetTheta
    sim.theta = targetTheta

    const dist = Math.hypot(dx, dy)
    sim.stretch = Math.max(-22, Math.min(34, (dist - baseLength) * 0.16))
  }

  const handlePointerUp = (e) => {
    const sim = simRef.current
    if (!sim.dragging) return
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    sim.dragging = false
    sim.omega = Math.max(-6.4, Math.min(6.4, sim.dragOmega))
    setIsDragging(false)
  }

  const handleHeroCtaClick = () => {
    setToastMsg('HARII studio — opening project brief below.')
    scrollToSection('contact')
  }

  const handleSelectServiceForBrief = (serviceTitle) => {
    setPreselectedService(serviceTitle)
    scrollToSection('contact')
  }

  const handleTryLiveHero = (presetId = 'agency') => {
    handleSelectPreset(presetId)
    handleThrow()
    scrollToSection('hero')
  }

  return (
    <div className="site-shell">
      {/* Sticky Navigation revealing cleanly below the Pendulum Hero */}
      <StickyNav activeSection={activeSection} onNavigate={scrollToSection} />

      {/* 1. PRESERVED PENDULUM INTERACTIVE HERO */}
      <section id="hero" ref={heroRef} className="stage">
        <HeroLayer
          variant="question"
          config={config}
          onCtaClick={handleHeroCtaClick}
          onBrandClick={handleThrow}
        />

        <HeroLayer
          ref={answerLayerRef}
          variant="answer"
          config={config}
          onCtaClick={handleHeroCtaClick}
          onBrandClick={handleThrow}
        />

        <PresetSwitcher
          presets={PRESETS}
          activeId={activePresetId}
          onSelect={handleSelectPreset}
        />

        <div className="pendulum-stage">
          <div
            ref={ropeRef}
            className="pendulum-rope"
            style={{
              backgroundColor: config.ropeColor,
            }}
          />

          <div
            ref={badgeRef}
            className={`pendulum-badge-wrap ${
              isDragging ? 'pendulum-badge-wrap--dragging' : ''
            }`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            role="slider"
            aria-label="Draggable pendulum logo"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') simRef.current.omega -= 1.5
              if (e.key === 'ArrowRight') simRef.current.omega += 1.5
              if (e.key === ' ') {
                e.preventDefault()
                handleThrow()
              }
            }}
          >
            <span
              className="pendulum-eyelet"
              style={{ color: config.ropeColor }}
            />
            <div
              className="pendulum-badge"
              style={{ backgroundColor: '#191614' }}
            >
              <BadgeGlyph config={{ ...config, badgeType: 'text', badgeText: 'H', badgeTextColor: '#FFFFFF', customLogoUrl: '' }} size="large" />
            </div>
          </div>
        </div>

        {/* Bottom-left Explore HARII & Grab Hint */}
        <div className="hero-bottom-left">
          <div className={`drag-hint ${hasInteracted ? 'drag-hint--hidden' : ''}`}>
            <Hand size={13} />
            <span>Grab &amp; throw the logo</span>
          </div>

          <button
            type="button"
            className="explore-btn"
            onClick={() => scrollToSection('about')}
          >
            <span>Explore HARII</span>
            <ArrowDown size={13} />
          </button>
        </div>

        {toastMsg ? (
          <div className="cta-toast" role="status">
            <span>{toastMsg}</span>
            <button
              type="button"
              className="panel-close"
              onClick={() => setToastMsg('')}
              aria-label="Dismiss notification"
            >
              <X size={13} />
            </button>
          </div>
        ) : null}


      </section>

      {/* Capabilities Marquee */}
      <ServiceMarquee />

      {/* 2. ABOUT HARII */}
      <AboutSection onExploreServices={() => scrollToSection('services')} />

      {/* Why creators choose HARII */}
      <WhyCreatorsSection />

      {/* 3. HARII SERVICES (ALL 6 DISCIPLINES) */}
      <ServicesSection onSelectService={handleSelectServiceForBrief} />

      {/* 4. PORTFOLIO (ACTUAL WORKSPACE PROJECTS & ASSETS) */}
      <PortfolioSection onTryLiveHero={handleTryLiveHero} />

      {/* 5. CONTACT & BRIEF BUILDER */}
      <ContactSection preselectedService={preselectedService} />

      {/* FOOTER */}
      <Footer onNavigate={scrollToSection} />
    </div>
  )
}
