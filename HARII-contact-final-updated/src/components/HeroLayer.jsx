import { forwardRef } from 'react'
import { BadgeGlyph } from './BadgeGlyph'

export const HeroLayer = forwardRef(function HeroLayer(
  { variant, config, onCtaClick, onBrandClick },
  ref
) {
  const isAnswer = variant === 'answer'

  const bg = isAnswer ? config.answerBg : config.questionBg
  const glow = isAnswer ? config.answerGlow : config.questionGlow
  const headlineColor = isAnswer ? config.answerText : config.questionText
  const headline = isAnswer ? config.answer : config.question
  const brandColor = '#FFFFFF'
  const fixedBrandConfig = { ...config, badgeType: 'text', badgeText: 'H', badgeTextColor: '#FFFFFF', customLogoUrl: '' }
  const ctaBg = '#141414'
  const ctaText = '#FFFFFF'

  return (
    <section
      ref={ref}
      className={`hero-layer ${isAnswer ? 'hero-layer--answer' : 'hero-layer--question'}`}
      style={{
        background: `radial-gradient(circle at 50% 44%, ${glow} 0%, ${bg} 68%)`,
      }}
    >
      <header className="hero-topbar">
        <button
          type="button"
          className="brand-btn"
          onClick={onBrandClick}
          style={{ color: brandColor }}
        >
          <span
            className="brand-mini-badge"
            style={{ backgroundColor: '#191614' }}
          >
            <BadgeGlyph config={fixedBrandConfig} size="mini" />
          </span>
          <span className="brand-name">
            <span className="brand-prefix">HARII</span>
            <span className="brand-suffix">studio</span>
          </span>
        </button>

        <button
          type="button"
          className="cta-btn"
          onClick={onCtaClick}
          style={{ backgroundColor: ctaBg, color: ctaText }}
        >
          Let's talk
        </button>
      </header>

      <div className="hero-center">
        <h1 className="hero-headline" style={{ color: headlineColor }}>
          {headline}
        </h1>
      </div>

      <footer className="hero-footer">
        <p className="hero-tagline">CREATIVE &amp; DIGITAL SOLUTIONS STUDIO</p>
        <span className="hero-domain">WEB · FRONTEND · VIDEO · DESIGN · PHOTOSHOP</span>
      </footer>
    </section>
  )
})
