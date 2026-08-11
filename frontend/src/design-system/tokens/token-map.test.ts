import { readdirSync, readFileSync } from 'node:fs'
import { extname, join, relative, resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

import { flattenDesignTokens } from './token-map'
import type { DesignTokens } from './token-schema'

const readJson = <T>(filePath: string): T => JSON.parse(readFileSync(filePath, 'utf8')) as T

const requiredPublicTokens = [
  '--ds-bg-canvas',
  '--ds-bg-surface',
  '--ds-bg-surface-muted',
  '--ds-bg-surface-subtle',
  '--ds-bg-dark',
  '--ds-bg-dark-hover',
  '--ds-bg-focus',
  '--ds-border-default',
  '--ds-border-strong',
  '--ds-border-dark',
  '--ds-border-focus',
  '--ds-text-primary',
  '--ds-text-secondary',
  '--ds-text-tertiary',
  '--ds-text-disabled',
  '--ds-text-white',
  '--ds-text-link',
  '--ds-text-error',
  '--ds-icon-primary',
  '--ds-icon-secondary',
  '--ds-icon-tertiary',
  '--ds-icon-disabled',
  '--ds-status-positive-primary',
  '--ds-status-positive-background',
  '--ds-status-positive-background-hover',
  '--ds-status-positive-border',
  '--ds-status-positive-text',
  '--ds-status-warning-primary',
  '--ds-status-warning-background',
  '--ds-status-warning-background-hover',
  '--ds-status-warning-border',
  '--ds-status-warning-text',
  '--ds-status-danger-primary',
  '--ds-status-danger-background',
  '--ds-status-danger-background-hover',
  '--ds-status-danger-border',
  '--ds-status-danger-text',
  '--ds-brand-primary',
  '--ds-brand-light',
  '--ds-brand-lighter',
  '--ds-brand-dark',
  '--ds-brand-extra-dark',
  '--ds-brand-background',
  '--ds-brand-background-dark',
  '--ds-font-family-primary',
  '--ds-font-family-secondary',
  '--ds-font-size-xs',
  '--ds-font-size-sm',
  '--ds-font-size-md',
  '--ds-font-size-base',
  '--ds-font-size-lg',
  '--ds-font-size-xl',
  '--ds-font-size-xxl',
  '--ds-font-size-6xl',
  '--ds-font-weight-regular',
  '--ds-font-weight-medium',
  '--ds-font-weight-semibold',
  '--ds-font-weight-bold',
  '--ds-line-height-xs',
  '--ds-line-height-sm',
  '--ds-line-height-md',
  '--ds-line-height-lg',
  '--ds-line-height-xl',
  '--ds-letter-spacing-default',
  '--ds-radius-sm',
  '--ds-radius-md',
  '--ds-radius-lg',
  '--ds-space-1',
  '--ds-space-2',
  '--ds-space-3',
  '--ds-space-4',
  '--ds-space-5',
  '--ds-space-6',
  '--ds-space-8',
  '--ds-shadow-sm',
  '--ds-shadow-md',
] as const

const appSourceExtensions = new Set(['.css', '.ts', '.tsx'])

const getAppSourceFiles = (directory: string): string[] => {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const filePath = join(directory, entry.name)

    if (entry.isDirectory()) {
      return getAppSourceFiles(filePath)
    }

    return appSourceExtensions.has(extname(entry.name)) ? [filePath] : []
  })
}

describe('design token mapping', () => {
  it('parses and flattens design source tokens without duplicate variable names', () => {
    const tokens = readJson<DesignTokens>(
      resolve(process.cwd(), 'src/design-system/tokens/DesignTokens.json')
    )
    const result = flattenDesignTokens(tokens)

    expect(result.duplicates).toEqual([])
    expect(result.map[['--', 'source-color-text-neutral-b-text-secondary'].join('')]).toBe(
      '#4b5563'
    )
    expect(result.map[['--', 'source-typography-font-weight-semi-bold'].join('')]).toBe(600)
    expect(result.map[['--', 'source-typography-line-height-xs'].join('')]).toBe(1)
    expect(result.map[['--', 'source-typography-line-height-xl'].join('')]).toBe(1.5)
  })

  it('declares every public design-system token directly in tokens.css', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/design-system/styles/tokens.css'), 'utf8')

    for (const tokenName of requiredPublicTokens) {
      expect(css).toMatch(new RegExp(`${tokenName}\\s*:`))
    }

    expect(css).not.toContain(['--', 'source', '-'].join(''))
    expect(css).not.toContain(['--', 'color', '-'].join(''))
    expect(css).not.toContain(['--', 'font-family-sans'].join(''))
  })

  it('keeps application code on the public ds token contract', () => {
    const sourceRoot = resolve(process.cwd(), 'src')
    const forbiddenPatterns = [
      ['var(', '--', 'source', '-'].join(''),
      ['var(', '--', 'color', '-'].join(''),
      ['var(', '--', 'radius', '-'].join(''),
      ['var(', '--', 'space', '-'].join(''),
      ['var(', '--', 'text', '-'].join(''),
      ['var(', '--', 'shadow', '-'].join(''),
      ['var(', '--', 'font-family-sans'].join(''),
    ]

    const offenders = getAppSourceFiles(sourceRoot).flatMap((filePath) => {
      const contents = readFileSync(filePath, 'utf8')
      return forbiddenPatterns
        .filter((pattern) => contents.includes(pattern))
        .map((pattern) => `${relative(process.cwd(), filePath)} contains ${pattern}`)
    })

    expect(offenders).toEqual([])
  })
})
