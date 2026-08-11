import { Download, Plus } from 'lucide-react'

import { PageScaffold } from '../app/layout/PageScaffold'
import { Button } from '../design-system/components/button'
import type { ButtonSize, ButtonVariant } from '../design-system/components/button'
import { SideNav } from '../design-system/components/side-nav'
import { Tag } from '../design-system/components/tag'
import { TopNav } from '../design-system/components/top-nav'
import type { TopNavAction } from '../design-system/components/top-nav'

const buttonVariants: Array<{ label: string; variant: ButtonVariant }> = [
  { label: 'Primary', variant: 'primary' },
  { label: 'Secondary', variant: 'secondary' },
  { label: 'Link', variant: 'link' },
]

const buttonSizes: Array<{ label: string; size: ButtonSize }> = [
  { label: 'Regular', size: 'regular' },
  { label: 'Small', size: 'small' },
]

const buttonStates: Array<{ label: string; disabled: boolean }> = [
  { label: 'Enabled', disabled: false },
  { label: 'Disabled', disabled: true },
]

const topNavDemoActions: TopNavAction[] = [
  { id: 'add-component', icon: <Plus size={16} strokeWidth={1.75} />, ariaLabel: 'Add component' },
  {
    id: 'download-spec',
    icon: <Download size={16} strokeWidth={1.75} />,
    ariaLabel: 'Download specification',
  },
]

export function ComponentPage() {
  return (
    <PageScaffold
      title="Design System Components"
      subtitle="Reference examples for button patterns, status tags, and navigation components."
    >
      <div className="space-y-6">
        <section className="rounded-[var(--ds-radius-lg)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface)] p-5 shadow-[var(--ds-shadow-sm)]">
          <h2 className="ds-typography-heading-3">Buttons</h2>
          <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
            Complete style matrix for variant, size, pattern, and disabled state.
          </p>
          <div className="mt-4 space-y-6">
            <div className="space-y-3">
              <h3 className="ds-typography-heading-4">Text + Icon Pattern</h3>
              {buttonSizes.map(({ label: sizeLabel, size }) => (
                <div key={`text-${size}`} className="space-y-2">
                  {buttonStates.map(({ label: stateLabel, disabled }) => (
                    <div
                      key={`text-${size}-${stateLabel}`}
                      className="flex flex-wrap items-center gap-2 rounded-[var(--ds-radius-md)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface-muted)] p-3"
                    >
                      <span className="ds-typography-label-sm min-w-30 text-[var(--ds-text-secondary)]">
                        {sizeLabel} {stateLabel}
                      </span>
                      {buttonVariants.map(({ label: variantLabel, variant }) => (
                        <Button
                          key={`text-${size}-${stateLabel}-${variant}`}
                          variant={variant}
                          size={size}
                          disabled={disabled}
                          startIcon={<Plus size={16} strokeWidth={1.75} />}
                          endIcon={<Plus size={16} strokeWidth={1.75} />}
                        >
                          {variantLabel}
                        </Button>
                      ))}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className="space-y-3">
              <h3 className="ds-typography-heading-4">Icon Only Pattern</h3>
              {buttonSizes.map(({ label: sizeLabel, size }) => (
                <div key={`icon-${size}`} className="space-y-2">
                  {buttonStates.map(({ label: stateLabel, disabled }) => (
                    <div
                      key={`icon-${size}-${stateLabel}`}
                      className="flex flex-wrap items-center gap-2 rounded-[var(--ds-radius-md)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface-muted)] p-3"
                    >
                      <span className="ds-typography-label-sm min-w-30 text-[var(--ds-text-secondary)]">
                        {sizeLabel} {stateLabel}
                      </span>
                      {buttonVariants.map(({ label: variantLabel, variant }) => (
                        <Button
                          key={`icon-${size}-${stateLabel}-${variant}`}
                          pattern="icon-only"
                          variant={variant}
                          size={size}
                          disabled={disabled}
                          startIcon={<Plus size={16} strokeWidth={1.75} />}
                          aria-label={`${sizeLabel} ${stateLabel} ${variantLabel} icon button`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="rounded-[var(--ds-radius-lg)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface)] p-5 shadow-[var(--ds-shadow-sm)]">
          <h2 className="ds-typography-heading-3">Tags</h2>
          <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
            Status tag examples for positive, warning, danger, and info contexts.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Tag status="positive" className="ds-typography-label">
              Positive
            </Tag>
            <Tag status="warning" className="ds-typography-label">
              Warning
            </Tag>
            <Tag status="danger" className="ds-typography-label">
              Danger
            </Tag>
            <Tag status="info" className="ds-typography-label">
              Info
            </Tag>
            <Tag className="ds-typography-label">Default</Tag>
          </div>
        </section>
        <section className="rounded-[var(--ds-radius-lg)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface)] p-5 shadow-[var(--ds-shadow-sm)]">
          <h2 className="ds-typography-heading-3">Top Navigation</h2>
          <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
            Breadcrumbs with icon-only action buttons.
          </p>
          <div
            className="mt-4 overflow-hidden rounded-[var(--ds-radius-lg)] border border-[var(--ds-border-default)]"
            aria-hidden="true"
          >
            <TopNav
              breadcrumbItems={[
                { id: 'workspace', label: 'Workspace' },
                { id: 'design-system', label: 'Design System' },
              ]}
              currentBreadcrumb="Components"
              actions={topNavDemoActions}
            />
          </div>
        </section>
        <section className="rounded-[var(--ds-radius-lg)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface)] p-5 shadow-[var(--ds-shadow-sm)]">
          <h2 className="ds-typography-heading-3">Side Navigation</h2>
          <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
            Expand and collapse interaction with active item styling.
          </p>
          <div className="mt-4 inline-flex overflow-hidden rounded-[var(--ds-radius-lg)] border border-[var(--ds-border-default)]">
            <SideNav
              items={[
                { id: 'overview', label: 'Overview' },
                { id: 'components', label: 'Components Demo' },
                { id: 'tokens', label: 'Tokens' },
              ]}
              activeItemId="components"
            />
          </div>
        </section>
      </div>
    </PageScaffold>
  )
}
