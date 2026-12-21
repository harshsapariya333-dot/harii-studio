import { useState, useRef } from 'react'
import { X, RotateCcw, Play, Pause, Wind, Upload } from 'lucide-react'

const COLOR_FIELDS = [
  { key: 'questionBg', label: 'Question background' },
  { key: 'questionText', label: 'Question headline' },
  { key: 'answerBg', label: 'Answer background' },
  { key: 'answerText', label: 'Answer headline' },
  { key: 'badgeBg', label: 'Pendulum badge' },
  { key: 'badgeTextColor', label: 'Badge emblem' },
]

export function CustomizePanel({
  config,
  physics,
  onUpdateConfig,
  onUpdatePhysics,
  onThrow,
  onReset,
  onClose,
}) {
  const [tab, setTab] = useState('words')
  const fileInputRef = useRef(null)

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateConfig('customLogoUrl', reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="customize-panel" role="dialog" aria-label="Customize template">
      <div className="panel-header">
        <span className="panel-title">Customize Hero</span>
        <button
          type="button"
          className="panel-close"
          onClick={onClose}
          aria-label="Close customize panel"
        >
          <X size={14} />
        </button>
      </div>

      <div className="panel-tabs">
        <button
          type="button"
          className={`panel-tab ${tab === 'words' ? 'panel-tab--active' : ''}`}
          onClick={() => setTab('words')}
        >
          Words &amp; Logo
        </button>
        <button
          type="button"
          className={`panel-tab ${tab === 'colors' ? 'panel-tab--active' : ''}`}
          onClick={() => setTab('colors')}
        >
          Colors
        </button>
        <button
          type="button"
          className={`panel-tab ${tab === 'motion' ? 'panel-tab--active' : ''}`}
          onClick={() => setTab('motion')}
        >
          Physics
        </button>
      </div>

      <div className="panel-body">
        {tab === 'words' && (
          <>
            <div className="field-row-2">
              <div className="field-group">
                <label className="field-label">Brand bold</label>
                <input
                  className="studio-input"
                  value={config.brandPrefix}
                  onChange={(e) => onUpdateConfig('brandPrefix', e.target.value)}
                  placeholder="orbit"
                />
              </div>
              <div className="field-group">
                <label className="field-label">Brand light</label>
                <input
                  className="studio-input"
                  value={config.brandSuffix}
                  onChange={(e) => onUpdateConfig('brandSuffix', e.target.value)}
                  placeholder="studio"
                />
              </div>
            </div>

            <div className="field-group">
              <label className="field-label">Question headline (Right side)</label>
              <textarea
                className="studio-textarea"
                value={config.question}
                onChange={(e) => onUpdateConfig('question', e.target.value)}
                rows={2}
              />
            </div>

            <div className="field-group">
              <label className="field-label">Answer headline (Left side)</label>
              <textarea
                className="studio-textarea"
                value={config.answer}
                onChange={(e) => onUpdateConfig('answer', e.target.value)}
                rows={2}
              />
            </div>

            <div className="field-row-2">
              <div className="field-group">
                <label className="field-label">CTA button</label>
                <input
                  className="studio-input"
                  value={config.ctaText}
                  onChange={(e) => onUpdateConfig('ctaText', e.target.value)}
                />
              </div>
              <div className="field-group">
                <label className="field-label">Badge monogram</label>
                <input
                  className="studio-input"
                  maxLength={4}
                  value={config.badgeText}
                  onChange={(e) => {
                    onUpdateConfig('badgeType', 'text')
                    onUpdateConfig('customLogoUrl', '')
                    onUpdateConfig('badgeText', e.target.value.toUpperCase())
                  }}
                  placeholder="O"
                />
              </div>
            </div>

            <div className="field-group">
              <label className="field-label">Tagline</label>
              <input
                className="studio-input"
                value={config.tagline}
                onChange={(e) => onUpdateConfig('tagline', e.target.value)}
              />
            </div>

            <div className="field-group">
              <label className="field-label">Domain</label>
              <input
                className="studio-input"
                value={config.brandDomain}
                onChange={(e) => onUpdateConfig('brandDomain', e.target.value)}
              />
            </div>

            <div className="panel-action-row">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={handleLogoUpload}
              />
              <button
                type="button"
                className="panel-btn"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={13} />
                {config.customLogoUrl ? 'Change logo' : 'Upload logo'}
              </button>
              {config.customLogoUrl ? (
                <button
                  type="button"
                  className="panel-btn"
                  onClick={() => onUpdateConfig('customLogoUrl', '')}
                >
                  Clear logo
                </button>
              ) : (
                <button
                  type="button"
                  className="panel-btn"
                  onClick={() =>
                    onUpdateConfig(
                      'badgeType',
                      config.badgeType === 'eye' ? 'text' : 'eye'
                    )
                  }
                >
                  {config.badgeType === 'eye' ? 'Use Letters' : 'Use Eye Icon'}
                </button>
              )}
            </div>
          </>
        )}

        {tab === 'colors' && (
          <>
            {COLOR_FIELDS.map(({ key, label }) => (
              <div className="color-row" key={key}>
                <span className="color-row-label">{label}</span>
                <div className="color-row-right">
                  <span className="color-hex">{config[key]}</span>
                  <input
                    type="color"
                    className="studio-color"
                    value={config[key]}
                    onChange={(e) => {
                      const val = e.target.value
                      onUpdateConfig(key, val)
                      if (key === 'questionBg') onUpdateConfig('questionGlow', val)
                      if (key === 'answerBg') onUpdateConfig('answerGlow', val)
                    }}
                  />
                </div>
              </div>
            ))}
          </>
        )}

        {tab === 'motion' && (
          <>
            <div className="field-group">
              <label className="field-label">
                <span>Swing speed</span>
                <span>{physics.speed.toFixed(2)}x</span>
              </label>
              <input
                type="range"
                className="studio-range"
                min="0.4"
                max="2.0"
                step="0.05"
                value={physics.speed}
                onChange={(e) =>
                  onUpdatePhysics('speed', parseFloat(e.target.value))
                }
              />
            </div>

            <div className="field-group">
              <label className="field-label">
                <span>Swing sweep angle</span>
                <span>{physics.amplitudeDeg}°</span>
              </label>
              <input
                type="range"
                className="studio-range"
                min="18"
                max="56"
                step="1"
                value={physics.amplitudeDeg}
                onChange={(e) =>
                  onUpdatePhysics('amplitudeDeg', parseInt(e.target.value, 10))
                }
              />
            </div>

            <div className="panel-action-row">
              <button
                type="button"
                className="panel-btn"
                onClick={() => onUpdatePhysics('paused', !physics.paused)}
              >
                {physics.paused ? <Play size={13} /> : <Pause size={13} />}
                {physics.paused ? 'Resume' : 'Pause'}
              </button>
              <button
                type="button"
                className="panel-btn panel-btn--primary"
                onClick={onThrow}
              >
                <Wind size={13} />
                Throw it
              </button>
            </div>
          </>
        )}

        <div className="panel-action-row">
          <button type="button" className="panel-btn" onClick={onReset}>
            <RotateCcw size={13} />
            Reset preset
          </button>
        </div>
      </div>
    </div>
  )
}
