import { describe, expect, it } from 'vitest'

import { typographyClassNames, typographyStyles, typographyVariants } from './typography-styles'

describe('typography styles', () => {
  it('contains all expected typography variants', () => {
    expect(typographyVariants).toEqual([
      'heading-1',
      'heading-2',
      'heading-3',
      'heading-4',
      'body',
      'label',
      'label-sm',
      'digit',
    ])
  })

  it('maps typography variants to expected font-size and font-weight tokens', () => {
    expect(typographyStyles['heading-1']).toMatchObject({
      fontSizeVar: '--ds-font-size-xl',
      fontWeightVar: '--ds-font-weight-bold',
      lineHeightVar: '--ds-line-height-sm',
    })
    expect(typographyStyles['heading-2']).toMatchObject({
      fontSizeVar: '--ds-font-size-lg',
      fontWeightVar: '--ds-font-weight-bold',
      lineHeightVar: '--ds-line-height-md',
    })
    expect(typographyStyles['heading-3']).toMatchObject({
      fontSizeVar: '--ds-font-size-base',
      fontWeightVar: '--ds-font-weight-bold',
      lineHeightVar: '--ds-line-height-xl',
    })
    expect(typographyStyles['heading-4']).toMatchObject({
      fontSizeVar: '--ds-font-size-md',
      fontWeightVar: '--ds-font-weight-bold',
      lineHeightVar: '--ds-line-height-lg',
    })
    expect(typographyStyles.body).toMatchObject({
      fontSizeVar: '--ds-font-size-md',
      fontWeightVar: '--ds-font-weight-regular',
      lineHeightVar: '--ds-line-height-lg',
    })
    expect(typographyStyles.label).toMatchObject({
      fontSizeVar: '--ds-font-size-sm',
      fontWeightVar: '--ds-font-weight-regular',
      lineHeightVar: '--ds-line-height-xs',
    })
    expect(typographyStyles['label-sm']).toMatchObject({
      fontSizeVar: '--ds-font-size-xs',
      fontWeightVar: '--ds-font-weight-regular',
      lineHeightVar: '--ds-line-height-xs',
    })
    expect(typographyStyles.digit).toMatchObject({
      fontSizeVar: '--ds-font-size-6xl',
      fontWeightVar: '--ds-font-weight-bold',
      lineHeightVar: '--ds-line-height-xs',
    })
  })

  it('exposes class name mappings using the ds-typography convention', () => {
    expect(typographyClassNames).toEqual({
      'heading-1': '.ds-typography-heading-1',
      'heading-2': '.ds-typography-heading-2',
      'heading-3': '.ds-typography-heading-3',
      'heading-4': '.ds-typography-heading-4',
      body: '.ds-typography-body',
      label: '.ds-typography-label',
      'label-sm': '.ds-typography-label-sm',
      digit: '.ds-typography-digit',
    })
  })
})
