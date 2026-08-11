import clsx from 'clsx'
import { ChevronFirst, ChevronLast, ChevronLeft, ChevronRight } from 'lucide-react'
import type { CSSProperties, KeyboardEvent, ReactNode } from 'react'

import { Button } from '../button'

export type TableSortDirection = 'asc' | 'desc'

export interface TableSortState {
  columnId: string
  direction: TableSortDirection
}

export interface TablePaginationProps {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
  maxVisiblePages?: number
  previousLabel?: string
  nextLabel?: string
}

export interface TableColumn<T extends object> {
  id: string
  header: ReactNode
  accessor?: keyof T | ((row: T) => unknown)
  cell?: (params: { row: T; value: unknown; rowIndex: number }) => ReactNode
  sortable?: boolean
  align?: 'left' | 'center' | 'right'
  className?: string
  headerClassName?: string
  minWidth?: number | string
  width?: number | string
}

export interface TableProps<T extends object> {
  columns: TableColumn<T>[]
  rows: T[]
  getRowId?: (row: T, rowIndex: number) => string
  emptyState?: ReactNode
  onRowClick?: (row: T) => void
  sortState?: TableSortState | null
  onSortChange?: (next: TableSortState | null) => void
  pagination?: TablePaginationProps
  className?: string
}

const DEFAULT_MAX_VISIBLE_PAGES = 5
const DEFAULT_PREVIOUS_LABEL = 'Previous Page'
const DEFAULT_NEXT_LABEL = 'Next Page'

type PaginationItem = { type: 'page'; page: number } | { type: 'ellipsis'; key: string }

const toCssSize = (size?: number | string): string | undefined => {
  if (size === undefined) {
    return undefined
  }

  if (typeof size === 'number') {
    return `${size}px`
  }

  return size
}

const getColumnValue = <T extends object>(row: T, column: TableColumn<T>): unknown => {
  if (typeof column.accessor === 'function') {
    return column.accessor(row)
  }

  if (column.accessor) {
    return row[column.accessor]
  }

  return undefined
}

const toDisplayContent = (value: unknown): ReactNode => {
  if (value === null || value === undefined) {
    return ''
  }

  if (typeof value === 'string' || typeof value === 'number') {
    return value
  }

  if (typeof value === 'boolean') {
    return value ? 'true' : 'false'
  }

  return String(value)
}

const hasNestedInteractiveElement = (
  target: EventTarget | null,
  currentTarget: EventTarget | null
): boolean => {
  if (!(target instanceof HTMLElement) || !(currentTarget instanceof HTMLElement)) {
    return false
  }

  const nestedInteractive = target.closest(
    'a, button, input, select, textarea, [role="button"], [role="link"]'
  )

  return Boolean(nestedInteractive && nestedInteractive !== currentTarget)
}

const isActivationKey = (event: KeyboardEvent<HTMLTableRowElement>): boolean =>
  event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar'

const getPaginationItems = (
  currentPage: number,
  totalPages: number,
  maxVisiblePages: number
): PaginationItem[] => {
  const leadingCount = Math.max(1, maxVisiblePages)
  const visiblePages = new Set<number>()

  for (let page = 1; page <= Math.min(leadingCount, totalPages); page += 1) {
    visiblePages.add(page)
  }

  visiblePages.add(totalPages)
  visiblePages.add(currentPage)

  const orderedPages = Array.from(visiblePages).sort((left, right) => left - right)

  return orderedPages.reduce<PaginationItem[]>((items, pageNumber, index) => {
    if (index > 0) {
      const previousPage = orderedPages[index - 1]
      if (pageNumber - previousPage > 1) {
        items.push({ type: 'ellipsis', key: `ellipsis-${previousPage}-${pageNumber}` })
      }
    }

    items.push({ type: 'page', page: pageNumber })
    return items
  }, [])
}

const getNextSortState = (
  currentSortState: TableSortState | null | undefined,
  columnId: string
): TableSortState | null => {
  if (!currentSortState || currentSortState.columnId !== columnId) {
    return { columnId, direction: 'asc' }
  }

  if (currentSortState.direction === 'asc') {
    return { columnId, direction: 'desc' }
  }

  return null
}

