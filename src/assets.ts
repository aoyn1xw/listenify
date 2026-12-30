export const asset = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`

export const GITHUB_URL = 'https://github.com/dylans2010/Opentune'
export const RELEASES_URL = `${GITHUB_URL}/releases`
export const LATEST_RELEASE_URL = `${GITHUB_URL}/releases/latest`
export const WEBSITE_REPO_URL = 'https://github.com/dylans2010/listenify'
export const SITE_URL = 'https://dylans2010.github.io/listenify/'

export const PLAN_URL = 'https://www.patreon.com/c/buy_listenify/membership'

export const VERSION = '2.0.3'
export const MAC_VERSION = '2.0.2'

const releaseAsset = (version: string, file: string) =>
  `${RELEASES_URL}/download/v${version}/${file}`

export const IOS_DOWNLOAD_URL = releaseAsset(VERSION, `Listenify-${VERSION}.ipa`)
export const MAC_DOWNLOAD_URL = releaseAsset(MAC_VERSION, `Listenify-${MAC_VERSION}-macOS.zip`)

export const CERTIFICATE_URL = 'https://dxsign.cc/purchase?register=1'
