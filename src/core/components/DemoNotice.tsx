import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Icon from 'src/core/components/Icon'
import { isDemo } from 'src/data/business'

/** Stays in the corner until closed. The footer always repeats that this is a demo. */
const DemoNotice = () => {
  const { t } = useTranslation()
  const [isClosed, setIsClosed] = useState(false)

  if (!isDemo || isClosed) return null

  return (
    <aside
      aria-label={t('booking.demo.title')}
      className='fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] left-4 z-30 flex items-center gap-3 rounded-full border border-line bg-iron pl-4 text-on-iron on-iron lg:bottom-6 lg:left-6'
    >
      <span aria-hidden='true' className='demo-pulse size-2.5 shrink-0 rounded-full bg-line' />
      <p className='text-sm font-semibold'>{t('booking.demo.title')}</p>
      <button
        type='button'
        aria-label={t('common.close')}
        onClick={() => { setIsClosed(true) }}
        className='grid size-11 cursor-pointer place-items-center rounded-full text-on-iron-muted hover:text-on-iron'
      >
        <Icon name='close' className='size-4 stroke-current' />
      </button>
    </aside>
  )
}

export default DemoNotice
