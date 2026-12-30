import { asset } from '../assets'
import { APP_REPOSITORY, SITE_REPOSITORY, release } from '../release'

export default function Footer() {
  return (
    <footer className="wrap site-footer">
      <a className="brand" href="#top">
        <img src={asset('mark.webp')} alt="" width={28} height={28} />
        Listenify
      </a>
      <nav aria-label="Footer">
        <a href={`#${release.ios.anchor}`}>iPhone &amp; iPad installation</a>
        <a href={`#${release.mac.anchor}`}>Mac installation</a>
        <a href={APP_REPOSITORY}>App source</a>
        <a href={SITE_REPOSITORY}>Website source</a>
      </nav>
    </footer>
  )
}
