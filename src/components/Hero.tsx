import { asset } from '../assets'

export default function Hero() {
  return (
    <section className="hero wrap" id="top" tabIndex={-1} aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="hero-platforms">A music player for iPhone, iPad and Mac</p>
        <h1 id="hero-title">Your music,<br />on repeat<span>.</span></h1>
        <p className="hero-lede">
          Bring your own library. Find the track you had in mind, blend it into the next,
          and follow the lyrics as you listen.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#download">Get Listenify <span aria-hidden="true">↓</span></a>
          <a className="text-link" href="#features">Explore features</a>
        </div>
      </div>
      <figure className="hero-media" aria-hidden="true">
        <div className="sleeve">
          <div className="record">
            <img className="record-label" src={asset('record-label.webp')} alt="" width={144} height={144} />
          </div>
        </div>
      </figure>
    </section>
  )
}
