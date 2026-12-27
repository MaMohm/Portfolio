import { Suspense, lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { LocaleProvider } from '@context/LocaleContext'
import { Header } from '@components/Header/Header'
import { Footer } from '@components/Footer/Footer'
import { PageSkeleton } from '@components/Skeleton/Skeleton'
import { ErrorBoundary } from '@components/ErrorBoundary/ErrorBoundary'
import { RouteScroll } from '@components/RouteScroll/RouteScroll'
import { Home } from '@pages/Home'

const LegalMentions = lazy(() =>
  import('@pages/LegalMentions').then((m) => ({ default: m.LegalMentions })),
)
const Privacy = lazy(() =>
  import('@pages/Privacy').then((m) => ({ default: m.Privacy })),
)
const Terms = lazy(() =>
  import('@pages/Terms').then((m) => ({ default: m.Terms })),
)
const NotFound = lazy(() =>
  import('@pages/NotFound').then((m) => ({ default: m.NotFound })),
)
const ServerError = lazy(() =>
  import('@pages/ServerError').then((m) => ({ default: m.ServerError })),
)
const AdminLogin = lazy(() =>
  import('@pages/admin/AdminLogin').then((m) => ({ default: m.AdminLogin })),
)
const AdminDashboard = lazy(() =>
  import('@pages/admin/AdminDashboard').then((m) => ({ default: m.AdminDashboard })),
)

export function App() {
  return (
    <LocaleProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <a href="#main-content" className="skip-link">
          Aller au contenu principal
        </a>
        <RouteScroll />
        <Header />
        <ErrorBoundary>
          <Suspense fallback={<PageSkeleton />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/mentions-legales" element={<LegalMentions />} />
              <Route path="/confidentialite" element={<Privacy />} />
              <Route path="/conditions-utilisation" element={<Terms />} />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/500" element={<ServerError />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
        <Footer />
      </BrowserRouter>
    </LocaleProvider>
  )
}
