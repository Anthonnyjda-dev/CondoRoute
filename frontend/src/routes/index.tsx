import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { AppLayout } from '../layouts/AppLayout'
import { FullPageLoader, HomeRedirect, NotFound, RequireAuth } from './guards'

// Cada página vira um pacote separado: o entregador, por exemplo, não baixa o
// painel administrativo, e o painel não baixa o Leaflet até o mapa ser usado.
const page = <T extends string>(load: () => Promise<Record<T, React.ComponentType>>, name: T) =>
  lazy(() => load().then((m) => ({ default: m[name] })))

const LoginPage = page(() => import('../pages/Login'), 'LoginPage')
const PublicRoutePage = page(() => import('../pages/PublicRoute'), 'PublicRoutePage')
const DashboardPage = page(() => import('../pages/Dashboard'), 'DashboardPage')
const PortariaPage = page(() => import('../pages/Portaria'), 'PortariaPage')
const ManagePage = page(() => import('../pages/Manage'), 'ManagePage')
const CondoDetailPage = page(() => import('../pages/CondoDetail'), 'CondoDetailPage')
const UsersPage = page(() => import('../pages/Users'), 'UsersPage')
const UserEditPage = page(() => import('../pages/UserEdit'), 'UserEditPage')
const UserDeletePage = page(() => import('../pages/UserDelete'), 'UserDeletePage')

const managers = ['superadmin', 'admin'] as const

function Managers({ children }: { children: React.ReactNode }) {
  return <RequireAuth roles={[...managers]}>{children}</RequireAuth>
}

/** As URLs são as mesmas do backend anterior, então QR Codes e favoritos seguem valendo. */
export function AppRoutes() {
  return (
    <Suspense fallback={<FullPageLoader />}>
      <Routes>
        <Route path="/" element={<HomeRedirect />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/r/:token" element={<PublicRoutePage />} />

        <Route
          element={
            <RequireAuth>
              <AppLayout />
            </RequireAuth>
          }
        >
          <Route
            path="/dashboard"
            element={
              <RequireAuth roles={[...managers]} porterRedirect>
                <DashboardPage />
              </RequireAuth>
            }
          />
          <Route path="/portaria" element={<PortariaPage />} />
          <Route path="/manage" element={<Managers><ManagePage /></Managers>} />
          <Route path="/condominios/:id" element={<Managers><CondoDetailPage /></Managers>} />
          <Route path="/usuarios" element={<Managers><UsersPage /></Managers>} />
          <Route path="/users/:id/edit" element={<Managers><UserEditPage /></Managers>} />
          <Route path="/users/:id/delete" element={<Managers><UserDeletePage /></Managers>} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  )
}
