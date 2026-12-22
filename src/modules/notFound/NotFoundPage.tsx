import { useTranslation } from 'react-i18next'
import Emblem from 'src/core/components/Emblem'
import { PageLink } from 'src/core/components/PageTransition'
import { useLocale } from 'src/hooks/useLocale'

const NotFoundPage = () => {
  const { t } = useTranslation()
  const { to } = useLocale()

  return (
    <div data-not-found className='container-page py-20'>
      <Emblem isDrawn className='w-32' />
      <h1 className='mt-8 text-section'>{t('notFound.title')}</h1>
      <p className='mt-4 max-w-[50ch] text-lead text-muted'>{t('notFound.text')}</p>
      <div className='mt-8 flex flex-wrap gap-3'>
        <PageLink to={to('/')} className='btn btn-solid'>{t('common.home')}</PageLink>
        <PageLink to={to('/services/')} className='btn btn-outline'>{t('services.title')}</PageLink>
      </div>
    </div>
  )
}

export default NotFoundPage
