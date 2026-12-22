import type { Localized } from 'src/core/types'

type SiteStatus = 'demo' | 'live'

/** 'demo' adds noindex, the footer notice, the sample price notes and the demo form notice. */
export const SITE_STATUS: SiteStatus = 'demo'
export const isDemo = (SITE_STATUS as SiteStatus) === 'demo'

export const SITE_ORIGIN = 'https://airshock72.github.io'

const COORDINATES = { latitude: 41.7496405, longitude: 44.7813539 }

/** Single source of truth for business facts, shared by the interface and the structured data. */
export const business = {
  name: { ka: 'MB ესთეტიკის სახლი', en: 'MB Aesthetics House' } satisfies Localized,
  phone: { label: '+995 591 21 00 02', href: 'tel:+995591210002' },
  landline: { label: '+995 32 290 42 16', href: 'tel:+995322904216' },
  whatsAppNumber: '995591210002',
  email: 'infomkmb@gmail.com',
  address: {
    ka: 'თორნიკე ერისთავის ქუჩა 13, თბილისი',
    en: 'Tornike Eristavi St 13, Tbilisi'
  } satisfies Localized,
  street: {
    ka: 'თორნიკე ერისთავის ქუჩა 13',
    en: 'Tornike Eristavi St 13'
  } satisfies Localized,
  coordinates: COORDINATES,
  hours: { opens: '10:00', closes: '20:00' },
  mapsUrl: 'https://maps.app.goo.gl/YcnfQvCF8KryuLYz6',
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${COORDINATES.latitude},${COORDINATES.longitude}`,
  mapEmbedUrl: 'https://www.google.com/maps?cid=11019468205603777105&z=16&output=embed',
  facebookUrl: 'https://www.facebook.com/mbestetikissaxli/'
}
