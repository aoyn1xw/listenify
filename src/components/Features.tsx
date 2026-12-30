import { asset } from '../assets'
import Symbol from './Symbol'

const features = [
  { title: 'Make the library yours', icon: 'library', text: 'Import audio, video or ZIP files. Build playlists or transfer them by link and review tracks that need a match.' },
  { title: 'Read along', icon: 'lyrics', text: 'Follow timed lyrics when available, tap a line to jump to it, or translate the words as you listen.' },
  { title: 'Shape the sound', icon: 'mix', text: 'Explore equalization, stereo, dynamics and speed controls, plus Listenify DJ, Sing and radio.' },
  { title: 'Revisit what you played', icon: 'previous', text: 'See your listening history in Rewind and explore library sharing with Listenify Connect.' },
] as const

export default function Features() {
  return (
    <section className="section feature-section" id="features" tabIndex={-1} aria-labelledby="features-title">
      <div className="wrap">
        <header className="section-heading">
          <p className="eyebrow">Features</p>
          <h2 id="features-title">From first track to last.</h2>
          <p>Find something to play, keep the queue moving, and get closer to the songs you love.</p>
        </header>
        <div className="feature-grid">
          <article className="feature-card">
            <Symbol name="search" size={25} />
            <h3>On-device search</h3>
            <p>Find local tracks by title, artist or lyrics you already have. Filter by artist, year or downloaded tracks.</p>
            <div className="search-preview" aria-hidden="true">
              <div className="search-query"><Symbol name="search" size={16} /> north signal</div>
              <div className="search-result">
                <img src={asset('after-the-ridge.webp')} alt="" width={38} height={38} loading="lazy" />
                <div><strong>After the Ridge</strong><small>North Signal</small></div>
                <Symbol name="chevron" size={16} />
              </div>
            </div>
          </article>
          <article className="feature-card">
            <Symbol name="mix" size={25} />
            <h3>AutoMix</h3>
            <p>Let one song flow into the next. AutoMix can use beat and loudness information to blend downloaded tracks.</p>
            <div className="mix-preview" aria-hidden="true">
              <div className="mix-label"><span>After the Ridge</span><span>Night Ferry</span></div>
              <div className="waveform">
                {Array.from({ length: 38 }, (_, i) => <i key={i} style={{ height: `${18 + (i * 43 % 29) * 2.5}%` }} />)}
              </div>
            </div>
          </article>
        </div>
        <div className="feature-index">
          {features.map(({ title, icon, text }) => (
            <article key={title}>
              <Symbol name={icon} />
              <div><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
