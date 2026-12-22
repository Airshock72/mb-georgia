import { useTranslation } from 'react-i18next'
import { business } from 'src/data/business'
import { useLocale } from 'src/hooks/useLocale'

const VisitSection = () => {
  const { t } = useTranslation()
  const { locale } = useLocale()
  const { opens, closes } = business.hours

  return (
    <section id='visit' aria-labelledby='visit-title' className='container-page pb-20 lg:pb-28'>
      <h2 id='visit-title' className='text-section'>{t('visit.title')}</h2>
      <div className='mt-10 grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.5fr]'>
        <div className='space-y-8'>
          <div className='relative'>
            <svg data-line-end viewBox='0 0 24 24' aria-hidden='true' className='absolute top-1 -left-0.5 size-6 fill-line'>
              <path d='M12 1C7.6 1 4 4.6 4 9C4 15 12 23 12 23S20 15 20 9C20 4.6 16.4 1 12 1ZM12 12A3 3 0 1 1 12 6A3 3 0 0 1 12 12Z' />
            </svg>
            <div className='pl-9'>
              <h3 className='text-group'>{t('visit.address')}</h3>
              <address className='mt-2 not-italic'>{business.address[locale]}</address>
              <p className='text-muted'>{t('visit.metro')}</p>
              <a href={business.directionsUrl} target='_blank' rel='noreferrer' className='btn btn-solid mt-4'>{t('common.directions')}</a>
            </div>
          </div>
          <div className='pl-9'>
            <h3 className='text-group'>{t('visit.hours')}</h3>
            <p className='mt-2 tabular-nums'>
              {t('visit.everyDay')}, {opens}–{closes}
            </p>
          </div>
          <div className='pl-9'>
            <h3 className='text-group'>{t('visit.contact')}</h3>
            <ul className='mt-1'>
              <li><a href={business.phone.href} className='link inline-flex min-h-11 items-center'>{business.phone.label}</a></li>
              <li><a href={business.landline.href} className='link inline-flex min-h-11 items-center'>{business.landline.label}</a></li>
              <li><a href={`mailto:${business.email}`} className='link inline-flex min-h-11 items-center'>{business.email}</a></li>
              <li><a href={business.facebookUrl} target='_blank' rel='noreferrer' className='link inline-flex min-h-11 items-center'>Facebook</a></li>
            </ul>
          </div>
        </div>
        <div>
          <iframe
            src={`${business.mapEmbedUrl}&hl=${locale}`}
            title={t('visit.map')}
            loading='lazy'
            referrerPolicy='no-referrer-when-downgrade'
            className='h-96 w-full border-0 bg-plaster lg:h-full lg:min-h-112'
          />
          <a href={business.mapsUrl} target='_blank' rel='noreferrer' className='link mt-2 inline-flex min-h-11 items-center'>{t('visit.openMap')}</a>
        </div>
      </div>
    </section>
  )
}

export default VisitSection
