import { useTranslation } from 'react-i18next'
import Emblem from 'src/core/components/Emblem'
import { PageLink } from 'src/core/components/PageTransition'
import Photo from 'src/core/components/Photo'
import { business } from 'src/data/business'
import { useLocale } from 'src/hooks/useLocale'

const HeroSection = () => {
  const { t } = useTranslation()
  const { to } = useLocale()

  return (
    <section className='container-page grid items-center gap-x-12 gap-y-10 pt-6 lg:grid-cols-[1.25fr_1fr] lg:pt-8'>
      <div>
        <h1 className='text-hero leading-[1.12]'>{t('hero.title')}</h1>
        <p className='mt-6 max-w-[42ch] text-lead text-muted'>{t('hero.text')}</p>
        <div className='mt-8 flex flex-wrap gap-3'>
          <PageLink to={to('/#booking')} className='btn btn-solid'>{t('common.book')}</PageLink>
          <a href={business.phone.href} className='btn btn-outline'>{business.phone.label}</a>
        </div>
        <p className='mt-6'>{t('hero.hours')}</p>
      </div>

      <div className='relative mx-auto w-full max-w-md max-lg:mb-10 lg:max-w-none'>
        <div className='relative border-6 border-iron bg-iron'>
          <Photo id='salon' isPriority sizes='(min-width: 1024px) 34rem, (min-width: 520px) 28rem, 90vw' className='max-h-[34rem]' />
          {/* The glazing bars of the salon's windows. */}
          <div aria-hidden='true' className='absolute inset-y-0 left-2/3 w-1.5 bg-iron' />
          <div aria-hidden='true' className='absolute inset-x-0 top-1/4 h-1.5 bg-iron' />
        </div>
        <div data-line-start className='absolute -bottom-14 -left-3 w-40 sm:-left-12 lg:-left-20 lg:w-52'>
          <Emblem isDrawn hasPlaque className='w-full' />
        </div>
      </div>
    </section>
  )
}

export default HeroSection
