import { asset } from '../assets'

export default function Privacy() {
  return (
    <section className="section" id="privacy">
      <div className="wrap privacy-layout">
        <div className="privacy-copy reveal">
          <span className="kicker">Privacy</span>
          <h2>Your music stays yours.</h2>
          <p>
            Listenify does its thinking on your device. Search, recommendations, lyric explanations
            and listening stats are built where you listen, not on a server.
          </p>
          <div className="privacy-points">
            <div className="privacy-point">
              <div className="card-icon small">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div>
                <h3>On-device intelligence</h3>
                <p>
                  Listening data stays in a locked store on your device. It has no network code, and
                  clearing it removes it for good.
                </p>
              </div>
            </div>
            <div className="privacy-point">
              <div className="card-icon small">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="5" y="10" width="14" height="10" rx="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                </svg>
              </div>
              <div>
                <h3>No account needed</h3>
                <p>
                  Your local library works without signing in. Social features ask for an account
                  only when you open them.
                </p>
              </div>
            </div>
            <div className="privacy-point">
              <div className="card-icon small">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 19V5m0 14h16M8 15l3-4 3 2 4-6" />
                </svg>
              </div>
              <div>
                <h3>Honest numbers</h3>
                <p>
                  Rewind and Performance use real measurements only. A badge says active only when
                  that audio path is really on.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="privacy-card reveal">
          <img src={asset('icon-dark.png')} alt="" width={120} height={120} />
          <blockquote>“Music. Without limits.”</blockquote>
          <p>Built by Dylan for people who care about how their music sounds and where their data goes.</p>
        </div>
      </div>
    </section>
  )
}
