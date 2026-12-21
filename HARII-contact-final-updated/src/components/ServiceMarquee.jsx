const ITEMS = [
  'HARII CREATIVE STUDIO',
  'WEBSITE DEVELOPMENT',
  'FRONTEND ENGINEERING',
  'VIDEO EDITING',
  'GRAPHIC DESIGN',
  'PHOTOSHOP EDITING',
  'CREATIVE DIGITAL SOLUTIONS',
]

export function ServiceMarquee() {
  return (
    <div className="marquee-band" aria-label="HARII capabilities ticker">
      <div className="marquee-track">
        {[0, 1].map((loop) => (
          <div className="marquee-group" key={loop} aria-hidden={loop === 1}>
            {ITEMS.map((label) => (
              <span className="marquee-item" key={`${loop}-${label}`}>
                <span className="marquee-dot" />
                <span>{label}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
