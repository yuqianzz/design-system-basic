import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const repoRoot = path.resolve(__dirname, '..')

const tokenFilePath = path.resolve(repoRoot, 'src/design-system/tokens/DesignTokens.json')
const tokensCssPath = path.resolve(repoRoot, 'src/design-system/styles/tokens.css')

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
]

const compatibilityTokenPrefixes = [
  '--color-',
  '--radius-',
  '--space-',
  '--text-',
  '--shadow-',
  '--font-family-sans',
]

const toKebabCase = (segment) =>
  segment
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase()

const isTokenPrimitive = (value) => {
  if (!value || typeof value !== 'object') {
    return false
  }

  if (value.$type === 'color') {
    return typeof value.$value === 'string'
  }

  if (value.$type === 'number') {
    return typeof value.$value === 'number'
  }

  return false
}

const flattenTokenTree = (tokenTree, prefixSegments, output, duplicates) => {
  const walk = (current, pathSegments) => {
    if (isTokenPrimitive(current)) {
      const cssVar = `--${[...prefixSegments, ...pathSegments].map(toKebabCase).join('-')}`
      if (Object.hasOwn(output, cssVar)) {
        duplicates.push(cssVar)
      }
      output[cssVar] = current.$value
      return
    }

    if (!current || typeof current !== 'object') {
      return
    }

    for (const [key, value] of Object.entries(current)) {
      walk(value, [...pathSegments, key])
    }
  }

  walk(tokenTree, [])
}

const readJson = (filePath) => {
  const rawText = readFileSync(filePath, 'utf8')

  try {
    return JSON.parse(rawText)
  } catch (error) {
    throw new Error(`Token JSON is invalid: ${error.message}`)
  }
}

const parsedTokens = readJson(tokenFilePath)

if (!parsedTokens.color || !parsedTokens.typography) {
  throw new Error('Token JSON must include both "color" and "typography" roots.')
}

const flattenedTokenMap = {}
const duplicateKeys = []
flattenTokenTree(parsedTokens.color, ['source', 'color'], flattenedTokenMap, duplicateKeys)
flattenTokenTree(
  parsedTokens.typography,
  ['source', 'typography'],
  flattenedTokenMap,
  duplicateKeys
)

if (duplicateKeys.length > 0) {
  throw new Error(`Duplicate flattened token names detected: ${duplicateKeys.join(', ')}`)
}

const tokensCss = readFileSync(tokensCssPath, 'utf8')
const declaredTokens = Array.from(tokensCss.matchAll(/(--[a-z0-9-]+)\s*:/g), (match) => match[1])
const declaredTokenSet = new Set(declaredTokens)
const duplicateCssTokens = declaredTokens.filter(
  (tokenName, index) => declaredTokens.indexOf(tokenName) !== index
)
const missingPublicTokens = requiredPublicTokens.filter(
  (tokenName) => !declaredTokenSet.has(tokenName)
)
const unexpectedPrivateTokens = declaredTokens.filter(
  (tokenName) =>
    tokenName.startsWith('--source-') ||
    compatibilityTokenPrefixes.some((prefix) => tokenName.startsWith(prefix))
)

if (duplicateCssTokens.length > 0) {
  throw new Error(`Duplicate public CSS token declarations: ${duplicateCssTokens.join(', ')}`)
}

if (missingPublicTokens.length > 0) {
  throw new Error(`Missing required public CSS tokens: ${missingPublicTokens.join(', ')}`)
}

if (unexpectedPrivateTokens.length > 0) {
  throw new Error(
    `tokens.css must expose only --ds-* public tokens. Remove: ${unexpectedPrivateTokens.join(', ')}`
  )
}

console.log(
  `Token validation passed: ${Object.keys(flattenedTokenMap).length} source reference tokens, ${requiredPublicTokens.length} public CSS tokens.`
)
