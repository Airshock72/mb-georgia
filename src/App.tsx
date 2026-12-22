import { type ComponentType, useEffect } from 'react'
import { I18nextProvider } from 'react-i18next'
import { PageTransitionProvider } from 'src/core/components/PageTransition'
import { i18nByLocale } from 'src/core/i18n'
import { getPageId, type PageId, updateHead } from 'src/core/seo'
import { useLocale } from 'src/hooks/useLocale'
import { useScrollPosition } from 'src/hooks/useScrollPosition'
import PublicLayout from 'src/layouts/PublicLayout'
import HomePage from 'src/modules/home/HomePage'
import NotFoundPage from 'src/modules/notFound/NotFoundPage'
import ServicesPage from 'src/modules/services/ServicesPage'

const pages: Record<PageId, ComponentType> = { home: HomePage, services: ServicesPage, notFound: NotFoundPage }

const App = () => {
  const { locale, page } = useLocale()
  const id = getPageId(page)
  const Page = pages[id]
  useScrollPosition()

  useEffect(() => {
    updateHead(id, page, locale)
  }, [id, page, locale])

  return (
    <I18nextProvider i18n={i18nByLocale[locale]}>
      <PageTransitionProvider>
        <PublicLayout>
          <Page />
        </PublicLayout>
      </PageTransitionProvider>
    </I18nextProvider>
  )
}

export default App
