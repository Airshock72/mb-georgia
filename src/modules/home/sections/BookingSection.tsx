import { useTranslation } from 'react-i18next'
import BookingForm from 'src/modules/home/booking/BookingForm'

const BookingSection = () => {
  const { t } = useTranslation()

  return (
    <section id='booking' aria-labelledby='booking-title' className='bg-plaster py-16 lg:py-24'>
      <div className='container-page grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.5fr]'>
        <div>
          <h2 id='booking-title' className='text-section'>{t('booking.title')}</h2>
          <p className='mt-5 max-w-[42ch] text-lead'>{t('booking.text')}</p>
        </div>
        <BookingForm />
      </div>
    </section>
  )
}

export default BookingSection
