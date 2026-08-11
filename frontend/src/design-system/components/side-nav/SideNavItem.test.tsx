import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { SideNavItem } from './SideNavItem'

describe('SideNavItem', () => {
  it('renders active and inactive state classes', () => {
    const { rerender } = render(
      <SideNavItem
        id="tracker"
        label="Tracker"
        icon={<span data-testid="item-icon">I</span>}
        active
      />
    )

    expect(screen.getByRole('button', { name: 'Tracker' })).toHaveClass(
      'ds-sidenav-item',
      'ds-sidenav-item--active'
    )

    rerender(<SideNavItem id="tracker" label="Tracker" icon={<span>I</span>} />)
    expect(screen.getByRole('button', { name: 'Tracker' })).not.toHaveClass(
      'ds-sidenav-item--active'
    )
  })

  it('hides label and keeps icon in collapsed mode', () => {
    render(
      <SideNavItem
        id="dashboard"
        label="Dashboard"
        icon={<span data-testid="dashboard-icon">I</span>}
        collapsed
      />
    )

    const button = screen.getByRole('button', { name: 'Dashboard' })
    const label = within(button).getByText('Dashboard')

    expect(label).toHaveClass('ds-sidenav-item__label--collapsed')
    expect(label).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByTestId('dashboard-icon')).toBeInTheDocument()
    expect(button).toHaveClass('ds-sidenav-item--collapsed')
  })

  it('emits selected id when clicked', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()

    render(<SideNavItem id="tracker" label="Tracker" icon={<span>I</span>} onSelect={onSelect} />)
    await user.click(screen.getByRole('button', { name: 'Tracker' }))

    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(onSelect).toHaveBeenCalledWith('tracker')
  })
})
