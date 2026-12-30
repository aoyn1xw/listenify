import { APP_REPOSITORY } from '../release'

export default function Privacy() {
  return (
    <section className="privacy-section" id="privacy" tabIndex={-1} aria-labelledby="privacy-title">
      <div className="wrap section-intro">
        <h2 id="privacy-title">Built around your library.</h2>
        <div>
          <p>Play your local library without creating an account. Listenify indexes local tracks on your device so you can search them offline. Connected features can have separate sign-in requirements.</p>
          <a className="text-link" href={APP_REPOSITORY}>Browse the app source <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  )
}
