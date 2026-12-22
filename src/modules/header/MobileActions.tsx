import { useTranslation } from 'react-i18next'
import { PageLink } from 'src/core/components/PageTransition'
import { business } from 'src/data/business'
import { useLocale } from 'src/hooks/useLocale'

const MobileActions = () => {
  const { t } = useTranslation()
  const { to } = useLocale()

  return (
    <div className='sticky bottom-0 z-30 grid grid-cols-2 gap-3 border-t border-rule bg-page px-5 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] lg:hidden'>
      <a href={business.phone.href} className='btn btn-outline px-3'>
        {t('common.call')}
      </a>
      <PageLink to={to('/#booking')} className='btn btn-solid px-3'>
        {t('common.book')}
      </PageLink>
    </div>
  )
}

export default MobileActions
