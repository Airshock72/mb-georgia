import { useTranslation } from 'react-i18next'
import { isDemo } from 'src/data/business'

const SamplePriceNote = ({ className = '' }: { className?: string }) => {
  const { t } = useTranslation()
  if (!isDemo) return null

  return <p className={`max-w-[52ch] border-l-4 border-line pl-4 font-semibold ${className}`}>{t('common.samplePrices')}</p>
}

export default SamplePriceNote
