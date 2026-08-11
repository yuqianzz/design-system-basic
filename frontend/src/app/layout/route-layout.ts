import type { UIMatch } from 'react-router-dom'

import type { TopNavAction, TopNavBreadcrumbItem } from '../../design-system/components/top-nav'

export type AppNavItemId = 'tracker' | 'dashboard' | 'components' | 'colours' | 'typography'

export interface AppLayoutConfig {
  navItemId: AppNavItemId
  topNavBreadcrumbItems: TopNavBreadcrumbItem[]
  topNavCurrentBreadcrumb: string
  topNavActions?: TopNavAction[]
}

export interface AppRouteHandle {
  layout?: AppLayoutConfig
}

const defaultLayoutConfig: AppLayoutConfig = {
  navItemId: 'tracker',
  topNavBreadcrumbItems: [],
  topNavCurrentBreadcrumb: 'Table',
}

export function getActiveLayoutConfig(matches: UIMatch[]): AppLayoutConfig {
  for (let i = matches.length - 1; i >= 0; i -= 1) {
    const routeLayout = (matches[i].handle as AppRouteHandle | undefined)?.layout
    if (routeLayout) {
      return {
        ...defaultLayoutConfig,
        ...routeLayout,
        topNavBreadcrumbItems:
          routeLayout.topNavBreadcrumbItems ?? defaultLayoutConfig.topNavBreadcrumbItems,
        topNavActions: routeLayout.topNavActions ?? defaultLayoutConfig.topNavActions,
      }
    }
  }

  return defaultLayoutConfig
}
