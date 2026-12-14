import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { TypographyPage } from './TypographyPage'

describe('TypographyPage', () => {
  it('summarises how the typefaces are used', () => {
    render(<TypographyPage />)

    const typefaceHeading = screen.getByRole('heading', { name: 'Typeface' })
    const usingTypographyHeading = screen.getByRole('heading', { name: 'Using Typography' })
    const firstTypographyExample = screen.getByText('Heading 1')

    expect(typefaceHeading).toBeInTheDocument()
    expect(usingTypographyHeading).toBeInTheDocument()
    expect(
      usingTypographyHeading.compareDocumentPosition(typefaceHeading) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy()
    expect(
      usingTypographyHeading.compareDocumentPosition(firstTypographyExample) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy()
    expect(screen.getByText(/Use Roboto for everyday interface text/i)).toBeInTheDocument()
    expect(screen.getByText(/Pair it with Source Serif 4/i)).toBeInTheDocument()
  })

  it('shows guidance for pairing the two typefaces', () => {
    render(<TypographyPage />)

    expect(screen.getByText('Examples')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Keep the Hierarchy Clear' })).toHaveClass(
      'ds-typography-heading-1'
    )
    expect(screen.getByRole('heading', { name: 'Add an Editorial Voice' })).toHaveStyle({
      fontFamily: 'var(--ds-font-family-secondary)',
    })
    expect(screen.getByText(/This Roboto title and Roboto body pairing/i)).toHaveClass(
      'ds-typography-body'
    )
    expect(screen.getByText(/This Source Serif 4 title and Roboto body pairing/i)).toHaveClass(
      'ds-typography-body'
    )
  })
})
