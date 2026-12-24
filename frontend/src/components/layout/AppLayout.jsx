import { Outlet, useLocation } from 'react-router-dom'
import SiteFooter from './SiteFooter'
import SiteHeader from './SiteHeader'

function AppLayout() {
  const { pathname } = useLocation()
  const hideFooter = pathname === '/login' || pathname === '/register'

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-page text-ink">
      <SiteHeader />
      <Outlet />
      {!hideFooter && <SiteFooter />}
    </div>
  )
}

export default AppLayout
