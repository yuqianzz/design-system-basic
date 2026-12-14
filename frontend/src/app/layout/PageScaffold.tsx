import type { ReactNode } from 'react'

export interface PageScaffoldProps {
  title: string
  subtitle: string
  headerActions?: ReactNode
  children: ReactNode
}

export function PageScaffold({ title, subtitle, headerActions, children }: PageScaffoldProps) {
  return (
    <section className="flex min-h-0 flex-1 flex-col gap-3 p-6">
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex items-center gap-3">
          <h1 className="ds-typography-heading-1 text-[var(--ds-text-primary)]">{title}</h1>
          {headerActions}
        </div>
        <p className="ds-typography-body text-[var(--ds-text-secondary)]">{subtitle}</p>
      </div>

      <div className="min-h-0 flex-1">{children}</div>
    </section>
  )
}
