import { PageScaffold } from '../app/layout/PageScaffold'

const fontFamilies = [
  {
    label: 'Primary',
    token: '--ds-font-family-primary',
    stack: "'Roboto', 'Segoe UI', Arial, sans-serif",
  },
  {
    label: 'Secondary',
    token: '--ds-font-family-secondary',
    stack: "'Source Serif 4', Georgia, serif",
  },
] as const

const typographyExamples = [
  {
    token: 'Heading 1',
    className: 'ds-typography-heading-1',
    sample: 'Primary Page Heading',
    fontSize: '24px',
    meta: '--ds-font-size-xl / --ds-font-weight-bold',
  },
  {
    token: 'Heading 2',
    className: 'ds-typography-heading-2',
    sample: 'Section Heading',
    fontSize: '18px',
    meta: '--ds-font-size-lg / --ds-font-weight-bold',
  },
  {
    token: 'Heading 3',
    className: 'ds-typography-heading-3',
    sample: 'Card Heading',
    fontSize: '16px',
    meta: '--ds-font-size-base / --ds-font-weight-bold',
  },
  {
    token: 'Heading 4',
    className: 'ds-typography-heading-4',
    sample: 'Subheading',
    fontSize: '14px',
    meta: '--ds-font-size-md / --ds-font-weight-bold',
  },
  {
    token: 'Body',
    className: 'ds-typography-body',
    sample: 'Use body text for descriptive content and supporting details.',
    fontSize: '14px',
    meta: '--ds-font-size-md / --ds-font-weight-regular',
  },
  {
    token: 'Label',
    className: 'ds-typography-label',
    sample: 'Metadata Label',
    fontSize: '12px',
    meta: '--ds-font-size-sm / --ds-font-weight-regular',
  },
  {
    token: 'Label Small',
    className: 'ds-typography-label-sm',
    sample: 'Fine Print Label',
    fontSize: '10px',
    meta: '--ds-font-size-xs / --ds-font-weight-regular',
  },
  {
    token: 'Digit',
    className: 'ds-typography-digit',
    sample: '12,345',
    fontSize: '60px',
    meta: '--ds-font-size-6xl / --ds-font-weight-bold',
  },
] as const

export function TypographyPage() {
  return (
    <PageScaffold
      title="Design System Typography"
      subtitle="Typography styles used across this design system."
    >
      <div className="grid gap-4">
        <section className="rounded-[var(--ds-radius-lg)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface)] p-5 shadow-[var(--ds-shadow-sm)]">
          <h2 className="ds-typography-heading-3">Typeface</h2>
          <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
            The design system uses these font family tokens.
          </p>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {fontFamilies.map((font) => (
              <article
                key={font.token}
                className="rounded-[var(--ds-radius-md)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface-muted)] p-4"
              >
                <p className="ds-typography-label">{font.label}</p>
                <p className="ds-typography-label-sm mt-1 text-[var(--ds-text-secondary)]">
                  {font.token}
                </p>
                <p className="ds-typography-label-sm mt-1 break-all text-[var(--ds-text-secondary)]">
                  {font.stack}
                </p>
                <p
                  className="mt-3 text-lg text-[var(--ds-text-primary)]"
                  style={{ fontFamily: `var(${font.token})` }}
                >
                  The quick brown fox jumps over the lazy dog.
                </p>
              </article>
            ))}
          </div>
        </section>

        {typographyExamples.map((item) => (
          <section
            key={item.token}
            className="rounded-[var(--ds-radius-lg)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface)] p-5 shadow-[var(--ds-shadow-sm)]"
          >
            <p className="ds-typography-label-sm text-[var(--ds-text-secondary)]">{item.token}</p>
            <p className={`${item.className} mt-2`}>{item.sample}</p>
            <p className="ds-typography-label-sm mt-3 text-[var(--ds-text-secondary)]">
              Font size: {item.fontSize}
            </p>
            <p className="ds-typography-label-sm mt-3 text-[var(--ds-text-secondary)]">
              Design token mapping: {item.meta}
            </p>
            <p className="ds-typography-label-sm mt-3 text-[var(--ds-text-secondary)]">
              Usage in code:{' '}
              <code className="font-mono text-[var(--ds-text-primary)]">{`className="${item.className}"`}</code>
            </p>
          </section>
        ))}

        <section className="rounded-[var(--ds-radius-lg)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface)] p-5 shadow-[var(--ds-shadow-sm)]">
          <h2 className="ds-typography-heading-3">Using Typography</h2>
          <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
            Use Roboto for everyday interface text and body copy. Pair it with Source Serif 4 when
            you need a more editorial tone.
          </p>

          <div className="mt-4 border-t border-[var(--ds-border-default)] pt-4">
            <p className="ds-typography-label">Examples</p>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <article className="rounded-[var(--ds-radius-md)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface-muted)] p-4">
                <h3 className="ds-typography-heading-1 mt-2">Keep the Hierarchy Clear</h3>
                <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
                  This Roboto title and Roboto body pairing works well for everyday product
                  interfaces. It keeps navigation, controls, headings, and supporting information
                  consistent, familiar, and easy to scan. Use this approach for dashboards,
                  workflows, forms, and data-heavy screens where clarity and quick comprehension
                  matter more than expressive contrast. It also creates a dependable rhythm across
                  repeated components and helps users move through tasks without visual distraction.
                </p>
              </article>

              <article className="rounded-[var(--ds-radius-md)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface-muted)] p-4">
                <h3
                  className="ds-typography-heading-1 mt-2"
                  style={{ fontFamily: 'var(--ds-font-family-secondary)' }}
                >
                  Add an Editorial Voice
                </h3>
                <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
                  This Source Serif 4 title and Roboto body pairing suits introductions, quotes, or
                  highlighted messages. The serif title adds character, while the Roboto paragraph
                  keeps the supporting content clear and comfortable to read. Use it when a screen
                  needs a more considered or editorial tone without compromising usability. Keep the
                  serif treatment for the main message, then let the body copy carry the detail,
                  context, or next step in a familiar interface voice.
                </p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </PageScaffold>
  )
}
