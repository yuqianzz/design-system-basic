export type TypographyVariant =
  | 'heading-1'
  | 'heading-2'
  | 'heading-3'
  | 'heading-4'
  | 'body'
  | 'label'
  | 'label-sm'
  | 'digit'

export interface TypographyStyle {
  fontFamilyVar: string
  fontSizeVar: string
  fontWeightVar: string
  lineHeightVar: string
  letterSpacing: number
}

export const typographyVariants: TypographyVariant[] = [
  'heading-1',
  'heading-2',
  'heading-3',
  'heading-4',
  'body',
  'label',
  'label-sm',
  'digit',
]

export const typographyStyles: Record<TypographyVariant, TypographyStyle> = {
  'heading-1': {
    fontFamilyVar: '--ds-font-family-primary',
    fontSizeVar: '--ds-font-size-xl',
    fontWeightVar: '--ds-font-weight-bold',
    lineHeightVar: '--ds-line-height-sm',
    letterSpacing: 0,
  },
  'heading-2': {
    fontFamilyVar: '--ds-font-family-primary',
    fontSizeVar: '--ds-font-size-lg',
    fontWeightVar: '--ds-font-weight-bold',
    lineHeightVar: '--ds-line-height-md',
    letterSpacing: 0,
  },
  'heading-3': {
    fontFamilyVar: '--ds-font-family-primary',
    fontSizeVar: '--ds-font-size-base',
    fontWeightVar: '--ds-font-weight-bold',
    lineHeightVar: '--ds-line-height-xl',
    letterSpacing: 0,
  },
  'heading-4': {
    fontFamilyVar: '--ds-font-family-primary',
    fontSizeVar: '--ds-font-size-md',
    fontWeightVar: '--ds-font-weight-bold',
    lineHeightVar: '--ds-line-height-lg',
    letterSpacing: 0,
  },
  body: {
    fontFamilyVar: '--ds-font-family-primary',
    fontSizeVar: '--ds-font-size-md',
    fontWeightVar: '--ds-font-weight-regular',
    lineHeightVar: '--ds-line-height-lg',
    letterSpacing: 0,
  },
  label: {
    fontFamilyVar: '--ds-font-family-primary',
    fontSizeVar: '--ds-font-size-sm',
    fontWeightVar: '--ds-font-weight-regular',
    lineHeightVar: '--ds-line-height-xs',
    letterSpacing: 0,
  },
  'label-sm': {
    fontFamilyVar: '--ds-font-family-primary',
    fontSizeVar: '--ds-font-size-xs',
    fontWeightVar: '--ds-font-weight-regular',
    lineHeightVar: '--ds-line-height-xs',
    letterSpacing: 0,
  },
  digit: {
    fontFamilyVar: '--ds-font-family-primary',
    fontSizeVar: '--ds-font-size-6xl',
    fontWeightVar: '--ds-font-weight-bold',
    lineHeightVar: '--ds-line-height-xs',
    letterSpacing: 0,
  },
}

export const typographyClassNames: Record<TypographyVariant, string> = {
  'heading-1': '.ds-typography-heading-1',
  'heading-2': '.ds-typography-heading-2',
  'heading-3': '.ds-typography-heading-3',
  'heading-4': '.ds-typography-heading-4',
  body: '.ds-typography-body',
  label: '.ds-typography-label',
  'label-sm': '.ds-typography-label-sm',
  digit: '.ds-typography-digit',
}
