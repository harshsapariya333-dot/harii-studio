import { useState, useEffect } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'hero', label: 'Hero' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'portfolio', label: 'Work' },
  { id: 'contact', label: 'Contact' },
]

export function StickyNav({ activeSection, onNavigate }) {
  const [visible, setVisible] = useState(false)
  const [progress, setProgress] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const vh = window.innerHeight
      const docHeight = document.documentElement.scrollHeight - vh
      setVisible(y > vh * 0.62)
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const handleLink = (id) => {
    setMobileOpen(false)
    onNavigate(id)
  }

  return (
    <div className={`sticky-nav-shell ${visible ? 'sticky-nav-shell--visible' : ''}`}>
      <header className="sticky-nav-bar">
        <div
          className="sticky-nav-progress"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />

        <button
          type="button"
          className="sticky-brand"
          onClick={() => handleLink('hero')}
        >
          <span className="sticky-brand-mark">H</span>
          <span className="sticky-brand-text">
            <strong>HARII</strong>
            <span>studio</span>
          </span>
        </button>

        <nav className="sticky-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`sticky-link ${
                activeSection === item.id ? 'sticky-link--active' : ''
              }`}
              onClick={() => handleLink(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sticky-actions">
          <button
            type="button"
            className="sticky-menu-btn"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="sticky-mobile-drawer" role="dialog" aria-label="Mobile menu">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`sticky-mobile-link ${
                activeSection === item.id ? 'sticky-mobile-link--active' : ''
              }`}
              onClick={() => handleLink(item.id)}
            >
              <span>{item.label}</span>
              <ArrowUpRight size={15} />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
