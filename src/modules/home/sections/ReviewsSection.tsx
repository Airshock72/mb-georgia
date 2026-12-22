import { useTranslation } from 'react-i18next'
import { business } from 'src/data/business'
import { reviews } from 'src/data/reviews'
import { useLocale } from 'src/hooks/useLocale'

const ReviewsSection = () => {
  const { t } = useTranslation()
  const { locale } = useLocale()

  return (
    <section id='reviews' aria-labelledby='reviews-title' className='container-page'>
      <h2 id='reviews-title' className='text-section'>{t('reviews.title')}</h2>
      <div className='mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-2'>
        {reviews.map(({ id, author, text }, index) => (
          <figure key={id} className={index === 0 ? 'lg:col-span-2' : ''}>
            <blockquote lang='ka' className={`font-serif leading-snug ${index === 0 ? 'max-w-[24em] text-section' : 'text-group'}`}>
              <p>{text}</p>
            </blockquote>
            {locale === 'en' && (
              <p className='mt-4 max-w-[60ch] text-muted'>
                {t('reviews.translated')}: {t(`reviews.text.${id}`)}
              </p>
            )}
            <figcaption className='mt-4'>
              <span className='font-semibold'>{author}</span>
              <span className='block text-muted'>{t('reviews.source')}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <a href={business.mapsUrl} target='_blank' rel='noreferrer' className='link mt-10 inline-flex min-h-11 items-center'>
        {t('reviews.all')}
      </a>
    </section>
  )
}

export default ReviewsSection
