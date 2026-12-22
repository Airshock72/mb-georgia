import { useTranslation } from 'react-i18next'
import { PageLink } from 'src/core/components/PageTransition'
import Swash from 'src/core/components/Swash'
import { serviceGroups } from 'src/data/services'
import { useLocale } from 'src/hooks/useLocale'
import SamplePriceNote from 'src/modules/services/SamplePriceNote'
import ServicePrice from 'src/modules/services/ServicePrice'

const ServicesPage = () => {
  const { t } = useTranslation()
  const { to } = useLocale()

  return (
    <div className='container-page pt-6 pb-24'>
      <PageLink to={to('/#services')} className='link inline-flex min-h-11 items-center'>
        {t('services.back')}
      </PageLink>
      <h1 className='mt-6 text-section'>{t('services.title')}</h1>
      <p className='mt-5 max-w-[60ch] text-lead text-muted'>{t('services.pageText')}</p>
      <SamplePriceNote className='mt-6' />

      {serviceGroups.map(({ id, services }) => (
        <section key={id} aria-labelledby={`group-${id}`} className='mt-16 grid gap-x-12 gap-y-4 lg:grid-cols-[1fr_2.4fr]'>
          <div>
            <h2 id={`group-${id}`} className='text-group'>{t(`groups.${id}`)}</h2>
            <Swash className='mt-2' />
          </div>
          <ul className='border-t border-rule'>
            {services.map((service) => {
              const name = t(`service.${service.id}.name`)
              return (
                <li key={service.id} className='grid gap-x-8 gap-y-1 border-b border-rule py-5 sm:grid-cols-[1fr_auto]'>
                  <h3 className='font-sans text-lead font-semibold'>{name}</h3>
                  <ServicePrice service={service} />
                  <p className='max-w-[56ch] text-muted'>{t(`service.${service.id}.text`)}</p>
                  <PageLink to={to(`/?service=${service.id}#booking`)} className='link inline-flex min-h-11 items-center sm:justify-self-end'>
                    {t('common.book')}
                    <span className='sr-only'>: {name}</span>
                  </PageLink>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </div>
  )
}

export default ServicesPage
