import { useTranslation } from 'react-i18next'
import { PageLink } from 'src/core/components/PageTransition'
import Photo from 'src/core/components/Photo'
import { useLocale } from 'src/hooks/useLocale'

const QUESTIONS = [
  { question: 'laser.q1', answer: 'laser.a1' },
  { question: 'laser.q2', answer: 'laser.a2' },
  { question: 'laser.q3', answer: 'laser.a3' }
] as const

const LaserSection = () => {
  const { t } = useTranslation()
  const { to } = useLocale()

  return (
    <section id='laser' aria-labelledby='laser-title' className='on-iron bg-iron text-on-iron'>
      <div className='container-page grid items-center gap-x-16 gap-y-10 py-16 md:grid-cols-[1fr_1.5fr] lg:py-0'>
        <div className='max-md:aspect-square w-full lg:-my-14 lg:max-w-sm'>
          <Photo id='laser' sizes='(min-width: 1024px) 24rem, (min-width: 768px) 36vw, 90vw' />
        </div>
        <div className='lg:py-20'>
          <h2 id='laser-title' className='text-section'>{t('laser.title')}</h2>
          <p className='mt-5 max-w-[56ch] text-lead text-on-iron-muted'>{t('laser.text')}</p>
          <div className='mt-8 border-t border-iron-soft'>
            {QUESTIONS.map(({ question, answer }) => (
              <details key={question} name='laser-questions' className='accordion group border-b border-iron-soft'>
                <summary className='flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold [&::-webkit-details-marker]:hidden'>
                  {t(question)}
                  <svg viewBox='0 0 20 20' fill='none' aria-hidden='true' strokeWidth='2' className='size-5 shrink-0 stroke-line transition-transform duration-350 group-open:rotate-180'>
                    <path d='M4 7L10 13L16 7' />
                  </svg>
                </summary>
                <div className='min-h-0 overflow-hidden'>
                  <p className='max-w-[60ch] pb-5 text-on-iron-muted'>{t(answer)}</p>
                </div>
              </details>
            ))}
          </div>
          <PageLink to={to('/?service=laser#booking')} className='btn mt-8 border-line bg-line text-[#1d1520] hover:bg-transparent hover:text-on-iron'>
            {t('laser.book')}
          </PageLink>
        </div>
      </div>
    </section>
  )
}

export default LaserSection
