import { ArrowUp } from 'lucide-react'

export function Footer({ onNavigate }) {
  return (
    <footer className="studio-footer">
      <div className="section-container">
        <div className="footer-top">
          <div className="footer-brand-col">
            <button
              type="button"
              className="footer-wordmark"
              onClick={() => onNavigate('hero')}
            >
              HARII<span>.</span>
            </button>
            <p className="footer-desc">
              Creative &amp; Digital Solutions across Website Development, Frontend
              Engineering, Video Editing, Graphic Design, and Photoshop Editing.
            </p>
          </div>


        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} HARII Creative &amp; Digital Studio</span>
          <button
            type="button"
            className="back-to-top-btn"
            onClick={() => onNavigate('hero')}
          >
            <span>Back to Pendulum Hero</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  )
}
