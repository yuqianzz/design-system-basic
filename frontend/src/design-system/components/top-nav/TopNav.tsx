import clsx from 'clsx'
import { Download } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

import { Button } from '../button'

export interface TopNavBreadcrumbItem {
  id: string
  label: string
  href?: string
  onClick?: () => void
}

export interface TopNavAction {
  id: string
  icon: ReactNode
  ariaLabel: string
  onClick?: () => void
  disabled?: boolean
}

export interface TopNavProps {
  breadcrumbItems?: TopNavBreadcrumbItem[]
  currentBreadcrumb: string
  actions?: TopNavAction[]
  className?: string
}

const defaultActions: TopNavAction[] = [
  {
    id: 'download-updates',
    icon: <Download size={16} strokeWidth={1.75} />,
    ariaLabel: 'Download updates',
  },
]

const isExternalHref = (href: string): boolean => /^(https?:|mailto:|tel:|\/\/)/i.test(href)

export function TopNav({
  breadcrumbItems = [],
  currentBreadcrumb,
  actions,
  className,
}: TopNavProps) {
  const resolvedActions = actions ?? defaultActions

  return (
    <header className={clsx('ds-top-nav', className)}>
      <div className="ds-top-nav__left">
        <nav aria-label="Breadcrumb" className="ds-top-nav__breadcrumb">
          {breadcrumbItems.map((item, index) => (
            <div key={item.id} className="ds-top-nav__crumb-group">
              {index > 0 ? (
                <span className="ds-top-nav__separator" aria-hidden="true">
                  /
                </span>
              ) : null}
              {item.href ? (
                isExternalHref(item.href) ? (
                  <a
                    className="ds-top-nav__crumb ds-top-nav__crumb--past ds-top-nav__crumb-link"
                    href={item.href}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    to={item.href}
                    className="ds-top-nav__crumb ds-top-nav__crumb--past ds-top-nav__crumb-link"
                  >
                    {item.label}
                  </Link>
                )
              ) : item.onClick ? (
                <button
                  type="button"
                  className="ds-top-nav__crumb ds-top-nav__crumb--past ds-top-nav__crumb-button"
                  onClick={item.onClick}
                >
                  {item.label}
                </button>
              ) : (
                <span className="ds-top-nav__crumb ds-top-nav__crumb--past">{item.label}</span>
              )}
            </div>
          ))}

          {breadcrumbItems.length > 0 ? (
            <span className="ds-top-nav__separator" aria-hidden="true">
              /
            </span>
          ) : null}

          <span className="ds-top-nav__crumb ds-top-nav__crumb--current" aria-current="page">
            {currentBreadcrumb}
          </span>
        </nav>
      </div>

      <div className="ds-top-nav__actions">
        {resolvedActions.map((action) => (
          <Button
            key={action.id}
            variant="link"
            size="regular"
            pattern="icon-only"
            startIcon={action.icon}
            aria-label={action.ariaLabel}
            onClick={action.onClick}
            disabled={action.disabled}
          />
        ))}
      </div>
    </header>
  )
}
