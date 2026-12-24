import { asset, GITHUB_URL, LATEST_RELEASE_URL } from '../assets'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="aurora" aria-hidden="true"></div>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="pulse-dot"></span> iPhone, iPad &amp; Mac · Version 2.0.2
          </span>
          <h1>
            Music.
            <br />
            <span className="grad">Without limits.</span>
          </h1>
          <p className="lede">
            Listenify plays your library, finds what you meant to search for, and keeps the music
            going. It runs on your device, respects your privacy, and stays out of your way.
          </p>
          <div className="hero-actions">
            <a
              className="btn btn-primary"
              href={LATEST_RELEASE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M4 19h16"
                />
              </svg>
              Download for iPhone
            </a>
            <a className="btn btn-ghost" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              View source
            </a>
          </div>
          <ul className="hero-points">
            <li>On-device search and intelligence</li>
            <li>No account needed for your library</li>
            <li>Bring your own music files</li>
          </ul>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="orb orb-one"></div>
          <div className="orb orb-two"></div>
          <div className="glass-player">
            <div className="gp-top">
              <span className="gp-label">Now Playing</span>
              <span className="gp-source">Listenify</span>
            </div>
            <div className="gp-art">
              <img src={asset('icon-dark.png')} alt="" width={220} height={220} />
              <div className="gp-wave">
                {Array.from({ length: 12 }).map((_, index) => (
                  <span key={index}></span>
                ))}
              </div>
            </div>
            <div className="gp-meta">
              <span className="gp-line"></span>
              <span className="gp-sub"></span>
            </div>
            <div className="gp-progress">
              <span></span>
            </div>
            <div className="gp-controls">
              <svg viewBox="0 0 24 24" width="22" height="22">
                <path fill="currentColor" d="M6 5h2v14H6zM18 5v14l-9-7z" />
              </svg>
              <span className="gp-play">
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <path fill="currentColor" d="M8 5v14l11-7z" />
                </svg>
              </span>
              <svg viewBox="0 0 24 24" width="22" height="22">
                <path fill="currentColor" d="M16 5h2v14h-2zM6 5v14l9-7z" />
              </svg>
            </div>
          </div>
          <div className="float-chip chip-automix">
            <span className="chip-dot"></span> AutoMix
          </div>
          <div className="float-chip chip-dj">
            <span className="chip-dot alt"></span> DJ
          </div>
          <div className="float-chip chip-lyrics">Lyrics translated</div>
        </div>
      </div>
    </section>
  )
}
