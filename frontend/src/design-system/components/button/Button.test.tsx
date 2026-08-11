import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ComponentType, ReactNode } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { Button } from './Button'

describe('Button', () => {
  it('renders with default style contract', () => {
    render(<Button>Default Button</Button>)

    const button = screen.getByRole('button', { name: 'Default Button' })
    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveClass(
      'ds-button',
      'ds-button--primary',
      'ds-button--regular',
      'ds-button--text-icon'
    )
  })

  it('maps variant, size, pattern and disabled classes', () => {
    render(
      <Button
        variant="secondary"
        size="small"
        pattern="icon-only"
        disabled
        startIcon={<span data-testid="start-icon">+</span>}
        aria-label="Secondary small icon button"
      />
    )

    const button = screen.getByRole('button', { name: 'Secondary small icon button' })
    expect(button).toHaveClass(
      'ds-button--secondary',
      'ds-button--small',
      'ds-button--icon-only',
      'ds-button--disabled'
    )
    expect(button).toBeDisabled()
    expect(screen.getByTestId('start-icon')).toBeInTheDocument()
  })

  it('prevents click when disabled', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <Button disabled onClick={onClick}>
        Disabled Button
      </Button>
    )

    await user.click(screen.getByRole('button', { name: 'Disabled Button' }))
    expect(onClick).not.toHaveBeenCalled()
  })

  it('requires aria-label in icon-only mode', () => {
    const UnsafeIconOnlyButton = Button as unknown as ComponentType<{
      pattern: 'icon-only'
      startIcon: ReactNode
    }>

    expect(() =>
      render(<UnsafeIconOnlyButton pattern="icon-only" startIcon={<span>+</span>} />)
    ).toThrow('Button with pattern "icon-only" requires an "aria-label".')
  })

  it('renders start and end icons in text-icon mode', () => {
    render(
      <Button
        startIcon={<span data-testid="start-icon-text">S</span>}
        endIcon={<span data-testid="end-icon-text">E</span>}
      >
        With Icons
      </Button>
    )

    expect(screen.getByTestId('start-icon-text')).toBeInTheDocument()
    expect(screen.getByTestId('end-icon-text')).toBeInTheDocument()
  })
})
