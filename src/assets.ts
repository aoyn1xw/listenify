export const asset = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`

export const GITHUB_URL = 'https://github.com/dylans2010/Opentune'
export const WEBSITE_REPO_URL = 'https://github.com/dylans2010/listenify'
export const SITE_URL = 'https://dylans2010.github.io/listenify/'

export const VERSION = '2.0.2'

const DOWNLOAD_BASE = `${GITHUB_URL}/releases/download/v${VERSION}`
export const IOS_DOWNLOAD_URL = `${DOWNLOAD_BASE}/Listenify-${VERSION}.ipa`
export const MAC_DOWNLOAD_URL = `${DOWNLOAD_BASE}/Listenify-${VERSION}-macOS.zip`

export const CERTIFICATE_URL = 'https://dxsign.cc/purchase?register=1'
