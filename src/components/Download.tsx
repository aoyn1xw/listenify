import {
  asset,
  GITHUB_URL,
  IOS_DOWNLOAD_URL,
  LATEST_RELEASE_URL,
  MAC_DOWNLOAD_URL,
  MAC_VERSION,
  RELEASES_URL,
  SITE_URL,
  VERSION,
} from '../assets'
import { PORTAL_HREF } from '../lib/routes'
import Seller from './Seller'

export default function Download() {
  return (
    <section className="section alt" id="download">
      <div className="wrap">
        <div className="section-head reveal download-head">
          <span className="kicker">Download</span>
          <h2>Get Listenify</h2>
          <p>
            Version {VERSION} is ready for iPhone, iPad and Mac. Pick your device and the download
            starts straight from GitHub Releases.
          </p>
        </div>

        <div className="platform-grid">
          <article className="platform-card reveal">
            <div className="platform-top">
              <img src={asset('icon.png')} alt="" width={72} height={72} className="platform-icon" />
              <span className="platform-tag">Latest · v{VERSION}</span>
            </div>
            <h3>iPhone &amp; iPad</h3>
            <p>
              The full Listenify app for iOS. Download the .ipa, then sign and install it with
              your own certificate using the short guide below.
            </p>
            <ul className="requirements">
              <li>
                <strong>Requires</strong> iOS 18 or later
              </li>
              <li>
                <strong>Size</strong> about 77 MB
              </li>
              <li>
                <strong>Includes</strong> Apple Watch app
              </li>
            </ul>
            <a
              className="btn btn-primary platform-btn"
              href={IOS_DOWNLOAD_URL}
              download
              rel="noopener"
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
              Download .ipa
            </a>
            <span className="platform-file">Listenify-{VERSION}.ipa</span>
          </article>

          <article className="platform-card reveal">
            <div className="platform-top">
              <img
                src={asset('icon-dark.png')}
                alt=""
                width={72}
                height={72}
                className="platform-icon"
              />
              <span className="platform-tag muted-tag">v{MAC_VERSION} · Mac</span>
            </div>
            <h3>Mac</h3>
            <p>
              The Listenify Mac app. Unzip it, move Listenify to Applications, then open it. The
              build is not notarized, so use Open Anyway in macOS if the system asks.
            </p>
            <ul className="requirements">
              <li>
                <strong>Requires</strong> macOS 26 or later
              </li>
              <li>
                <strong>Format</strong> .zip with the .app inside
              </li>
              <li>
                <strong>Release</strong> v{MAC_VERSION}
              </li>
            </ul>
            <a
              className="btn btn-primary platform-btn"
              href={MAC_DOWNLOAD_URL}
              download
              rel="noopener"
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
              Download for Mac
            </a>
            <span className="platform-file">Listenify-{MAC_VERSION}-macOS.zip</span>
          </article>
        </div>

        <Seller />

        <div className="download-foot reveal">
          <p className="download-post">
            Bought a paid plan on Patreon?{' '}
            <a href={PORTAL_HREF}>Claim your purchase code</a> with your Listenify account, then
            redeem it in the app.
          </p>
          <div className="download-foot-actions">
            <a
              className="btn btn-ghost"
              href={RELEASES_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              All releases on GitHub
            </a>
            <a
              className="btn btn-ghost"
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Read the source on GitHub
            </a>
          </div>
          <p>
            Every download comes from{' '}
            <a href={LATEST_RELEASE_URL} target="_blank" rel="noopener noreferrer">
              github.com/dylans2010/Opentune/releases
            </a>
            .
          </p>
          <p>
            Site: <a href={SITE_URL}>{SITE_URL}</a>
          </p>
        </div>
      </div>
    </section>
  )
}
