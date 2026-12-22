import { useTranslation } from 'react-i18next'
import type { Service } from 'src/data/services'

const ServicePrice = ({ service: { priceFrom, perArea } }: { service: Service }) => {
  const { t } = useTranslation()

  return <span className='shrink-0 font-semibold tabular-nums'>{t(perArea ? 'common.fromPerArea' : 'common.from', { price: priceFrom })}</span>
}

export default ServicePrice
