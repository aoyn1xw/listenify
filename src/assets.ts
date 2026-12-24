export const asset = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`

export const GITHUB_URL = 'https://github.com/dylans2010/Opentune'
export const WEBSITE_REPO_URL = 'https://github.com/dylans2010/listenify.github.io'
export const SITE_URL = 'https://dylans2010.github.io/listenify.github.io/'

export const VERSION = '2.0.2'

// Direct download links to the GitHub release assets, not the release pages.
const DOWNLOAD_BASE = `${GITHUB_URL}/releases/download/v${VERSION}`
export const IOS_DOWNLOAD_URL = `${DOWNLOAD_BASE}/Listenify-${VERSION}.ipa`
export const MAC_DOWNLOAD_URL = `${DOWNLOAD_BASE}/Listenify-${VERSION}-macOS.zip`