export function Table<T extends object>({
  columns,
  rows,
  getRowId,
  emptyState = 'No data available.',
  onRowClick,
  sortState,
  onSortChange,
  pagination,
  className,
}: TableProps<T>) {
  const columnCount = columns.length
  const derivedMinTableWidth = `${Math.max(720, columnCount * 132)}px`
  const tableStyle: CSSProperties = { minWidth: derivedMinTableWidth }

  const isRowInteractive = Boolean(onRowClick)
  const hasPagination = Boolean(pagination && pagination.totalPages > 1)
  const totalPages = pagination ? Math.max(1, pagination.totalPages) : 1
  const currentPage = pagination ? Math.min(Math.max(1, pagination.page), totalPages) : 1
  const maxVisiblePages = pagination
    ? Math.max(1, pagination.maxVisiblePages ?? DEFAULT_MAX_VISIBLE_PAGES)
    : DEFAULT_MAX_VISIBLE_PAGES
  const paginationItems = pagination
    ? getPaginationItems(currentPage, totalPages, maxVisiblePages)
    : []
  const previousLabel = pagination?.previousLabel ?? DEFAULT_PREVIOUS_LABEL
  const nextLabel = pagination?.nextLabel ?? DEFAULT_NEXT_LABEL

  const emitPageChange = (nextPage: number) => {
    if (!pagination) {
      return
    }

    if (nextPage < 1 || nextPage > totalPages || nextPage === currentPage) {
      return
    }

    pagination.onPageChange(nextPage)
  }

  return (
    <div className={clsx('ds-table', className)}>
      <div className="ds-table__surface">
        <div className="ds-table__scroll">
          <table className="ds-table__table" style={tableStyle}>
            <thead>
              <tr className="ds-table__head-row">
                {columns.map((column) => {
                  const isSortable = Boolean(column.sortable && onSortChange)
                  const isSorted = sortState?.columnId === column.id
                  const sortDirection = isSorted ? sortState?.direction : undefined
                  const ariaSort =
                    sortDirection === 'asc'
                      ? 'ascending'
                      : sortDirection === 'desc'
                        ? 'descending'
                        : 'none'
                  const columnStyle: CSSProperties = {
                    minWidth: toCssSize(column.minWidth),
                    width: toCssSize(column.width),
                  }
                  const headerLabel = typeof column.header === 'string' ? column.header : column.id

                  return (
                    <th
                      key={column.id}
                      className={clsx(
                        'ds-table__head-cell',
                        `ds-table__head-cell--align-${column.align ?? 'left'}`,
                        column.headerClassName
                      )}
                      style={columnStyle}
                      scope="col"
                      aria-sort={ariaSort}
                    >
                      {isSortable ? (
                        <Button
                          variant="link"
                          size="small"
                          className={clsx(
                            'ds-table__sort-button',
                            isSorted && 'ds-table__sort-button--active'
                          )}
                          onClick={() => onSortChange?.(getNextSortState(sortState, column.id))}
                          aria-label={`Sort by ${headerLabel}`}
                        >
                          <span>{column.header}</span>
                          <span className="ds-table__sort-indicator" aria-hidden="true">
                            {sortDirection === 'asc' ? '▲' : sortDirection === 'desc' ? '▼' : '↕'}
                          </span>
                        </Button>
                      ) : (
                        column.header
                      )}
                    </th>
                  )
                })}
              </tr>
            </thead>

            <tbody>
              {rows.length === 0 ? (
                <tr className="ds-table__row">
                  <td className="ds-table__cell ds-table__empty-cell" colSpan={columnCount}>
                    {emptyState}
                  </td>
                </tr>
              ) : (
                rows.map((row, rowIndex) => {
                  const rowId = getRowId?.(row, rowIndex) ?? `row-${rowIndex}`

                  return (
                    <tr
                      key={rowId}
                      className={clsx(
                        'ds-table__row',
                        isRowInteractive && 'ds-table__row--interactive'
                      )}
                      tabIndex={isRowInteractive ? 0 : undefined}
                      onClick={
                        isRowInteractive
                          ? (event) => {
                              if (hasNestedInteractiveElement(event.target, event.currentTarget)) {
                                return
                              }
                              onRowClick?.(row)
                            }
                          : undefined
                      }
                      onKeyDown={
                        isRowInteractive
                          ? (event) => {
                              if (!isActivationKey(event)) {
                                return
                              }

                              if (hasNestedInteractiveElement(event.target, event.currentTarget)) {
                                return
                              }

                              event.preventDefault()
                              onRowClick?.(row)
                            }
                          : undefined
                      }
                    >
                      {columns.map((column) => {
                        const value = getColumnValue(row, column)
                        const content = column.cell
                          ? column.cell({ row, value, rowIndex })
                          : toDisplayContent(value)
                        const columnStyle: CSSProperties = {
                          minWidth: toCssSize(column.minWidth),
                          width: toCssSize(column.width),
                        }

                        return (
                          <td
                            key={`${rowId}-${column.id}`}
                            className={clsx(
                              'ds-table__cell',
                              `ds-table__cell--align-${column.align ?? 'left'}`,
                              column.className
                            )}
                            style={columnStyle}
                          >
                            {content}
                          </td>
                        )
                      })}
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {hasPagination ? (
        <div className="ds-table__pagination" role="navigation" aria-label="Table pagination">
          <Button
            variant="secondary"
            size="regular"
            pattern="icon-only"
            aria-label="First Page"
            disabled={currentPage <= 1}
            startIcon={<ChevronFirst size={16} strokeWidth={1.75} />}
            onClick={() => emitPageChange(1)}
          />

          <Button
            variant="secondary"
            size="regular"
            disabled={currentPage <= 1}
            startIcon={<ChevronLeft size={16} strokeWidth={1.75} />}
            onClick={() => emitPageChange(currentPage - 1)}
          >
            {previousLabel}
          </Button>

          <div className="ds-table__pagination-pages">
            {paginationItems.map((item) =>
              item.type === 'ellipsis' ? (
                <span key={item.key} className="ds-table__pagination-ellipsis" aria-hidden="true">
                  ...
                </span>
              ) : (
                <Button
                  key={`page-${item.page}`}
                  variant={item.page === currentPage ? 'primary' : 'secondary'}
                  size="regular"
                  className="ds-table__pagination-page-button"
                  onClick={() => emitPageChange(item.page)}
                  aria-label={`Go to page ${item.page}`}
                  aria-current={item.page === currentPage ? 'page' : undefined}
                >
                  {item.page}
                </Button>
              )
            )}
          </div>

          <Button
            variant="secondary"
            size="regular"
            disabled={currentPage >= totalPages}
            endIcon={<ChevronRight size={16} strokeWidth={1.75} />}
            onClick={() => emitPageChange(currentPage + 1)}
          >
            {nextLabel}
          </Button>

          <Button
            variant="secondary"
            size="regular"
            pattern="icon-only"
            aria-label="Last Page"
            disabled={currentPage >= totalPages}
            startIcon={<ChevronLast size={16} strokeWidth={1.75} />}
            onClick={() => emitPageChange(totalPages)}
          />
        </div>
      ) : null}
    </div>
  )
}
