export const APP_REPOSITORY = 'https://github.com/dylans2010/Opentune'
export const SITE_REPOSITORY = 'https://github.com/dylans2010/listenify'
export const CERTIFICATE_URL = 'https://dxsign.cc/purchase?register=1'

const version = '2.0.2'
const notes = `${APP_REPOSITORY}/releases/tag/v${version}`

function packageFor(fileName: string, sizeMb: number) {
  return {
    fileName,
    sizeMb,
    url: `${APP_REPOSITORY}/releases/download/v${version}/${fileName}`,
  }
}

export const release = {
  version,
  notes,
  ios: {
    ...packageFor(`Listenify-${version}.ipa`, 73),
    minimum: 'iOS or iPadOS 26+',
    anchor: 'install-ios',
  },
  mac: {
    ...packageFor(`Listenify-${version}-macOS.zip`, 27),
    minimum: 'macOS 26+',
    anchor: 'install-mac',
  },
}
