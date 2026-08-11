import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { describe, expect, it } from 'vitest'

import { appRoutes } from './router'

describe('router', () => {
  it('renders the design system table preview route', () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ['/design-system/table'] })

    render(<RouterProvider router={router} />)

    expect(screen.getByRole('heading', { name: 'Design System Table' })).toBeInTheDocument()
    expect(screen.getAllByRole('columnheader', { name: 'Item' }).length).toBeGreaterThan(0)
  })
})
