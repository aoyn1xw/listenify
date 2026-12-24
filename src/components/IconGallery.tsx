import { useState } from 'react'
import { asset } from '../assets'

const icons = [
  { file: 'icon.png', name: 'Listenify Original', label: 'Original' },
  { file: 'icon-aurora.png', name: 'Aurora', label: 'Aurora' },
  { file: 'icon-crimson.png', name: 'Crimson', label: 'Crimson' },
  { file: 'icon-midnight.png', name: 'Midnight', label: 'Midnight' },
  { file: 'icon-mono.png', name: 'Mono', label: 'Mono' },
  { file: 'icon-dark.png', name: 'Dark look', label: 'Dark' },
]

export default function IconGallery() {
  const [selected, setSelected] = useState(icons[0])

  return (
    <section className="section alt" id="icons">
      <div className="wrap icons-layout">
        <div className="section-head reveal">
          <span className="kicker">Appearance</span>
          <h2>An icon for your Home Screen.</h2>
          <p>
            The Listenify collection has 38 icons, each with light, dark and tinted looks. The
            original icons are still there under Legacy.
          </p>
        </div>
        <div className="icon-grid reveal">
          {icons.map((icon) => (
            <button
              key={icon.file}
              type="button"
              className={`icon-tile${selected.file === icon.file ? ' active' : ''}`}
              aria-label={`${icon.name} icon`}
              aria-pressed={selected.file === icon.file}
              onClick={() => setSelected(icon)}
            >
              <img
                src={asset(icon.file)}
                alt={`Listenify ${icon.name} app icon`}
                width={160}
                height={160}
                loading="lazy"
              />
              <span>{icon.label}</span>
            </button>
          ))}
        </div>
        <p className="icon-note reveal">
          {selected.name} is one of 38 icons in the Listenify collection, each with light, dark and
          tinted looks.
        </p>
      </div>
    </section>
  )
}
