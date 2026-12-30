const highlights = [
  {
    name: 'Search',
    title: 'Find the song you meant.',
    description: 'Search your library by title, artist or lyrics you already have. Narrow a result with filters for artist, year or downloaded tracks.',
  },
  {
    name: 'AutoMix',
    title: 'Let one track lead into the next.',
    description: 'Blend songs together and choose how the transition feels. AutoMix can use beat and loudness information for downloaded tracks.',
  },
  {
    name: 'Lyrics',
    title: 'Follow every line.',
    description: 'Timed lyrics move with the music when available. Tap a line to jump to that part of the track, or translate the lyrics.',
  },
]

const moreFeatures = [
  { title: 'Library and playlists', description: 'Import audio, video or ZIP files. Transfer playlists by link and review tracks that could not be matched.' },
  { title: 'Playback and audio', description: 'Explore Listenify DJ, Sing, radio stations, video playback, and audio controls for equalization, stereo, dynamics and speed.' },
  { title: 'Listening history and sharing', description: 'View your listening history in Rewind and explore library sharing with Listenify Connect.' },
  { title: 'Appearance', description: 'Choose app icons, accent colors, themes, layouts and lyric styles.' },
]

export default function Features() {
  return (
    <section className="feature-section" id="features" tabIndex={-1} aria-labelledby="features-title">
      <div className="wrap">
        <div className="section-intro">
          <h2 id="features-title">From the first search<br className="wide-only" /> to the last track.</h2>
          <p>Find something to play, keep the queue moving, and get closer to the songs you love.</p>
        </div>
        <div className="feature-list">
          {highlights.map(({ name, title, description }) => (
            <article key={name}>
              <p className="feature-name">{name}</p>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <details className="more-features">
          <summary>More ways to listen</summary>
          <dl>
            {moreFeatures.map(({ title, description }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>
    </section>
  )
}
