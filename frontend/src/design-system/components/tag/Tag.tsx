import clsx from 'clsx'
import type { ReactNode } from 'react'

export type TagStatus = 'positive' | 'warning' | 'danger' | 'info'

export interface TagProps {
  status?: TagStatus
  className?: string
  children: ReactNode
}

export function Tag({ status = 'positive', className, children }: TagProps) {
  return <span className={clsx('ds-tag', `ds-tag--${status}`, className)}>{children}</span>
}
