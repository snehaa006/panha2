export const APP_DOWNLOAD_URL = 'https://onelink.to/qcm5vg'
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.panhacare.app'
export const APP_STORE_URL = 'https://apps.apple.com/in/app/panha-youre-not-alone/id6788672541'
export const COMMUNITY_URL = 'https://chat.whatsapp.com/IXHPmW1Ex0cDTpn9iMljwf?mode=wwt'
export const WHATSAPP_NUMBER = '919355343709'

export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
