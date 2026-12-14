import { createBrowserRouter } from 'react-router-dom'
import type { RouteObject } from 'react-router-dom'
import { Download } from 'lucide-react'

import AppShell from './App'
import type { AppLayoutConfig } from './layout/route-layout'
import { navPaths, previewPaths } from './paths'
import type { TopNavAction } from '../design-system/components/top-nav'
import { ColoursPage } from '../pages/ColoursPage'
import { ComponentPage } from '../pages/ComponentPage'
import { DesignSystemButtonsPage } from '../pages/DesignSystemButtonsPage'
import { DesignSystemTablePage } from '../pages/DesignSystemTablePage'
import { HomePage } from '../pages/HomePage'
import { LayoutPage } from '../pages/LayoutPage'
import { TablePage } from '../pages/TablePage'
import { TypographyPage } from '../pages/TypographyPage'

const downloadTopNavAction: TopNavAction[] = [
  {
    id: 'download-examples',
    icon: <Download size={16} strokeWidth={1.75} />,
    ariaLabel: 'Download examples',
  },
]

const homeLayout: AppLayoutConfig = {
  navItemId: 'home',
  topNavBreadcrumbItems: [],
  topNavCurrentBreadcrumb: 'Home',
  topNavActions: [],
}

const trackerLayout: AppLayoutConfig = {
  navItemId: 'tracker',
  topNavBreadcrumbItems: [],
  topNavCurrentBreadcrumb: 'Table',
  topNavActions: downloadTopNavAction,
}

const dashboardLayout: AppLayoutConfig = {
  navItemId: 'dashboard',
  topNavBreadcrumbItems: [],
  topNavCurrentBreadcrumb: 'Layout',
  topNavActions: downloadTopNavAction,
}

const componentsLayout: AppLayoutConfig = {
  navItemId: 'components',
  topNavBreadcrumbItems: [],
  topNavCurrentBreadcrumb: 'Components',
  topNavActions: downloadTopNavAction,
}

const coloursLayout: AppLayoutConfig = {
  navItemId: 'colours',
  topNavBreadcrumbItems: [],
  topNavCurrentBreadcrumb: 'Colours',
  topNavActions: downloadTopNavAction,
}

const typographyLayout: AppLayoutConfig = {
  navItemId: 'typography',
  topNavBreadcrumbItems: [],
  topNavCurrentBreadcrumb: 'Typography',
  topNavActions: downloadTopNavAction,
}

export const appRoutes: RouteObject[] = [
  {
    path: navPaths.home,
    element: <AppShell />,
    children: [
      {
        index: true,
        element: <HomePage />,
        handle: {
          layout: homeLayout,
        },
      },
      {
        path: navPaths.tracker,
        element: <TablePage />,
        handle: {
          layout: trackerLayout,
        },
      },
      {
        path: navPaths.dashboard,
        element: <LayoutPage />,
        handle: {
          layout: dashboardLayout,
        },
      },
      {
        path: navPaths.components,
        element: <ComponentPage />,
        handle: {
          layout: componentsLayout,
        },
      },
      {
        path: navPaths.colours,
        element: <ColoursPage />,
        handle: {
          layout: coloursLayout,
        },
      },
      {
        path: navPaths.typography,
        element: <TypographyPage />,
        handle: {
          layout: typographyLayout,
        },
      },
    ],
  },
  {
    path: previewPaths.buttons,
    element: <DesignSystemButtonsPage />,
  },
  {
    path: previewPaths.table,
    element: <DesignSystemTablePage />,
  },
]

export const router = createBrowserRouter(appRoutes, { basename: import.meta.env.BASE_URL })
