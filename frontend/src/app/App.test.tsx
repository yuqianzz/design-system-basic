import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import AppShell from './App'
import { appRoutes } from './router'
import { LayoutPage } from '../pages/LayoutPage'

const buildRouter = (initialEntries: string[]) => createMemoryRouter(appRoutes, { initialEntries })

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
  vi.stubGlobal('scrollTo', vi.fn())
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('App layout shell', () => {
  it('shows the design system overview with Home selected on /', () => {
    const router = buildRouter(['/'])

    render(<RouterProvider router={router} />)

    const breadcrumb = screen.getByRole('navigation', { name: 'Breadcrumb' })
    expect(within(breadcrumb).getByText('Home')).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('button', { name: 'Home' })).toHaveClass('ds-sidenav-item--active')
    expect(screen.getByRole('button', { name: 'Typography' })).not.toHaveAttribute('aria-current')
    expect(
      screen.getByRole('heading', { level: 1, name: 'Basic Design System' })
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: "What's Included" })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Run Locally' })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Documentation' })).not.toBeInTheDocument()
  })

  it('links the home page previews to the five documentation pages', () => {
    render(<RouterProvider router={buildRouter(['/'])} />)

    expect(screen.getByRole('link', { name: 'Typography' })).toHaveAttribute('href', '/typography')
    expect(screen.getByRole('link', { name: 'Colours' })).toHaveAttribute('href', '/colours')
    expect(screen.getByRole('link', { name: 'Components' })).toHaveAttribute('href', '/components')
    expect(screen.getByRole('link', { name: 'Layouts' })).toHaveAttribute('href', '/layout')
    expect(screen.getByRole('link', { name: 'Tables' })).toHaveAttribute('href', '/table')
  })

  it('keeps direct visits and navigation under the GitHub Pages project path', async () => {
    const user = userEvent.setup()
    const router = createMemoryRouter(appRoutes, {
      basename: '/design-system-basic/',
      initialEntries: ['/design-system-basic/typography/'],
    })

    render(<RouterProvider router={router} />)
    expect(screen.getByRole('heading', { name: 'Design System Typography' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Home' }))
    expect(router.state.location.pathname).toBe('/design-system-basic/')
    expect(screen.getByRole('link', { name: 'Colours' })).toHaveAttribute(
      'href',
      '/design-system-basic/colours'
    )
  })

  it('links to the GitHub repository from the home page', () => {
    render(<RouterProvider router={buildRouter(['/'])} />)

    const link = screen.getByRole('link', { name: 'GitHub' })
    expect(link).toHaveAttribute('href', 'https://github.com/yuqianzz/design-system-basic')
    expect(link).toHaveAttribute('target', '_blank')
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

  it('opens Typography from the home page and returns via the Home item', async () => {
    const user = userEvent.setup()
    const router = buildRouter(['/'])

    render(<RouterProvider router={router} />)
    await user.click(screen.getByRole('link', { name: 'Typography' }))

    expect(router.state.location.pathname).toBe('/typography')
    expect(screen.getByRole('heading', { name: 'Design System Typography' })).toBeInTheDocument()
    vi.mocked(window.scrollTo).mockClear()
    await user.click(screen.getByRole('button', { name: 'Home' }))

    expect(router.state.location.pathname).toBe('/')
    expect(window.scrollTo).toHaveBeenCalledWith(0, 0)
    expect(screen.getByRole('heading', { name: 'Basic Design System' })).toBeInTheDocument()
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

    expect(router.state.location.pathname).toBe('/typography')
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

    expect(router.state.location.pathname).toBe('/')
    expect(screen.getByRole('button', { name: 'Home' })).toHaveClass('ds-sidenav-item--active')
    expect(screen.getByRole('heading', { name: 'Basic Design System' })).toBeInTheDocument()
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

  it('respects sidebar preferences on narrow screens', () => {
    vi.stubGlobal('innerWidth', 390)
    const view = render(<RouterProvider router={buildRouter(['/'])} />)
    expect(getShellSideNav()).toHaveClass('ds-sidenav--collapsed')

    view.unmount()
    window.localStorage.setItem('app-shell:side-nav-collapsed', 'false')
    render(<RouterProvider router={buildRouter(['/'])} />)
    expect(getShellSideNav()).not.toHaveClass('ds-sidenav--collapsed')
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
              handle: {
                layout: {
                  navItemId: 'dashboard',
                  topNavBreadcrumbItems: [],
                  topNavCurrentBreadcrumb: 'Layout',
                },
              },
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
