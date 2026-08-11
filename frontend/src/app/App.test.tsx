import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'

import AppShell from './App'
import { ColoursPage } from '../pages/ColoursPage'
import { ComponentPage } from '../pages/ComponentPage'
import { LayoutPage } from '../pages/LayoutPage'
import { TablePage } from '../pages/TablePage'
import { TypographyPage } from '../pages/TypographyPage'

const trackerRouteHandle = {
  layout: {
    navItemId: 'tracker' as const,
    topNavBreadcrumbItems: [],
    topNavCurrentBreadcrumb: 'Table',
  },
}

const dashboardRouteHandle = {
  layout: {
    navItemId: 'dashboard' as const,
    topNavBreadcrumbItems: [],
    topNavCurrentBreadcrumb: 'Layout',
  },
}

const componentsRouteHandle = {
  layout: {
    navItemId: 'components' as const,
    topNavBreadcrumbItems: [],
    topNavCurrentBreadcrumb: 'Components',
  },
}

const coloursRouteHandle = {
  layout: {
    navItemId: 'colours' as const,
    topNavBreadcrumbItems: [],
    topNavCurrentBreadcrumb: 'Colours',
  },
}

const typographyRouteHandle = {
  layout: {
    navItemId: 'typography' as const,
    topNavBreadcrumbItems: [],
    topNavCurrentBreadcrumb: 'Typography',
  },
}

const buildRouter = (initialEntries: string[]) =>
  createMemoryRouter(
    [
      {
        path: '/',
        element: <AppShell />,
        children: [
          {
            index: true,
            element: <TypographyPage />,
            handle: typographyRouteHandle,
          },
          {
            path: 'table',
            element: <TablePage />,
            handle: trackerRouteHandle,
          },
          {
            path: 'layout',
            element: <LayoutPage />,
            handle: dashboardRouteHandle,
          },
          {
            path: 'components',
            element: <ComponentPage />,
            handle: componentsRouteHandle,
          },
          {
            path: 'colours',
            element: <ColoursPage />,
            handle: coloursRouteHandle,
          },
          {
            path: 'typography',
            element: <TypographyPage />,
            handle: typographyRouteHandle,
          },
        ],
      },
    ],
    { initialEntries }
  )

const getShellSideNav = () => {
  const sideNav = screen
    .getAllByRole('navigation', { name: 'Side navigation' })
    .find((node) => node.classList.contains('app-shell__sidenav'))

  if (!sideNav) {
    throw new Error('App shell side navigation was not found.')
  }

  return sideNav
}

beforeEach(() => {
  window.localStorage.clear()
})

