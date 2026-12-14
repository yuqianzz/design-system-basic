import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { PageScaffold } from '../app/layout/PageScaffold'
import { navPaths } from '../app/paths'
import githubInvertocat from '../assets/github-invertocat.svg'
import { Tag } from '../design-system/components/tag'

const neutralBSwatches = [
  '--ds-text-primary',
  '--ds-text-secondary',
  '--ds-text-tertiary',
  '--ds-border-strong',
  '--ds-bg-surface-subtle',
]

const sections = [
  {
    title: 'Typography',
    to: navPaths.typography,
    description: 'Compare typefaces, text styles, and font pairings.',
    preview: (
      <div
        className="ds-typography-digit flex gap-[0.33em]"
        style={{ fontSize: 'min(var(--ds-font-size-6xl), 30cqw)' }}
      >
        <span>Aa</span>
        <span style={{ fontFamily: 'var(--ds-font-family-secondary)' }}>Aa</span>
      </div>
    ),
  },
  {
    title: 'Colours',
    to: navPaths.colours,
    description: 'Explore semantic colour tokens and themes.',
    preview: (
      <div className="flex w-full max-w-48 gap-1">
        {neutralBSwatches.map((token) => (
          <span
            key={token}
            className="h-12 flex-1 rounded-[var(--ds-radius-sm)]"
            style={{ backgroundColor: `var(${token})` }}
          />
        ))}
      </div>
    ),
  },
  {
    title: 'Components',
    to: navPaths.components,
    description: 'Browse reusable buttons, tags, and navigation.',
    preview: (
      <div className="flex flex-wrap justify-center gap-2">
        <Tag status="positive">Positive</Tag>
        <Tag status="warning">Warning</Tag>
        <Tag status="danger">Danger</Tag>
      </div>
    ),
  },
  {
    title: 'Layouts',
    to: navPaths.dashboard,
    description: 'Explore responsive grids for cards and dashboards.',
    preview: (
      <div className="grid h-16 w-full max-w-48 grid-cols-3 grid-rows-2 gap-1">
        <span className="col-span-2 rounded-[var(--ds-radius-sm)] bg-[var(--ds-icon-secondary)]" />
        <span className="rounded-[var(--ds-radius-sm)] bg-[var(--ds-border-strong)]" />
        <span className="rounded-[var(--ds-radius-sm)] bg-[var(--ds-border-strong)]" />
        <span className="col-span-2 rounded-[var(--ds-radius-sm)] bg-[var(--ds-icon-secondary)]" />
      </div>
    ),
  },
  {
    title: 'Tables',
    to: navPaths.tracker,
    description: 'Compare simple tables with sortable, paginated examples.',
    preview: (
      <div className="grid h-16 w-full max-w-48 grid-cols-4 grid-rows-4 gap-px overflow-hidden rounded-[var(--ds-radius-sm)] border border-[var(--ds-border-strong)] bg-[var(--ds-border-strong)]">
        <span className="col-span-4 bg-[var(--ds-icon-secondary)]" />
        {Array.from({ length: 12 }, (_, index) => (
          <span key={index} className="bg-[var(--ds-bg-surface)]" />
        ))}
      </div>
    ),
  },
]

export function HomePage() {
  return (
    <PageScaffold
      title="Basic Design System"
      subtitle="A foundational design system providing the core components, design tokens, typography, colours, and layout guidance teams need to start building consistent digital products."
    >
      <section className="rounded-[var(--ds-radius-lg)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface)] p-3 shadow-[var(--ds-shadow-sm)] sm:p-5">
        <h2 className="ds-typography-heading-3">What's Included</h2>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-5">
          {sections.map(({ title, to, description, preview }) => (
            <Link
              key={to}
              to={to}
              aria-label={title}
              aria-describedby={`${title}-description`}
              className="group min-w-0 grow basis-full rounded-[var(--ds-radius-md)] outline-offset-4 focus-visible:outline-2 focus-visible:outline-[var(--ds-border-focus)] md:basis-2/5 lg:basis-1/4"
            >
              <div
                aria-hidden="true"
                className="@container flex min-h-28 items-center justify-center rounded-[var(--ds-radius-md)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface-muted)] p-3 group-hover:border-[var(--ds-border-strong)]"
              >
                {preview}
              </div>
              <h3 className="ds-typography-heading-4 mt-3 flex items-center gap-2 group-hover:underline">
                {title}
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </h3>
              <p
                id={`${title}-description`}
                className="ds-typography-body mt-1 text-[var(--ds-text-secondary)]"
              >
                {description}
              </p>
            </Link>
          ))}
        </div>
      </section>
      <footer className="mt-4 flex">
        <a
          href="https://github.com/yuqianzz/design-system-basic"
          target="_blank"
          rel="noopener noreferrer"
          className="ds-button ds-button--secondary ds-button--regular ds-button--text-icon"
        >
          <img src={githubInvertocat} alt="" width={16} height={16} />
          <span className="ds-button__label">GitHub</span>
        </a>
      </footer>
    </PageScaffold>
  )
}
