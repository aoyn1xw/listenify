import { asset, GITHUB_URL, IOS_DOWNLOAD_URL, MAC_DOWNLOAD_URL, PLAN_URL, RELEASES_URL, SITE_URL, WEBSITE_REPO_URL } from '../assets'
import { PORTAL_HREF } from '../lib/routes'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <img src={asset('icon-dark.png')} alt="" width={28} height={28} />
          <span>Listenify</span>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <a href={IOS_DOWNLOAD_URL} download rel="noopener">
            Download for iOS
          </a>
          <a href={MAC_DOWNLOAD_URL} download rel="noopener">
            Download for Mac
          </a>
          <a href={PLAN_URL} target="_blank" rel="noopener noreferrer">
            Purchase Paid Plans
          </a>
          <a href={PORTAL_HREF}>Claim Purchase Code</a>
          <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer">
            Releases
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={WEBSITE_REPO_URL} target="_blank" rel="noopener noreferrer">
            Website source
          </a>
        </nav>
        <p className="footer-note">
          © {new Date().getFullYear()} Listenify. Music. Without limits. · <a href={SITE_URL}>{SITE_URL}</a>
        </p>
      </div>
    </footer>
  )
}
