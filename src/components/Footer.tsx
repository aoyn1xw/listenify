import { asset, GITHUB_URL, RELEASES_URL, WEBSITE_REPO_URL } from '../assets'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <img src={asset('icon-dark.png')} alt="" width={28} height={28} />
          <span>Listenify</span>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer">
            Releases
          </a>
          <a href={WEBSITE_REPO_URL} target="_blank" rel="noopener noreferrer">
            Website source
          </a>
        </nav>
        <p className="footer-note">© {new Date().getFullYear()} Listenify. Music. Without limits.</p>
      </div>
    </footer>
  )
}
