export const WHATSAPP_NUMBER = '573203228699'
export const PHONE_DISPLAY = '320 322 8699'
export const EMAIL = 'Picapiedra1369@gmail.com'

export const DEFAULT_MESSAGE =
  'Hola, estoy interesado(a) en conocer los servicios de Gas Natural Villavicencio. Me gustaría recibir información.'

export function whatsappLink(message = DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function serviceMessage(serviceTitle) {
  return `Hola, estoy interesado(a) en el servicio de "${serviceTitle}" de Gas Natural Villavicencio. Me gustaría recibir información.`
}
