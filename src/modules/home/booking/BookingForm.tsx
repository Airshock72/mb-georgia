import { type ReactNode, type SubmitEvent, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router'
import Icon, { type IconName } from 'src/core/components/Icon'
import { business, isDemo } from 'src/data/business'
import { serviceGroups } from 'src/data/services'
import { formatMessage, getInvalidFields, getToday, getWhatsAppUrl, isServiceId, readBooking, type RequiredField, TIMES } from 'src/modules/home/booking/booking'
import DemoDialog from 'src/modules/home/booking/DemoDialog'

const ICONS: Record<RequiredField | 'comment', IconName> = {
  name: 'person',
  phone: 'phone',
  service: 'sparkle',
  date: 'calendar',
  time: 'clock',
  comment: 'comment'
}

interface FieldBoxProps {
  name: keyof typeof ICONS
  children: ReactNode
}

const FieldBox = ({ name, children }: FieldBoxProps) => (
  <div className='field-box'>
    <Icon name={ICONS[name]} className='field-icon left-3.5' />
    {children}
    {(name === 'service' || name === 'time') && (
      <svg viewBox='0 0 20 20' fill='none' aria-hidden='true' strokeWidth='2' className='field-icon right-3.5'>
        <path d='M4 7L10 13L16 7' />
      </svg>
    )}
  </div>
)

interface FieldProps {
  name: RequiredField
  isInvalid: boolean
  children: ReactNode
}

const Field = ({ name, isInvalid, children }: FieldProps) => {
  const { t } = useTranslation()

  return (
    <div>
      <label htmlFor={`booking-${name}`} className='mb-1.5 block font-semibold'>{t(`booking.${name}`)}</label>
      <FieldBox name={name}>{children}</FieldBox>
      {isInvalid && <p id={`booking-${name}-error`} className='mt-1.5 text-danger'>{t(`booking.errors.${name}`)}</p>}
    </div>
  )
}

const BookingForm = () => {
  const { t } = useTranslation()
  const [searchParams] = useSearchParams()
  const formRef = useRef<HTMLFormElement>(null)
  const [invalid, setInvalid] = useState<Array<RequiredField>>([])
  const [message, setMessage] = useState('')
  const requestedService = searchParams.get('service') ?? ''

  useEffect(() => {
    const select = formRef.current?.elements.namedItem('service')
    if (select instanceof HTMLSelectElement && isServiceId(requestedService)) select.value = requestedService
  }, [requestedService])

  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const booking = readBooking(form)
    const invalidFields = getInvalidFields(booking)
    setInvalid(invalidFields)

    if (invalidFields.length > 0) {
      const first = form.elements.namedItem(invalidFields[0])
      if (first instanceof HTMLElement) first.focus()
      return
    }

    const text = formatMessage(booking, t)
    setMessage(text)
    if (!isDemo) window.open(getWhatsAppUrl(text), '_blank', 'noopener')
  }

  const getProps = (name: RequiredField) => ({
    id: `booking-${name}`,
    name,
    required: true,
    className: 'field',
    'aria-invalid': invalid.includes(name),
    'aria-describedby': invalid.includes(name) ? `booking-${name}-error` : undefined,
    onChange: () => {
      setInvalid(invalid.filter((field) => field !== name))
    }
  })

  return (
    <>
      <form ref={formRef} noValidate onSubmit={onSubmit} className='grid gap-5 sm:grid-cols-2'>
        <Field name='name' isInvalid={invalid.includes('name')}>
          <input {...getProps('name')} type='text' autoComplete='name' maxLength={80} placeholder={t('booking.placeholders.name')} />
        </Field>
        <Field name='phone' isInvalid={invalid.includes('phone')}>
          <input {...getProps('phone')} type='tel' autoComplete='tel' maxLength={24} placeholder='5XX XX XX XX' />
        </Field>
        <div className='sm:col-span-2'>
          <Field name='service' isInvalid={invalid.includes('service')}>
            <select {...getProps('service')} defaultValue=''>
              <option value='' disabled>{t('booking.chooseService')}</option>
              {serviceGroups.map(({ id, services }) => (
                <optgroup key={id} label={t(`groups.${id}`)}>
                  {services.map((service) => (
                    <option key={service.id} value={service.id}>{t(`service.${service.id}.name`)}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </Field>
        </div>
        <Field name='date' isInvalid={invalid.includes('date')}>
          <input {...getProps('date')} type='date' onFocus={(event) => { event.currentTarget.min = getToday() }} />
        </Field>
        <Field name='time' isInvalid={invalid.includes('time')}>
          <select {...getProps('time')} defaultValue=''>
            <option value='' disabled>{t('booking.chooseTime')}</option>
            {TIMES.map((time) => <option key={time}>{time}</option>)}
          </select>
        </Field>
        <div className='sm:col-span-2'>
          <label htmlFor='booking-comment' className='mb-1.5 block font-semibold'>{t('booking.comment')}</label>
          <FieldBox name='comment'>
            <textarea id='booking-comment' name='comment' rows={3} maxLength={500} placeholder={t('booking.placeholders.comment')} className='field' />
          </FieldBox>
        </div>
        <button type='submit' className='btn btn-solid sm:col-span-2 sm:justify-self-start'>{t('booking.submit')}</button>
      </form>

      {!isDemo && message && (
        <p role='status' className='lg:col-start-2'>
          {t('booking.fallback')}{' '}
          <a href={getWhatsAppUrl(message)} target='_blank' rel='noreferrer' className='underline'>{t('booking.openWhatsApp')}</a>{' '}
          {t('booking.orCall')} <a href={business.phone.href} className='underline'>{business.phone.label}</a>
        </p>
      )}
      {isDemo && message && <DemoDialog message={message} onClose={() => { setMessage('') }} />}
    </>
  )
}

export default BookingForm
