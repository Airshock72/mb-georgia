import type { i18n } from 'i18next'
import { business } from 'src/data/business'
import { serviceGroups, type ServiceId } from 'src/data/services'

export const FIELDS = ['name', 'phone', 'service', 'date', 'time'] as const
export type RequiredField = (typeof FIELDS)[number]
export type Booking = Record<RequiredField | 'comment', string>

const services = serviceGroups.flatMap((group) => group.services)

export const isServiceId = (value: string): value is ServiceId => services.some(({ id }) => id === value)

/** Whole hours a visit can start: from opening until an hour before closing. */
export const TIMES = Array.from(
  { length: parseInt(business.hours.closes) - parseInt(business.hours.opens) },
  (_, index) => `${parseInt(business.hours.opens) + index}:00`
)

/** Today in Tbilisi as YYYY-MM-DD, wherever the visitor is. */
export const getToday = (): string => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tbilisi' }).format(new Date())

export const readBooking = (form: HTMLFormElement): Booking => {
  const data = new FormData(form)
  const read = (name: string) => {
    const value = data.get(name)
    return typeof value === 'string' ? value.trim() : ''
  }
  return { name: read('name'), phone: read('phone'), service: read('service'), date: read('date'), time: read('time'), comment: read('comment') }
}

export const getInvalidFields = (booking: Booking): Array<RequiredField> => {
  const digits = booking.phone.replace(/\D/g, '')
  const isValid: Record<RequiredField, boolean> = {
    name: booking.name !== '',
    phone: /^[\d\s()+-]+$/.test(booking.phone) && digits.length >= 9 && digits.length <= 15,
    service: isServiceId(booking.service),
    date: booking.date >= getToday(),
    time: TIMES.includes(booking.time)
  }
  return FIELDS.filter((field) => !isValid[field])
}

export const formatMessage = ({ name, phone, service, date, time, comment }: Booking, t: i18n['t']): string => {
  const lines = [
    t('booking.message.greeting'),
    '',
    `${t('booking.name')}: ${name}`,
    `${t('booking.phone')}: ${phone}`,
    `${t('booking.service')}: ${isServiceId(service) ? t(`service.${service}.name`) : service}`,
    `${t('booking.date')}: ${date.split('-').reverse().join('.')}`,
    `${t('booking.time')}: ${time}`
  ]
  if (comment) lines.push(`${t('booking.message.comment')}: ${comment}`)
  return lines.join('\n')
}

export const getWhatsAppUrl = (message: string): string =>
  `https://wa.me/${business.whatsAppNumber}?text=${encodeURIComponent(message)}`
