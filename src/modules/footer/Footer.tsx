import { useTranslation } from 'react-i18next'
import { business, isDemo } from 'src/data/business'
import { useLocale } from 'src/hooks/useLocale'

const Footer = () => {
  const { t } = useTranslation()
  const { locale } = useLocale()

  return (
    <footer className='on-iron bg-iron pt-12 pb-24 lg:pb-12 text-on-iron'>
      <div className='container-page grid gap-8 md:grid-cols-[1fr_1.2fr]'>
        <div>
          <p className='font-serif text-group'>{business.name[locale]}</p>
          <p className='mt-2 text-on-iron-muted'>{business.address[locale]}</p>
          <p className='mt-1 flex flex-wrap gap-x-6'>
            <a href={business.phone.href} className='inline-flex min-h-11 items-center hover:underline'>{business.phone.label}</a>
            <a href={business.facebookUrl} target='_blank' rel='noreferrer' className='inline-flex min-h-11 items-center hover:underline'>Facebook</a>
          </p>
        </div>
        <div className='flex flex-col gap-3 md:items-end md:text-right'>
          {isDemo && <p className='max-w-[60ch]'>{t('footer.demo')}</p>}
          <p className='text-on-iron-muted'>{t('footer.credit')}</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