describe('App layout shell', () => {
  it('renders shell + typography home on /', () => {
    const router = buildRouter(['/'])

    render(<RouterProvider router={router} />)

    expect(getShellSideNav()).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /design system typography/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Typography' })).toHaveClass(
      'ds-sidenav-item--active'
    )
  })

  it('shows dashboard as active and breadcrumb with current page only on /layout', () => {
    const router = buildRouter(['/layout'])

    render(<RouterProvider router={router} />)

    expect(screen.getByRole('button', { name: 'Layout' })).toHaveClass('ds-sidenav-item--active')
    expect(screen.getByRole('button', { name: 'Table' })).not.toHaveClass('ds-sidenav-item--active')
    const breadcrumb = screen.getByRole('navigation', { name: 'Breadcrumb' })
    expect(screen.queryByRole('link', { name: 'Table' })).not.toBeInTheDocument()
    expect(within(breadcrumb).getByText('Layout')).toHaveAttribute('aria-current', 'page')
  })

  it('shows components as active and breadcrumb with current page only on /components', () => {
    const router = buildRouter(['/components'])

    render(<RouterProvider router={router} />)

    expect(screen.getByRole('button', { name: 'Components' })).toHaveClass(
      'ds-sidenav-item--active'
    )
    expect(screen.getByRole('button', { name: 'Table' })).not.toHaveClass('ds-sidenav-item--active')
    expect(screen.getByRole('button', { name: 'Layout' })).not.toHaveClass(
      'ds-sidenav-item--active'
    )
    const breadcrumb = screen.getByRole('navigation', { name: 'Breadcrumb' })
    expect(screen.queryByRole('link', { name: 'Table' })).not.toBeInTheDocument()
    expect(within(breadcrumb).getByText('Components')).toHaveAttribute('aria-current', 'page')
  })

  it('shows colours as active and breadcrumb with current page only on /colours', () => {
    const router = buildRouter(['/colours'])

    render(<RouterProvider router={router} />)

    expect(screen.getByRole('button', { name: 'Colours' })).toHaveClass('ds-sidenav-item--active')
    expect(screen.getByRole('button', { name: 'Components' })).not.toHaveClass(
      'ds-sidenav-item--active'
    )
    expect(screen.getByRole('button', { name: 'Table' })).not.toHaveClass('ds-sidenav-item--active')
    expect(screen.getByRole('button', { name: 'Layout' })).not.toHaveClass(
      'ds-sidenav-item--active'
    )
    const breadcrumb = screen.getByRole('navigation', { name: 'Breadcrumb' })
    expect(screen.queryByRole('link', { name: 'Table' })).not.toBeInTheDocument()
    expect(within(breadcrumb).getByText('Colours')).toHaveAttribute('aria-current', 'page')
  })

  it('shows typography as active and breadcrumb with current page only on /typography', () => {
    const router = buildRouter(['/typography'])

    render(<RouterProvider router={router} />)

    expect(screen.getByRole('button', { name: 'Typography' })).toHaveClass(
      'ds-sidenav-item--active'
    )
    expect(screen.getByRole('button', { name: 'Components' })).not.toHaveClass(
      'ds-sidenav-item--active'
    )
    expect(screen.getByRole('button', { name: 'Colours' })).not.toHaveClass(
      'ds-sidenav-item--active'
    )
    expect(screen.getByRole('button', { name: 'Table' })).not.toHaveClass('ds-sidenav-item--active')
    expect(screen.getByRole('button', { name: 'Layout' })).not.toHaveClass(
      'ds-sidenav-item--active'
    )
    const breadcrumb = screen.getByRole('navigation', { name: 'Breadcrumb' })
    expect(screen.queryByRole('link', { name: 'Table' })).not.toBeInTheDocument()
    expect(within(breadcrumb).getByText('Typography')).toHaveAttribute('aria-current', 'page')
  })

  it('keeps Typography as current crumb text on home (not link)', () => {
    const router = buildRouter(['/'])

    render(<RouterProvider router={router} />)

    const breadcrumb = screen.getByRole('navigation', { name: 'Breadcrumb' })
    expect(screen.queryByRole('link', { name: 'Typography' })).not.toBeInTheDocument()
    expect(within(breadcrumb).getByText('Typography')).toHaveAttribute('aria-current', 'page')
  })

  it('navigates from tracker to dashboard when clicking side nav', async () => {
    const user = userEvent.setup()
    const router = buildRouter(['/table'])

    render(<RouterProvider router={router} />)
    await user.click(screen.getByRole('button', { name: 'Layout' }))

    expect(screen.getByRole('button', { name: 'Layout' })).toHaveClass('ds-sidenav-item--active')
    expect(screen.getByRole('heading', { name: 'Layout' })).toBeInTheDocument()
  })

  it('navigates from tracker to components when clicking side nav', async () => {
    const user = userEvent.setup()
    const router = buildRouter(['/table'])

    render(<RouterProvider router={router} />)
    await user.click(screen.getByRole('button', { name: 'Components' }))

    expect(screen.getByRole('button', { name: 'Components' })).toHaveClass(
      'ds-sidenav-item--active'
    )
    const breadcrumb = screen.getByRole('navigation', { name: 'Breadcrumb' })
    expect(within(breadcrumb).getByText('Components')).toHaveAttribute('aria-current', 'page')
  })

  it('navigates from tracker to colours when clicking side nav', async () => {
    const user = userEvent.setup()
    const router = buildRouter(['/table'])

    render(<RouterProvider router={router} />)
    await user.click(screen.getByRole('button', { name: 'Colours' }))

    expect(screen.getByRole('button', { name: 'Colours' })).toHaveClass('ds-sidenav-item--active')
    expect(screen.getByRole('heading', { name: 'Colours' })).toBeInTheDocument()
  })

  it('navigates from tracker to typography when clicking side nav', async () => {
    const user = userEvent.setup()
    const router = buildRouter(['/table'])

    render(<RouterProvider router={router} />)
    await user.click(screen.getByRole('button', { name: 'Typography' }))

    expect(screen.getByRole('button', { name: 'Typography' })).toHaveClass(
      'ds-sidenav-item--active'
    )
    expect(screen.getByRole('heading', { name: /design system typography/i })).toBeInTheDocument()
  })

  it('navigates to home when clicking the side nav logo', async () => {
    const user = userEvent.setup()
    const router = buildRouter(['/table'])

    render(<RouterProvider router={router} />)
    await user.click(screen.getByRole('button', { name: 'Go to home page' }))

    expect(screen.getByRole('button', { name: 'Typography' })).toHaveClass(
      'ds-sidenav-item--active'
    )
    expect(screen.getByRole('heading', { name: /design system typography/i })).toBeInTheDocument()
  })

  it('does not show past breadcrumb link on dashboard', () => {
    const router = buildRouter(['/layout'])

    render(<RouterProvider router={router} />)

    const breadcrumb = screen.getByRole('navigation', { name: 'Breadcrumb' })
    expect(screen.queryByRole('link', { name: 'Table' })).not.toBeInTheDocument()
    expect(within(breadcrumb).getByText('Layout')).toHaveAttribute('aria-current', 'page')
  })

  it('keeps sidenav collapsed state when navigating between app pages', async () => {
    const user = userEvent.setup()
    const router = buildRouter(['/table'])

    render(<RouterProvider router={router} />)

    const sideNav = getShellSideNav()
    expect(sideNav).not.toHaveClass('ds-sidenav--collapsed')

    await user.click(screen.getByRole('button', { name: 'Collapse side navigation' }))
    expect(screen.getByRole('button', { name: 'Expand side navigation' })).toBeInTheDocument()
    expect(sideNav).toHaveClass('ds-sidenav--collapsed')

    await user.click(screen.getByRole('button', { name: 'Layout' }))
    expect(screen.getByRole('heading', { name: 'Layout' })).toBeInTheDocument()
    expect(getShellSideNav()).toHaveClass('ds-sidenav--collapsed')

    await user.click(screen.getByRole('button', { name: 'Table' }))
    expect(screen.getByRole('heading', { name: 'Table' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Side navigation' })).toHaveClass(
      'ds-sidenav--collapsed'
    )
  })

  it('initializes sidenav collapsed state from persisted storage', () => {
    window.localStorage.setItem('app-shell:side-nav-collapsed', 'true')
    const router = buildRouter(['/'])

    render(<RouterProvider router={router} />)

    expect(getShellSideNav()).toHaveClass('ds-sidenav--collapsed')
    expect(screen.getByRole('button', { name: 'Expand side navigation' })).toBeInTheDocument()
  })

  it('renders title + subtitle scaffold for tracker, detail, and dashboard pages', () => {
    const trackerRouter = buildRouter(['/table'])
    const dashboardRouter = buildRouter(['/layout'])

    const trackerView = render(<RouterProvider router={trackerRouter} />)
    expect(screen.getByRole('heading', { name: 'Table' })).toBeInTheDocument()
    expect(screen.getByText(/compare table variants/i)).toBeInTheDocument()

    trackerView.unmount()
    render(<RouterProvider router={dashboardRouter} />)
    expect(screen.getByRole('heading', { name: 'Layout' })).toBeInTheDocument()
    expect(screen.getByText(/example grid layouts/i)).toBeInTheDocument()
  })
})

describe('Legacy app shell compatibility', () => {
  it('still renders dashboard page component under shell routes', () => {
    const router = createMemoryRouter(
      [
        {
          path: '/',
          element: <AppShell />,
          children: [
            {
              index: true,
              element: <LayoutPage />,
              handle: dashboardRouteHandle,
            },
          ],
        },
      ],
      { initialEntries: ['/'] }
    )

    render(<RouterProvider router={router} />)

    expect(screen.getByRole('heading', { name: 'Layout' })).toBeInTheDocument()
  })
})
