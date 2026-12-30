import { asset } from '../assets'
import Symbol from './Symbol'

const queue = [
  { title: 'After the Ridge', artist: 'North Signal', duration: '4:28' },
  { title: 'Night Ferry', artist: 'Static Harbour', duration: '3:51' },
  { title: 'Low Current', artist: 'Glass Meridian', duration: '5:06' },
]

export default function Hero() {
  return (
    <section className="hero" id="top" tabIndex={-1} aria-labelledby="hero-title">
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <p className="eyebrow hero-label"><Symbol name="library" size={17} /> Local music player</p>
          <h1 id="hero-title">A better home<br className="hero-break" /> for your music.</h1>
          <p className="hero-lede">Bring your own library. Find songs on your device, blend them with AutoMix, and follow the lyrics as you listen.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#download"><Symbol name="down" /> Download Listenify</a>
            <a className="btn btn-ghost" href="#features">Explore features <Symbol name="arrow" size={17} /></a>
          </div>
          <p className="hero-platforms"><Symbol name="phone" size={16} /> iPhone &amp; iPad <span aria-hidden="true" /> <Symbol name="laptop" size={17} /> Mac</p>
        </div>
        <figure className="hero-preview">
          <div className="player" aria-hidden="true">
            <div className="player-header">
              <div className="window-lights"><i /><i /><i /></div>
              <span>Listenify</span><Symbol name="lyrics" size={15} />
            </div>
            <div className="player-body">
              <div className="player-art">
                <img src={asset('after-the-ridge.webp')} alt="" width={768} height={768} fetchPriority="high" />
              </div>
              <div className="player-queue">
                <p>Up next</p>
                {queue.map((track, i) => (
                  <div className={i === 0 ? 'queue-track queue-current' : 'queue-track'} key={track.title}>
                    <span className={`queue-art queue-art-${i}`}>
                      {i === 0 && <img src={asset('after-the-ridge.webp')} alt="" width={32} height={32} />}
                    </span>
                    <span><strong>{track.title}</strong><small>{track.artist}</small></span>
                    <time>{track.duration}</time>
                  </div>
                ))}
                <div className="queue-mix"><Symbol name="mix" size={16} /> AutoMix</div>
              </div>
            </div>
            <div className="player-transport">
              <div className="current-track"><strong>After the Ridge</strong><small>North Signal</small></div>
              <div className="transport-controls">
                <div><Symbol name="previous" size={14} /><span><Symbol name="play" size={17} /></span><Symbol name="next" size={14} /></div>
                <div className="transport-progress"><small>1:42</small><i /><small>4:28</small></div>
              </div>
              <Symbol name="mix" size={18} />
            </div>
          </div>
          <figcaption>Now Playing concept <span aria-hidden="true">/</span> Illustrative library</figcaption>
        </figure>
      </div>
    </section>
  )
}
