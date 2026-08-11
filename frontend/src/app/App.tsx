import clsx from 'clsx'
import { useCallback, useState } from 'react'
import { Outlet, useMatches, useNavigate } from 'react-router-dom'

import { SideNav } from '../design-system/components/side-nav'
import { TopNav } from '../design-system/components/top-nav'
import { getActiveLayoutConfig } from './layout/route-layout'
import './layout/app-shell.css'

const SIDE_NAV_COLLAPSE_STORAGE_KEY = 'app-shell:side-nav-collapsed'
const NAV_PATH_BY_ITEM_ID: Record<string, string> = {
  components: '/components',
  colours: '/colours',
  typography: '/',
  tracker: '/table',
  dashboard: '/layout',
}

const getInitialSideNavCollapsed = (): boolean => {
  if (typeof window === 'undefined') {
    return false
  }

  const persistedValue = window.localStorage.getItem(SIDE_NAV_COLLAPSE_STORAGE_KEY)
  return persistedValue === 'true'
}

export default function AppShell() {
  const matches = useMatches()
  const navigate = useNavigate()
  const layoutConfig = getActiveLayoutConfig(matches)
  const [isNavCollapsed, setIsNavCollapsed] = useState(getInitialSideNavCollapsed)

  const onCollapsedChange = useCallback((collapsed: boolean) => {
    setIsNavCollapsed(collapsed)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(SIDE_NAV_COLLAPSE_STORAGE_KEY, String(collapsed))
    }
  }, [])

  const onNavSelect = useCallback(
    (itemId: string) => {
      navigate(NAV_PATH_BY_ITEM_ID[itemId] ?? '/')
    },
    [navigate]
  )

  const onBrandClick = useCallback(() => {
    navigate('/')
  }, [navigate])

  return (
    <div className={clsx('app-shell', isNavCollapsed && 'app-shell--collapsed')}>
      <SideNav
        className="app-shell__sidenav"
        activeItemId={layoutConfig.navItemId}
        onItemSelect={onNavSelect}
        onBrandClick={onBrandClick}
        collapsed={isNavCollapsed}
        onCollapsedChange={onCollapsedChange}
      />

      <div className="app-shell__main">
        <TopNav
          breadcrumbItems={layoutConfig.topNavBreadcrumbItems}
          currentBreadcrumb={layoutConfig.topNavCurrentBreadcrumb}
          actions={layoutConfig.topNavActions}
        />
        <main className="app-shell__content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
