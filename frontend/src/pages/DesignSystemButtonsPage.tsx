import { Plus } from 'lucide-react'

import { Button } from '../design-system/components/button'
import type { ButtonSize, ButtonVariant } from '../design-system/components/button'

const variants: Array<{
  label: string
  variant: ButtonVariant
  disabled?: boolean
}> = [
  { label: 'Primary', variant: 'primary' },
  { label: 'Secondary', variant: 'secondary' },
  { label: 'Link', variant: 'link' },
  { label: 'Disabled', variant: 'secondary', disabled: true },
]

const sizes: Array<{ label: string; size: ButtonSize }> = [
  { label: 'Regular', size: 'regular' },
  { label: 'Small', size: 'small' },
]

const IconPlaceholder = () => <Plus size={16} strokeWidth={1.75} />

export function DesignSystemButtonsPage() {
  return (
    <section className="space-y-6">
      <div className="rounded-[var(--ds-radius-lg)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface)] p-5 shadow-[var(--ds-shadow-sm)]">
        <h2 className="ds-typography-heading-3">Design System Buttons</h2>
        <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
          Figma node <code>89:9762</code> implementation with full style, size, and pattern matrix.
        </p>
      </div>

      <div className="rounded-[var(--ds-radius-lg)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface-muted)] p-4">
        <div className="grid gap-6">
          {sizes.map(({ label: sizeLabel, size }) => (
            <div key={`text-${size}`} className="flex flex-wrap gap-2">
              {variants.map(({ label, variant, disabled }) => (
                <Button
                  key={`${size}-${label}-text`}
                  variant={variant}
                  size={size}
                  disabled={disabled}
                  startIcon={<IconPlaceholder />}
                  endIcon={<IconPlaceholder />}
                >
                  {sizeLabel} {label}
                </Button>
              ))}
            </div>
          ))}

          {sizes.map(({ label: sizeLabel, size }) => (
            <div key={`icon-${size}`} className="flex flex-wrap gap-2">
              {variants.map(({ label, variant, disabled }) => (
                <Button
                  key={`${size}-${label}-icon`}
                  variant={variant}
                  size={size}
                  pattern="icon-only"
                  disabled={disabled}
                  startIcon={<IconPlaceholder />}
                  aria-label={`${sizeLabel} ${label} icon button`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
