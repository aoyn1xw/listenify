import { asset, GITHUB_URL, LATEST_RELEASE_URL } from '../assets'

export default function Download() {
  return (
    <section className="section alt" id="download">
      <div className="wrap download-card reveal">
        <img
          src={asset('icon.png')}
          alt="Listenify app icon"
          width={96}
          height={96}
          className="download-icon"
        />
        <h2>Get Listenify</h2>
        <p>
          The current release is <strong>Listenify 2.0.2</strong> for iPhone and iPad, with a Mac
          app in the source tree. Builds are signed with a development profile, so install them
          with a sideloading tool on a registered device.
        </p>
        <div className="download-actions">
          <a
            className="btn btn-primary"
            href={LATEST_RELEASE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Download the latest release
          </a>
          <a className="btn btn-ghost" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            Read the source on GitHub
          </a>
        </div>
        <ul className="requirements">
          <li>
            <strong>Requires</strong> iOS 26 or later
          </li>
          <li>
            <strong>Size</strong> about 73 MB
          </li>
          <li>
            <strong>Version</strong> 2.0.2
          </li>
        </ul>
      </div>
    </section>
  )
}
