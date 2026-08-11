import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Download, Plus } from 'lucide-react'
import { MemoryRouter } from 'react-router-dom'
import type { ReactElement } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { TopNav } from './TopNav'

const renderWithRouter = (ui: ReactElement) => render(<MemoryRouter>{ui}</MemoryRouter>)

describe('TopNav', () => {
  it('renders with required current breadcrumb only', () => {
    renderWithRouter(<TopNav currentBreadcrumb="Table" />)

    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument()
    expect(screen.getByText('Table')).toHaveAttribute('aria-current', 'page')
    expect(screen.queryByText('/')).not.toBeInTheDocument()
  })

  it('renders separators for multi-level breadcrumbs', () => {
    renderWithRouter(
      <TopNav
        currentBreadcrumb="Current"
        breadcrumbItems={[
          { id: 'a', label: 'Past A' },
          { id: 'b', label: 'Past B' },
        ]}
      />
    )

    expect(screen.getAllByText('/')).toHaveLength(2)
  })

  it('renders a past breadcrumb as link when href is provided', () => {
    renderWithRouter(
      <TopNav
        currentBreadcrumb="Current"
        breadcrumbItems={[{ id: 'list', label: 'List', href: '/list' }]}
      />
    )

    expect(screen.getByRole('link', { name: 'List' })).toHaveAttribute('href', '/list')
  })

  it('renders external href breadcrumb as anchor', () => {
    renderWithRouter(
      <TopNav
        currentBreadcrumb="Current"
        breadcrumbItems={[{ id: 'docs', label: 'Docs', href: 'https://example.com/docs' }]}
      />
    )

    expect(screen.getByRole('link', { name: 'Docs' })).toHaveAttribute(
      'href',
      'https://example.com/docs'
    )
  })

  it('renders a past breadcrumb as button when onClick is provided', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    renderWithRouter(
      <TopNav
        currentBreadcrumb="Current"
        breadcrumbItems={[{ id: 'action', label: 'Action', onClick }]}
      />
    )

    await user.click(screen.getByRole('button', { name: 'Action' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('renders non-interactive past breadcrumb as span', () => {
    renderWithRouter(
      <TopNav
        currentBreadcrumb="Current"
        breadcrumbItems={[{ id: 'static', label: 'Static crumb' }]}
      />
    )

    expect(screen.getByText('Static crumb').tagName).toBe('SPAN')
  })

  it('renders actions as icon-only DS buttons and triggers action callbacks', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    renderWithRouter(
      <TopNav
        currentBreadcrumb="Current"
        actions={[
          {
            id: 'add',
            icon: <Plus size={16} strokeWidth={1.75} />,
            ariaLabel: 'Add item',
            onClick,
          },
        ]}
      />
    )

    const actionButton = screen.getByRole('button', { name: 'Add item' })
    expect(actionButton).toHaveClass('ds-button', 'ds-button--link', 'ds-button--icon-only')
    await user.click(actionButton)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('renders the default download action when actions are omitted', () => {
    renderWithRouter(<TopNav currentBreadcrumb="Current" />)

    const downloadAction = screen.getByRole('button', { name: 'Download updates' })
    expect(downloadAction).toBeInTheDocument()
    expect(downloadAction.querySelector('svg.lucide-download')).toBeInTheDocument()
  })

  it('renders current breadcrumb with primary style class', () => {
    renderWithRouter(<TopNav currentBreadcrumb="Current" />)

    expect(screen.getByText('Current')).toHaveClass('ds-top-nav__crumb--current')
  })

  it('renders custom action icon nodes', () => {
    renderWithRouter(
      <TopNav
        currentBreadcrumb="Current"
        actions={[
          {
            id: 'download',
            icon: <Download size={16} strokeWidth={1.75} />,
            ariaLabel: 'Download now',
          },
        ]}
      />
    )

    expect(
      screen.getByRole('button', { name: 'Download now' }).querySelector('svg.lucide-download')
    ).toBeInTheDocument()
  })
})
