import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import BackToTop from 'src/core/components/BackToTop'
import DemoNotice from 'src/core/components/DemoNotice'
import Footer from 'src/modules/footer/Footer'
import Header from 'src/modules/header/Header'
import MobileActions from 'src/modules/header/MobileActions'

const PublicLayout = ({ children }: { children: ReactNode }) => {
  const { t } = useTranslation()

  return (
    <>
      <a href='#main' className='btn btn-solid fixed top-2 left-2 z-50 -translate-y-20 focus:translate-y-0'>
        {t('common.skip')}
      </a>
      <Header />
      <main id='main' tabIndex={-1} className='outline-none'>
        {children}
      </main>
      <Footer />
      <DemoNotice />
      <BackToTop />
      <MobileActions />
    </>
  )
}

export default PublicLayout
