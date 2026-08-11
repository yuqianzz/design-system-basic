import { PageScaffold } from '../app/layout/PageScaffold'

type SemanticColourToken = {
  name: string
  token: string
  hex: string
  property: 'backgroundColor' | 'borderColor' | 'color'
  purpose: string
}

type SemanticColourGroup = {
  name: string
  tokens: SemanticColourToken[]
}

type SourceReferenceGroup = {
  name: string
  tokens: Array<{ name: string; hex: string }>
}

const semanticColourGroups: SemanticColourGroup[] = [
  {
    name: 'Background',
    tokens: [
      {
        name: 'Canvas',
        token: '--ds-bg-canvas',
        hex: '#f9fafb',
        property: 'backgroundColor',
        purpose: 'Page and app-shell background.',
      },
      {
        name: 'Surface',
        token: '--ds-bg-surface',
        hex: '#ffffff',
        property: 'backgroundColor',
        purpose: 'Cards, tables, panels, and raised content.',
      },
      {
        name: 'Muted surface',
        token: '--ds-bg-surface-muted',
        hex: '#f3f4f6',
        property: 'backgroundColor',
        purpose: 'Secondary containers and hover fills.',
      },
      {
        name: 'Subtle surface',
        token: '--ds-bg-surface-subtle',
        hex: '#e5e7eb',
        property: 'backgroundColor',
        purpose: 'Low-emphasis fills and structural accents.',
      },
      {
        name: 'Focus',
        token: '--ds-bg-focus',
        hex: '#e6f4ff',
        property: 'backgroundColor',
        purpose: 'Focused or selected background states.',
      },
    ],
  },
  {
    name: 'Text',
    tokens: [
      {
        name: 'Primary',
        token: '--ds-text-primary',
        hex: '#111827',
        property: 'color',
        purpose: 'Primary reading text and high-emphasis labels.',
      },
      {
        name: 'Secondary',
        token: '--ds-text-secondary',
        hex: '#4b5563',
        property: 'color',
        purpose: 'Supporting text, descriptions, and metadata.',
      },
      {
        name: 'Tertiary',
        token: '--ds-text-tertiary',
        hex: '#6b7280',
        property: 'color',
        purpose: 'Lowest-emphasis visible text.',
      },
      {
        name: 'Disabled',
        token: '--ds-text-disabled',
        hex: '#b3b3b3',
        property: 'color',
        purpose: 'Disabled controls and unavailable text.',
      },
      {
        name: 'Link',
        token: '--ds-text-link',
        hex: '#1d4ed8',
        property: 'color',
        purpose: 'Inline links and navigational text.',
      },
    ],
  },
  {
    name: 'Border',
    tokens: [
      {
        name: 'Default',
        token: '--ds-border-default',
        hex: '#e5e7eb',
        property: 'borderColor',
        purpose: 'Standard dividers and component borders.',
      },
      {
        name: 'Strong',
        token: '--ds-border-strong',
        hex: '#cdd0d6',
        property: 'borderColor',
        purpose: 'Higher-emphasis borders and hover states.',
      },
      {
        name: 'Dark',
        token: '--ds-border-dark',
        hex: '#757575',
        property: 'borderColor',
        purpose: 'Dark separators and compact contrast details.',
      },
      {
        name: 'Focus',
        token: '--ds-border-focus',
        hex: '#3b82f6',
        property: 'borderColor',
        purpose: 'Keyboard focus rings and active outlines.',
      },
    ],
  },
  {
    name: 'Status',
    tokens: [
      {
        name: 'Positive background',
        token: '--ds-status-positive-background',
        hex: '#ebffee',
        property: 'backgroundColor',
        purpose: 'Positive status fills.',
      },
      {
        name: 'Positive text',
        token: '--ds-status-positive-text',
        hex: '#02542d',
        property: 'color',
        purpose: 'Positive status labels.',
      },
      {
        name: 'Warning background',
        token: '--ds-status-warning-background',
        hex: '#fffbeb',
        property: 'backgroundColor',
        purpose: 'Warning status fills.',
      },
      {
        name: 'Warning text',
        token: '--ds-status-warning-text',
        hex: '#522504',
        property: 'color',
        purpose: 'Warning status labels.',
      },
      {
        name: 'Danger background',
        token: '--ds-status-danger-background',
        hex: '#fff5f4',
        property: 'backgroundColor',
        purpose: 'Danger status fills.',
      },
      {
        name: 'Danger text',
        token: '--ds-status-danger-text',
        hex: '#900b09',
        property: 'color',
        purpose: 'Danger status labels.',
      },
    ],
  },
]

