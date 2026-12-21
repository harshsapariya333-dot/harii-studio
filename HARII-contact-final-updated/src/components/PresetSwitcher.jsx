import {
  Sparkles,
  Code2,
  Clapperboard,
  PenTool,
  Image,
} from 'lucide-react'

const ICON_MAP = {
  agency: Sparkles,
  coffee: Code2,
  fashion: Clapperboard,
  gifts: PenTool,
  fitness: Image,
}

export function PresetSwitcher({ presets, activeId, onSelect }) {
  return (
    <nav className="preset-nav-wrap" aria-label="Industry presets">
      <div className="preset-pill-bar">
        {presets.filter((preset) => ['agency', 'coffee', 'fashion', 'gifts', 'fitness'].includes(preset.id)).map((preset) => {
          const Icon = ICON_MAP[preset.id] || Sparkles
          const isActive = preset.id === activeId
          return (
            <button
              key={preset.id}
              type="button"
              className={`preset-btn ${isActive ? 'preset-btn--active' : ''}`}
              onClick={() => onSelect(preset.id)}
              aria-pressed={isActive}
            >
              <Icon size={13} strokeWidth={2.2} />
              <span>{preset.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
