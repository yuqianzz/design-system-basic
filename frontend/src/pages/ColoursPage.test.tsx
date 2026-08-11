import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ColoursPage } from './ColoursPage'

describe('ColoursPage', () => {
  it('renders semantic colour sections before colour themes', () => {
    render(<ColoursPage />)

    const semanticTokensHeading = screen.getByRole('heading', { name: 'Semantic Tokens' })
    const colourThemesHeading = screen.getByRole('heading', { name: 'Colour Themes' })

    expect(semanticTokensHeading).toBeInTheDocument()
    expect(colourThemesHeading).toBeInTheDocument()
    expect(
      semanticTokensHeading.compareDocumentPosition(colourThemesHeading) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy()
    expect(
      screen.getByText(/These examples use Neutral B as the reference theme/i)
    ).toBeInTheDocument()
    expect(screen.getByText(/Semantic tokens describe a colour's role/i)).toBeInTheDocument()
    expect(
      screen.getByText(/change the theme without changing component code/i)
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Background' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Text' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Border' })).toBeInTheDocument()
    const neutralAHeading = screen.getByRole('heading', { name: 'Neutral A' })
    const neutralBHeading = screen.getByRole('heading', { name: 'Neutral B' })
    expect(
      neutralAHeading.compareDocumentPosition(neutralBHeading) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy()
  })

  it('shows ds token usage examples for public semantic tokens', () => {
    render(<ColoursPage />)

    expect(screen.getByText('--ds-bg-surface')).toBeInTheDocument()
    expect(screen.getByText(/var\(--ds-bg-surface\)/)).toBeInTheDocument()
    expect(screen.getByText('--ds-bg-focus')).toBeInTheDocument()
    expect(screen.getByText(/var\(--ds-bg-focus\)/)).toBeInTheDocument()
    expect(screen.getByText('--ds-border-dark')).toBeInTheDocument()
    expect(screen.getByText(/var\(--ds-border-dark\)/)).toBeInTheDocument()
  })

  it('renders brand colour tokens within colour themes', () => {
    render(<ColoursPage />)

    const colourThemesHeading = screen.getByRole('heading', { name: 'Colour Themes' })
    const brandHeading = screen.getByRole('heading', { name: 'Brand' })

    expect(brandHeading).toBeInTheDocument()
    expect(
      colourThemesHeading.compareDocumentPosition(brandHeading) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy()
    expect(screen.getByText('--ds-brand-lighter')).toBeInTheDocument()
    expect(screen.getByText('--ds-brand-extra-dark')).toBeInTheDocument()
    expect(screen.getByText('--ds-brand-background-dark')).toBeInTheDocument()
  })

  it('explains how source palette sets can be chosen', () => {
    render(<ColoursPage />)

    expect(screen.queryByText(/not mapped to/i)).toBeNull()
    expect(screen.queryByText(/temporary until semantic mapping exists/i)).toBeNull()
    expect(screen.queryByText(/var\(--source/i)).toBeNull()
    expect(screen.getByText(/Choose a colour theme as a starting point/i)).toBeInTheDocument()
  })
})