const brandColourGroup: SemanticColourGroup = {
  name: 'Brand',
  tokens: [
    {
      name: 'Primary',
      token: '--ds-brand-primary',
      hex: '#702082',
      property: 'backgroundColor',
      purpose: 'Primary brand moments and emphasis.',
    },
    {
      name: 'Light',
      token: '--ds-brand-light',
      hex: '#a05eb5',
      property: 'backgroundColor',
      purpose: 'Secondary brand accents.',
    },
    {
      name: 'Lighter',
      token: '--ds-brand-lighter',
      hex: '#bd92ca',
      property: 'backgroundColor',
      purpose: 'Lighter brand accents and subtle emphasis.',
    },
    {
      name: 'Dark',
      token: '--ds-brand-dark',
      hex: '#5f2167',
      property: 'backgroundColor',
      purpose: 'Dark brand surfaces and hover states.',
    },
    {
      name: 'Extra dark',
      token: '--ds-brand-extra-dark',
      hex: '#3c1053',
      property: 'backgroundColor',
      purpose: 'Highest-contrast brand surfaces and emphasis.',
    },
    {
      name: 'Background',
      token: '--ds-brand-background',
      hex: '#fdf8ff',
      property: 'backgroundColor',
      purpose: 'Low-emphasis brand background.',
    },
    {
      name: 'Dark background',
      token: '--ds-brand-background-dark',
      hex: '#e9e6eb',
      property: 'backgroundColor',
      purpose: 'Subtle brand-tinted background.',
    },
  ],
}

const sourceReferenceGroups: SourceReferenceGroup[] = [
  {
    name: 'Neutral A',
    tokens: [
      { name: 'Background default', hex: '#ffffff' },
      { name: 'Background secondary', hex: '#f8f8f8' },
      { name: 'Background tertiary', hex: '#e6e6e6' },
      { name: 'Background quaternary', hex: '#cdcdcd' },
      { name: 'Text default', hex: '#141413' },
      { name: 'Text secondary', hex: '#73726c' },
      { name: 'Text tertiary', hex: '#3d3d3a' },
    ],
  },
  {
    name: 'Neutral B',
    tokens: [
      { name: 'Background default', hex: '#ffffff' },
      { name: 'Background secondary', hex: '#f3f4f6' },
      { name: 'Background tertiary', hex: '#e5e7eb' },
      { name: 'Background quaternary', hex: '#f9fafb' },
      { name: 'Text default', hex: '#111827' },
      { name: 'Text secondary', hex: '#4b5563' },
      { name: 'Text tertiary', hex: '#6b7280' },
      { name: 'Border default', hex: '#e5e7eb' },
      { name: 'Border secondary', hex: '#cdd0d6' },
    ],
  },
  {
    name: 'Claude',
    tokens: [
      { name: 'Background default', hex: '#ffffff' },
      { name: 'Background secondary', hex: '#faf9f5' },
      { name: 'Background tertiary', hex: '#f0eee6' },
      { name: 'Background quaternary', hex: '#f5f4ed' },
      { name: 'Background fifth', hex: '#ede9db' },
    ],
  },
]

const formatUsageExample = (token: SemanticColourToken): string =>
  `style={{ ${token.property}: 'var(${token.token})' }}`

