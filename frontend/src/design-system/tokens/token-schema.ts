export interface ColorToken {
  $type: 'color'
  $value: string
}

export interface NumberToken {
  $type: 'number'
  $value: number
}

export type TokenPrimitive = ColorToken | NumberToken
export type TokenValue = TokenPrimitive['$value']

export interface TokenGroup {
  [key: string]: TokenGroup | TokenPrimitive
}

export interface DesignTokens {
  color: TokenGroup
  typography: TokenGroup
}

export const isTokenPrimitive = (value: unknown): value is TokenPrimitive => {
  if (!value || typeof value !== 'object') {
    return false
  }

  const candidate = value as Partial<TokenPrimitive>
  if (candidate.$type === 'color') {
    return typeof candidate.$value === 'string'
  }

  if (candidate.$type === 'number') {
    return typeof candidate.$value === 'number'
  }

  return false
}
