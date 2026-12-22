import { useTranslation } from 'react-i18next'
import { PageLink } from 'src/core/components/PageTransition'
import Swash from 'src/core/components/Swash'
import { serviceGroups } from 'src/data/services'
import { useLocale } from 'src/hooks/useLocale'
import SamplePriceNote from 'src/modules/services/SamplePriceNote'
import ServicePrice from 'src/modules/services/ServicePrice'

const ServicesSection = () => {
  const { t } = useTranslation()
  const { to } = useLocale()

  return (
    <section id='services' aria-labelledby='services-title' className='container-page grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.5fr]'>
      <div className='lg:sticky lg:top-28 lg:self-start'>
        <h2 id='services-title' className='text-section'>{t('services.title')}</h2>
        <p className='mt-5 max-w-[42ch] text-lead text-muted'>{t('services.text')}</p>
        <SamplePriceNote className='mt-6' />
        <PageLink to={to('/services/')} className='btn btn-outline mt-8'>{t('services.more')}</PageLink>
      </div>

      <div className='space-y-12'>
        {serviceGroups.map(({ id, services }) => (
          <div key={id}>
            <h3 className='text-group'>{t(`groups.${id}`)}</h3>
            <Swash className='mt-1' />
            <ul className='mt-3'>
              {services.map((service) => (
                <li key={service.id} className='flex items-baseline justify-between gap-6 border-b border-rule py-3.5'>
                  <span>{t(`service.${service.id}.name`)}</span>
                  <ServicePrice service={service} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ServicesSection
