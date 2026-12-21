import { useEffect, useRef } from 'react'
import { Zap, TrendingUp, Palette, Lightbulb, Search, Sparkles } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const REASONS = [
  { icon: Zap, title: 'Fast Delivery', description: 'Clear turnaround times so your upload schedule never waits on me.' },
  { icon: TrendingUp, title: 'High CTR Designs', description: 'Every layout is built around what makes a viewer stop scrolling.' },
  { icon: Palette, title: 'Professional Photoshop Quality', description: 'Clean composites, precise cutouts, and lighting that holds up at full size.' },
  { icon: Lightbulb, title: 'Unlimited Creativity', description: 'Fresh concepts for every video, never a recycled template.' },
  { icon: Search, title: 'Attention to Detail', description: 'Typography, contrast, and framing checked at thumbnail size, not just full screen.' },
  { icon: Sparkles, title: 'Modern Design Style', description: 'Visuals that feel current, not the same recycled thumbnail trends.' },
]

export function WhyCreatorsSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.why-creator-card', {
        y: 28, opacity: 0, duration: 0.7, stagger: 0.09, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="studio-section why-creators-section">
      <div className="section-container">
        <h2 className="why-creators-heading">Why Creators Choose Me</h2>
        <div className="why-creators-grid">
          {REASONS.map(({ icon: Icon, title, description }) => (
            <article className="why-creator-card" key={title}>
              <span className="why-creator-icon"><Icon size={30} strokeWidth={1.8} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
