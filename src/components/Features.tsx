import type { ReactNode } from 'react'

type IconProps = { children: ReactNode }

function Icon({ children }: IconProps) {
  return (
    <div className="card-icon">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {children}
      </svg>
    </div>
  )
}

type Feature = {
  title: string
  body: ReactNode
  icon: ReactNode
  wide?: boolean
}

const features: Feature[] = [
  {
    title: 'Search, rebuilt from the ground up',
    wide: true,
    icon: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </>
    ),
    body: (
      <>
        <p>
          A search engine written for Listenify reads what you typed and finds what you meant.
          Typos are fine. Exact matches come first. Filters like <code>artist:</code>,{' '}
          <code>year:</code> and <code>is:downloaded</code> narrow the list, and search covers
          lyrics you already have.
        </p>
        <ul className="ticks">
          <li>Index on your device, so it works offline</li>
          <li>Learns the results you pick for a search</li>
          <li>No recommendation shelves in Search</li>
        </ul>
      </>
    ),
  },
  {
    title: 'Listenify DJ',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="2.5" />
        <path d="M12 3v4m0 10v4M3 12h4m10 0h4" />
      </>
    ),
    body: (
      <p>
        A session that keeps going. The DJ picks a direction, fills the queue from the catalogue or
        your library, and can speak between songs. Ask it to Change It Up whenever you want a new
        turn.
      </p>
    ),
  },
  {
    title: 'AutoMix',
    icon: <path d="M3 12h4l3-7 4 14 3-7h4" />,
    body: (
      <p>
        Songs blend into each other while you hear both. For downloaded songs, AutoMix can skip
        silence, land on a beat and match loudness. Choose the length, curves and presets, or tune
        one pair.
      </p>
    ),
  },
  {
    title: 'Lyrics that keep up',
    icon: <path d="M4 6h16M4 11h10M4 16h13M4 21h8" />,
    body: (
      <p>
        Timed lyrics move with the music. Tap a line to seek to it. Translate lyrics into your
        language, and let Explain Lyrics tell you what a song is about, on your device.
      </p>
    ),
  },
  {
    title: 'Sing',
    icon: (
      <>
        <rect x="9" y="3" width="6" height="11" rx="3" />
        <path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8" />
      </>
    ),
    body: (
      <p>
        Turn the vocals down or off and sing along. Separation runs on your device, only when you
        ask. With Sing Camera, record yourself singing with the timed lyrics over the video.
      </p>
    ),
  },
  {
    title: 'Listenify Rewind',
    icon: <path d="M4 20V10m6 10V4m6 16v-7m4 7V8" />,
    body: (
      <p>
        See how you really listen. Every number in Rewind comes from your own plays, so what you
        see is what happened. Nothing is estimated.
      </p>
    ),
  },
  {
    title: 'Listenify Connect',
    wide: true,
    icon: (
      <>
        <rect x="3" y="5" width="12" height="14" rx="2" />
        <rect x="17" y="8" width="4" height="8" rx="1" />
        <path d="M7 15V9" />
      </>
    ),
    body: (
      <p>
        Pair your iPhone, iPad and Mac to share your library and settings, and see what is playing
        on the other device. Music Drop sends a song to someone nearby over your local network.
      </p>
    ),
  },
  {
    title: 'Transfer playlists',
    icon: <path d="M4 8h14m0 0-4-4m4 4-4 4M20 16H6m0 0 4 4m-4-4 4-4" />,
    body: (
      <p>
        Paste a playlist link from Spotify, Apple Music, Deezer, YouTube and more. Listenify finds
        the songs and brings them over. A song that cannot be matched is reported, never swapped.
      </p>
    ),
  },
  {
    title: 'Listenify Audio Experience',
    icon: (
      <>
        <path d="M4 6h16M4 12h16M4 18h16" />
        <circle cx="9" cy="6" r="2" />
        <circle cx="15" cy="12" r="2" />
        <circle cx="7" cy="18" r="2" />
      </>
    ),
    body: (
      <p>
        An equalizer, stereo tools, dynamics, reverb and speed, plus UltraLoud for quiet tracks.
        Sound Quality shows Lossless, Dolby Atmos and Spatial Audio, and says active only when it
        is.
      </p>
    ),
  },
  {
    title: 'Make it yours',
    icon: (
      <>
        <path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-.5-2 1-2h2a3 3 0 0 0 3-3c0-5-3.5-11-8-11Z" />
        <circle cx="8" cy="11" r="1.2" />
        <circle cx="11.5" cy="7.5" r="1.2" />
        <circle cx="15.5" cy="10" r="1.2" />
      </>
    ),
    body: (
      <p>
        Accent colors, themes, layouts, icons and lyric styles live in one place. Hand the accent
        to the song: Listenify can take its color from the cover art.
      </p>
    ),
  },
]

const pills = [
  'Radio stations',
  'Music Haptics',
  'Video playback',
  'Downloads',
  'Mood Stations',
  'Generate Playlist',
  'Screenshot share cards',
  'Import audio, video and ZIP',
  'Widgets & Siri',
  'Concerts near you',
]

export default function Features() {
  return (
    <section className="section" id="features">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="kicker">Features</span>
          <h2>Everything a player should do.</h2>
          <p>Listenify covers the whole listening day, from the first search to the last song of the night.</p>
        </div>

        <div className="bento">
          {features.map((feature) => (
            <article key={feature.title} className={`card reveal${feature.wide ? ' card-wide' : ''}`}>
              <Icon>{feature.icon}</Icon>
              <h3>{feature.title}</h3>
              {feature.body}
            </article>
          ))}
        </div>

        <div className="pill-row reveal" aria-label="More features">
          {pills.map((pill) => (
            <span key={pill} className="pill">
              {pill}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
