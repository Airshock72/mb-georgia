import { useTranslation } from 'react-i18next'
import WindowPhoto from 'src/core/components/WindowPhoto'

const HouseSection = () => {
  const { t } = useTranslation()

  return (
    <section id='house' aria-labelledby='house-title' className='container-page'>
      <div className='grid gap-3 sm:gap-5 grid-cols-2 lg:grid-cols-12'>
        <div className='col-span-2 mb-6 lg:col-span-5 lg:mb-0 lg:self-center lg:pr-8'>
          <h2 id='house-title' className='text-section'>{t('house.title')}</h2>
          <p className='mt-5 max-w-[42ch] text-lead text-muted'>{t('house.text')}</p>
        </div>
        <WindowPhoto id='facade' sizes='(min-width: 1024px) 42rem, 90vw' className='col-span-2 aspect-10/7 lg:col-span-7' />
        <WindowPhoto id='window' sizes='(min-width: 1024px) 28rem, 45vw' className='aspect-4/5 lg:col-span-4' />
        <WindowPhoto id='manicure' sizes='(min-width: 1024px) 28rem, 45vw' className='aspect-4/5 lg:col-span-4' />
        <WindowPhoto id='entrance' sizes='(min-width: 1024px) 28rem, 90vw' className='col-span-2 aspect-square lg:col-span-4 lg:aspect-4/5' />
        <WindowPhoto id='coffee' sizes='(min-width: 1024px) 42rem, 90vw' className='col-span-2 aspect-5/3 lg:col-span-8 lg:aspect-auto lg:h-96' />
        <WindowPhoto id='emblem' sizes='(min-width: 1024px) 28rem, 90vw' className='col-span-2 aspect-5/3 lg:col-span-4 lg:aspect-auto lg:h-96' />
      </div>
    </section>
  )
}

export default HouseSection
