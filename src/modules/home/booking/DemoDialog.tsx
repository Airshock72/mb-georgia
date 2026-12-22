import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

interface DemoDialogProps {
  message: string
  onClose: () => void
}

/** Shown instead of WhatsApp while the site is a demo. */
const DemoDialog = ({ message, onClose }: DemoDialogProps) => {
  const { t } = useTranslation()
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    ref.current?.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby='demo-title'
      aria-describedby='demo-text'
      onClose={onClose}
      className='demo-dialog m-auto w-[min(32rem,calc(100vw-2.5rem))] border-t-6 border-line bg-page p-6 text-ink sm:p-8'
    >
      <h2 id='demo-title' className='text-group'>{t('booking.demo.title')}</h2>
      <p id='demo-text' className='mt-3'>{t('booking.demo.text')}</p>
      <h3 className='mt-6 font-sans font-semibold'>{t('booking.demo.preview')}</h3>
      <p className='mt-2 rounded-lg rounded-tl-none bg-plaster p-4 text-sm break-words whitespace-pre-line'>{message}</p>
      <button type='button' onClick={() => ref.current?.close()} className='btn btn-solid mt-6 w-full'>
        {t('common.close')}
      </button>
    </dialog>
  )
}

export default DemoDialog
