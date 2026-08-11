import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Tag } from './Tag'

describe('Tag', () => {
  it('renders with positive status by default', () => {
    render(<Tag>Low</Tag>)

    const tag = screen.getByText('Low')
    expect(tag.tagName).toBe('SPAN')
    expect(tag).toHaveClass('ds-tag', 'ds-tag--positive')
  })

  it('maps warning, danger, and info statuses to their classes', () => {
    const { rerender } = render(<Tag status="warning">Medium</Tag>)

    expect(screen.getByText('Medium')).toHaveClass('ds-tag--warning')

    rerender(<Tag status="danger">High</Tag>)
    expect(screen.getByText('High')).toHaveClass('ds-tag--danger')

    rerender(<Tag status="info">Info</Tag>)
    expect(screen.getByText('Info')).toHaveClass('ds-tag--info')
  })

  it('renders content and supports className passthrough', () => {
    render(
      <Tag className="custom-tag-class" status="positive">
        Custom Tag
      </Tag>
    )

    const tag = screen.getByText('Custom Tag')
    expect(tag).toHaveClass('ds-tag', 'ds-tag--positive', 'custom-tag-class')
  })
})
