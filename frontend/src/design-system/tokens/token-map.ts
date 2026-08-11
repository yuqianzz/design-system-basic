import { isTokenPrimitive } from './token-schema'
import type { DesignTokens, TokenGroup, TokenValue } from './token-schema'

export type FlatTokenMap = Record<string, TokenValue>

export interface FlattenResult {
  map: FlatTokenMap
  duplicates: string[]
}

const toKebabCase = (segment: string): string =>
  segment
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase()

const toCssVariableName = (prefixSegments: string[], pathSegments: string[]): string => {
  const normalized = [...prefixSegments, ...pathSegments].map(toKebabCase)
  return `--${normalized.join('-')}`
}

export const flattenTokenTree = (
  tokenTree: TokenGroup,
  prefixSegments: string[],
  seed?: FlattenResult
): FlattenResult => {
  const result: FlattenResult = seed ?? { map: {}, duplicates: [] }

  const walk = (current: TokenGroup | TokenValue | unknown, path: string[]): void => {
    if (isTokenPrimitive(current)) {
      const variableName = toCssVariableName(prefixSegments, path)
      if (Object.hasOwn(result.map, variableName)) {
        result.duplicates.push(variableName)
      }
      result.map[variableName] = current.$value
      return
    }

    if (!current || typeof current !== 'object') {
      return
    }

    for (const [key, value] of Object.entries(current)) {
      walk(value, [...path, key])
    }
  }

  walk(tokenTree, [])
  return result
}

export const flattenDesignTokens = (tokens: DesignTokens): FlattenResult => {
  const colorResult = flattenTokenTree(tokens.color, ['source', 'color'])
  return flattenTokenTree(tokens.typography, ['source', 'typography'], colorResult)
}
