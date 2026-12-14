import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { SideNav } from './SideNav'

describe('SideNav', () => {
  it('renders default items in requested order with components active by default', () => {
    render(<SideNav />)

    const nav = screen.getByRole('navigation', { name: 'Side navigation' })
    const navItems = nav.querySelector('.ds-sidenav__items')
    if (!(navItems instanceof HTMLElement)) {
      throw new Error('Side nav items container was not found.')
    }
    const navButtons = within(navItems).getAllByRole('button')
    const componentsItem = screen.getByRole('button', { name: 'Components' })
    const coloursItem = screen.getByRole('button', { name: 'Colours' })
    const typographyItem = screen.getByRole('button', { name: 'Typography' })
    const trackerItem = screen.getByRole('button', { name: 'Table' })
    const dashboardItem = screen.getByRole('button', { name: 'Layout' })

    expect(navButtons[0]).toHaveAccessibleName('Home')
    expect(navButtons[1]).toHaveAccessibleName('Typography')
    expect(navButtons[2]).toHaveAccessibleName('Components')
    expect(navButtons[3]).toHaveAccessibleName('Colours')
    expect(navButtons[4]).toHaveAccessibleName('Layout')
    expect(navButtons[5]).toHaveAccessibleName('Table')
    expect(componentsItem).toHaveClass('ds-sidenav-item--active')
    expect(coloursItem).not.toHaveClass('ds-sidenav-item--active')
    expect(typographyItem).not.toHaveClass('ds-sidenav-item--active')
    expect(trackerItem).not.toHaveClass('ds-sidenav-item--active')
    expect(dashboardItem).not.toHaveClass('ds-sidenav-item--active')
  })

  it('uses requested Lucide icon mapping for default items and collapse button', () => {
    render(<SideNav />)

    const homeItem = screen.getByRole('button', { name: 'Home' })
    const trackerItem = screen.getByRole('button', { name: 'Table' })
    const dashboardItem = screen.getByRole('button', { name: 'Layout' })
    const componentsItem = screen.getByRole('button', { name: 'Components' })
    const coloursItem = screen.getByRole('button', { name: 'Colours' })
    const typographyItem = screen.getByRole('button', { name: 'Typography' })
    const collapseButton = screen.getByRole('button', { name: 'Collapse side navigation' })

    expect(homeItem.querySelector('svg.lucide-house')).toBeInTheDocument()
    expect(trackerItem.querySelector('svg.lucide-sheet')).toBeInTheDocument()
    expect(dashboardItem.querySelector('svg.lucide-layout-dashboard')).toBeInTheDocument()
    expect(componentsItem.querySelector('svg.lucide-smile')).toBeInTheDocument()
    expect(coloursItem.querySelector('svg.lucide-palette')).toBeInTheDocument()
    expect(typographyItem.querySelector('svg.lucide-type')).toBeInTheDocument()
    expect(collapseButton.querySelector('svg.lucide-panel-left')).toBeInTheDocument()
  })

  it('toggles collapsed state in uncontrolled mode', async () => {
    const user = userEvent.setup()
    render(<SideNav />)

    const nav = screen.getByRole('navigation', { name: 'Side navigation' })
    expect(nav).not.toHaveClass('ds-sidenav--collapsed')

    await user.click(screen.getByRole('button', { name: 'Collapse side navigation' }))
    expect(nav).toHaveClass('ds-sidenav--collapsed')
    expect(screen.getByRole('button', { name: 'Expand side navigation' })).toBeInTheDocument()

    const trackerItem = screen.getByRole('button', { name: 'Table' })
    const dashboardItem = screen.getByRole('button', { name: 'Layout' })
    const componentsItem = screen.getByRole('button', { name: 'Components' })
    const coloursItem = screen.getByRole('button', { name: 'Colours' })
    const typographyItem = screen.getByRole('button', { name: 'Typography' })
    expect(within(trackerItem).getByText('Table')).toHaveClass('ds-sidenav-item__label--collapsed')
    expect(within(dashboardItem).getByText('Layout')).toHaveClass(
      'ds-sidenav-item__label--collapsed'
    )
    expect(within(componentsItem).getByText('Components')).toHaveClass(
      'ds-sidenav-item__label--collapsed'
    )
    expect(within(coloursItem).getByText('Colours')).toHaveClass(
      'ds-sidenav-item__label--collapsed'
    )
    expect(within(typographyItem).getByText('Typography')).toHaveClass(
      'ds-sidenav-item__label--collapsed'
    )
  })

  it('respects controlled collapsed prop and emits collapsed change callback', async () => {
    const user = userEvent.setup()
    const onCollapsedChange = vi.fn()

    render(<SideNav collapsed onCollapsedChange={onCollapsedChange} />)

    const nav = screen.getByRole('navigation', { name: 'Side navigation' })
    expect(nav).toHaveClass('ds-sidenav--collapsed')

    await user.click(screen.getByRole('button', { name: 'Expand side navigation' }))
    expect(onCollapsedChange).toHaveBeenCalledTimes(1)
    expect(onCollapsedChange).toHaveBeenCalledWith(false)
    expect(nav).toHaveClass('ds-sidenav--collapsed')
  })

  it('emits selected item id when nav item is clicked', async () => {
    const user = userEvent.setup()
    const onItemSelect = vi.fn()

    render(<SideNav onItemSelect={onItemSelect} />)
    await user.click(screen.getByRole('button', { name: 'Layout' }))

    expect(onItemSelect).toHaveBeenCalledTimes(1)
    expect(onItemSelect).toHaveBeenCalledWith('dashboard')
  })

  it('emits brand click callback when logo is clicked', async () => {
    const user = userEvent.setup()
    const onBrandClick = vi.fn()

    render(<SideNav onBrandClick={onBrandClick} />)
    await user.click(screen.getByRole('button', { name: 'Go to home page' }))

    expect(onBrandClick).toHaveBeenCalledTimes(1)
  })

  it('falls back to selecting components when brand is clicked without explicit brand handler', async () => {
    const user = userEvent.setup()
    const onItemSelect = vi.fn()

    render(<SideNav onItemSelect={onItemSelect} />)
    await user.click(screen.getByRole('button', { name: 'Go to home page' }))

    expect(onItemSelect).toHaveBeenCalledWith('components')
  })

  it('hides labels and keeps active visual state in collapsed mode', () => {
    render(<SideNav collapsed activeItemId="dashboard" />)

    const trackerItem = screen.getByRole('button', { name: 'Table' })
    const dashboardItem = screen.getByRole('button', { name: 'Layout' })
    const componentsItem = screen.getByRole('button', { name: 'Components' })
    const coloursItem = screen.getByRole('button', { name: 'Colours' })
    const typographyItem = screen.getByRole('button', { name: 'Typography' })
    const trackerLabel = within(trackerItem).getByText('Table')
    const dashboardLabel = within(dashboardItem).getByText('Layout')
    const componentsLabel = within(componentsItem).getByText('Components')
    const coloursLabel = within(coloursItem).getByText('Colours')
    const typographyLabel = within(typographyItem).getByText('Typography')

    expect(trackerItem).not.toHaveClass('ds-sidenav-item--active')
    expect(dashboardItem).toHaveClass('ds-sidenav-item--active')
    expect(componentsItem).not.toHaveClass('ds-sidenav-item--active')
    expect(coloursItem).not.toHaveClass('ds-sidenav-item--active')
    expect(typographyItem).not.toHaveClass('ds-sidenav-item--active')
    expect(trackerLabel).toHaveClass('ds-sidenav-item__label--collapsed')
    expect(dashboardLabel).toHaveClass('ds-sidenav-item__label--collapsed')
    expect(componentsLabel).toHaveClass('ds-sidenav-item__label--collapsed')
    expect(coloursLabel).toHaveClass('ds-sidenav-item__label--collapsed')
    expect(typographyLabel).toHaveClass('ds-sidenav-item__label--collapsed')
    expect(trackerItem.querySelector('svg')).toBeInTheDocument()
    expect(dashboardItem.querySelector('svg')).toBeInTheDocument()
    expect(componentsItem.querySelector('svg')).toBeInTheDocument()
    expect(coloursItem.querySelector('svg')).toBeInTheDocument()
    expect(typographyItem.querySelector('svg')).toBeInTheDocument()
  })
})
