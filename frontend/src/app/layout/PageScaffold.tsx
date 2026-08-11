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
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="ds-typography-heading-1 text-[var(--ds-text-primary)]">{title}</h1>
          <p className="ds-typography-body text-[var(--ds-text-secondary)]">{subtitle}</p>
        </div>
        {headerActions ? (
          <div className="flex flex-wrap items-center gap-4">{headerActions}</div>
        ) : null}
      </div>

      <div className="min-h-0 flex-1">{children}</div>
    </section>
  )
}
