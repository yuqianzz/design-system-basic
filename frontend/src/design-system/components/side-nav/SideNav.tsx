import clsx from 'clsx'
import {
  House,
  LayoutDashboard,
  Palette,
  PanelLeft,
  Sheet,
  Smile,
  Type as TypeIcon,
} from 'lucide-react'
import { useCallback, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import defaultLogo from '../../../assets/logo.png'
import { Button } from '../button'
import { SideNavItem } from './SideNavItem'

export interface SideNavConfigItem {
  id: string
  label: string
  icon?: ReactNode
}

export interface SideNavProps {
  items?: SideNavConfigItem[]
  activeItemId?: string
  onItemSelect?: (id: string) => void
  onBrandClick?: () => void
  collapsed?: boolean
  defaultCollapsed?: boolean
  onCollapsedChange?: (collapsed: boolean) => void
  avatarUrl?: string
  brandTitle?: string
  brandSubtitle?: string
  className?: string
}

const defaultItems: SideNavConfigItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'typography', label: 'Typography' },
  { id: 'components', label: 'Components' },
  { id: 'colours', label: 'Colours' },
  { id: 'dashboard', label: 'Layout' },
  { id: 'tracker', label: 'Table' },
]

const resolveItemIcon = (item: SideNavConfigItem): ReactNode => {
  if (item.icon) {
    return item.icon
  }

  if (item.id === 'home') {
    return <House size={24} strokeWidth={1.75} />
  }

  if (item.id === 'dashboard') {
    return <LayoutDashboard size={24} strokeWidth={1.75} />
  }

  if (item.id === 'components') {
    return <Smile size={24} strokeWidth={1.75} />
  }

  if (item.id === 'colours') {
    return <Palette size={24} strokeWidth={1.75} />
  }

  if (item.id === 'typography') {
    return <TypeIcon size={24} strokeWidth={1.75} />
  }

  return <Sheet size={24} strokeWidth={1.75} />
}

export function SideNav({
  items = defaultItems,
  activeItemId,
  onItemSelect,
  onBrandClick,
  collapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  avatarUrl,
  brandTitle = 'Design',
  brandSubtitle = 'System',
  className,
}: SideNavProps) {
  const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed)
  const isControlled = collapsed !== undefined
  const resolvedCollapsed = isControlled ? collapsed : internalCollapsed
  const resolvedActiveItemId = activeItemId ?? 'components'
  const resolvedAvatarUrl = avatarUrl ?? defaultLogo

  const resolvedItems = useMemo(
    () =>
      items.map((item) => ({
        ...item,
        icon: resolveItemIcon(item),
      })),
    [items]
  )

  const toggleCollapsed = useCallback(() => {
    const next = !resolvedCollapsed
    if (!isControlled) {
      setInternalCollapsed(next)
    }
    onCollapsedChange?.(next)
  }, [isControlled, onCollapsedChange, resolvedCollapsed])

  const handleBrandClick = useCallback(() => {
    if (onBrandClick) {
      onBrandClick()
      return
    }
    onItemSelect?.('components')
  }, [onBrandClick, onItemSelect])

  return (
    <nav
      aria-label="Side navigation"
      className={clsx('ds-sidenav', resolvedCollapsed && 'ds-sidenav--collapsed', className)}
    >
      <div className="ds-sidenav__section ds-sidenav__section--top">
        <button
          type="button"
          className="ds-sidenav__brand ds-sidenav__brand-button"
          aria-label="Go to home page"
          onClick={handleBrandClick}
        >
          <img
            src={resolvedAvatarUrl}
            alt={`${brandTitle} ${brandSubtitle} logo`}
            className="ds-sidenav__avatar"
          />
          <div
            className={clsx(
              'ds-sidenav__brand-text',
              resolvedCollapsed && 'ds-sidenav__brand-text--collapsed'
            )}
            aria-hidden={resolvedCollapsed}
          >
            <span className="ds-sidenav__brand-title">{brandTitle}</span>
            <span className="ds-sidenav__brand-subtitle">{brandSubtitle}</span>
          </div>
        </button>

        <div className="ds-sidenav__items">
          {resolvedItems.map((item) => (
            <SideNavItem
              key={item.id}
              id={item.id}
              label={item.label}
              icon={item.icon}
              active={item.id === resolvedActiveItemId}
              collapsed={resolvedCollapsed}
              onSelect={onItemSelect}
            />
          ))}
        </div>
      </div>

      <div className="ds-sidenav__section ds-sidenav__section--bottom">
        <Button
          variant="link"
          size="regular"
          pattern="icon-only"
          startIcon={<PanelLeft size={16} strokeWidth={1.75} />}
          className="ds-sidenav__collapse-btn"
          aria-label={resolvedCollapsed ? 'Expand side navigation' : 'Collapse side navigation'}
          aria-pressed={resolvedCollapsed}
          onClick={toggleCollapsed}
        />
      </div>
    </nav>
  )
}
