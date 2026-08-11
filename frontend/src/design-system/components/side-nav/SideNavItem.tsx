import clsx from 'clsx'
import { memo, useCallback } from 'react'
import type { ReactNode } from 'react'

export interface SideNavItemProps {
  id: string
  label: string
  icon: ReactNode
  active?: boolean
  collapsed?: boolean
  onSelect?: (id: string) => void
  className?: string
}

function SideNavItemComponent({
  id,
  label,
  icon,
  active = false,
  collapsed = false,
  onSelect,
  className,
}: SideNavItemProps) {
  const onClick = useCallback(() => onSelect?.(id), [id, onSelect])

  return (
    <button
      type="button"
      aria-label={label}
      aria-current={active ? 'page' : undefined}
      title={collapsed ? label : undefined}
      className={clsx(
        'ds-sidenav-item',
        active && 'ds-sidenav-item--active',
        collapsed && 'ds-sidenav-item--collapsed',
        className
      )}
      onClick={onClick}
    >
      <span className="ds-sidenav-item__icon" aria-hidden="true">
        {icon}
      </span>
      <span
        className={clsx('ds-sidenav-item__label', collapsed && 'ds-sidenav-item__label--collapsed')}
        aria-hidden={collapsed}
      >
        {label}
      </span>
    </button>
  )
}

export const SideNavItem = memo(SideNavItemComponent)
SideNavItem.displayName = 'SideNavItem'