function SemanticColourGrid({ tokens }: { tokens: SemanticColourToken[] }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {tokens.map((token) => (
        <article
          key={token.token}
          className="rounded-[var(--ds-radius-md)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface-muted)] p-3"
        >
          <div className="rounded-[var(--ds-radius-sm)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface)] p-2">
            <div
              className="h-12 rounded-[var(--ds-radius-sm)]"
              style={{ backgroundColor: `var(${token.token})` }}
            />
          </div>
          <p className="ds-typography-label mt-3">{token.name}</p>
          <p className="ds-typography-label-sm mt-1 text-[var(--ds-text-secondary)]">
            Token:{' '}
            <code className="font-mono break-all text-[var(--ds-text-primary)]">{token.token}</code>
          </p>
          <p className="ds-typography-label-sm mt-1 text-[var(--ds-text-secondary)]">
            Hex:{' '}
            <code className="font-mono uppercase text-[var(--ds-text-primary)]">{token.hex}</code>
          </p>
          <p className="ds-typography-label-sm mt-1 text-[var(--ds-text-secondary)]">
            Usage:{' '}
            <code className="font-mono break-all text-[var(--ds-text-primary)]">
              {formatUsageExample(token)}
            </code>
          </p>
          <p className="ds-typography-label-sm mt-1 text-[var(--ds-text-secondary)]">
            {token.purpose}
          </p>
        </article>
      ))}
    </div>
  )
}

export function ColoursPage() {
  return (
    <PageScaffold
      title="Colours"
      subtitle="Use semantic --ds-* tokens in product code. Imported palette values are reference data for token decisions."
    >
      <div className="space-y-6">
        <section className="rounded-[var(--ds-radius-lg)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface)] p-5 shadow-[var(--ds-shadow-sm)]">
          <h2 className="ds-typography-heading-3">Semantic Tokens</h2>
          <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
            These examples use Neutral B as the reference theme. Semantic tokens describe a colour's
            role, while colour themes provide the values for those roles, so you can change the
            theme without changing component code.
          </p>
          <div className="mt-4 space-y-5">
            {semanticColourGroups.map((group) => (
              <div key={group.name} className="space-y-3">
                <h3 className="ds-typography-heading-4">{group.name}</h3>
                <SemanticColourGrid tokens={group.tokens} />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[var(--ds-radius-lg)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface)] p-5 shadow-[var(--ds-shadow-sm)]">
          <h2 className="ds-typography-heading-3">Colour Themes</h2>
          <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
            Choose a colour theme as a starting point for your product, customise it for your brand,
            and promote the values you use to semantic tokens before adding them to product UI.
          </p>
          <div className="mt-4 space-y-5">
            <div className="space-y-3">
              <h3 className="ds-typography-heading-4">{brandColourGroup.name}</h3>
              <SemanticColourGrid tokens={brandColourGroup.tokens} />
            </div>

            {sourceReferenceGroups.map((group) => (
              <div key={group.name} className="space-y-3">
                <h3 className="ds-typography-heading-4">{group.name}</h3>
                <div className="grid grid-cols-2 gap-3">
                  {group.tokens.map((token) => (
                    <article
                      key={`${group.name}-${token.name}`}
                      className="rounded-[var(--ds-radius-md)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface-muted)] p-3"
                    >
                      <div className="rounded-[var(--ds-radius-sm)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface)] p-2">
                        <div
                          className="h-12 rounded-[var(--ds-radius-sm)]"
                          style={{ backgroundColor: token.hex }}
                        />
                      </div>
                      <p className="ds-typography-label mt-3">{token.name}</p>
                      <p className="ds-typography-label-sm mt-1 text-[var(--ds-text-secondary)]">
                        Hex:{' '}
                        <code className="font-mono uppercase text-[var(--ds-text-primary)]">
                          {token.hex}
                        </code>
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageScaffold>
  )
}
