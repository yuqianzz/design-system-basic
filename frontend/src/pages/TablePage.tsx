import dayjs from 'dayjs'
import { useCallback, useMemo, useState } from 'react'

import { PageScaffold } from '../app/layout/PageScaffold'
import { Tag } from '../design-system/components/tag'
import type { TagStatus } from '../design-system/components/tag'
import { Table } from '../design-system/components/table'
import type { TableColumn, TableSortState } from '../design-system/components/table'
import { showcaseRows } from '../mock/showcase-rows'
import type { ShowcaseRecord, ShowcaseStatus } from '../types/showcase'

const statusTagStatus: Record<ShowcaseStatus, TagStatus> = {
  planned: 'info',
  'in-progress': 'warning',
  complete: 'positive',
}

const statusSortRank: Record<ShowcaseStatus, number> = {
  planned: 1,
  'in-progress': 2,
  complete: 3,
}

const PAGE_SIZE = 10
const SIMPLE_TABLE_ROW_COUNT = 10
const SORTABLE_PAGINATION_ROW_COUNT = PAGE_SIZE * 3

const formatLabel = (value: string): string =>
  value
    .split('-')
    .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
    .join(' ')

const formatDate = (value?: string): string => (value ? dayjs(value).format('MMM D, YYYY') : '—')

const compareSortValues = (left: string | number | null, right: string | number | null): number => {
  if (left === right) return 0
  if (left === null) return 1
  if (right === null) return -1
  if (typeof left === 'number' && typeof right === 'number') return left - right

  return String(left).localeCompare(String(right), undefined, {
    numeric: true,
    sensitivity: 'base',
  })
}

const getSortValueForColumn = (
  record: ShowcaseRecord,
  columnId: string
): string | number | null => {
  switch (columnId) {
    case 'item':
      return record.title
    case 'description':
      return record.summary
    case 'owner':
      return record.owner
    case 'category':
      return record.category
    case 'status':
      return statusSortRank[record.status]
    case 'created':
      return dayjs(record.createdAt).valueOf()
    case 'target':
      return record.targetDate ? dayjs(record.targetDate).valueOf() : null
    default:
      return null
  }
}

export function TablePage() {
  const [sortState, setSortState] = useState<TableSortState | null>(null)
  const [page, setPage] = useState(1)

  const columns = useMemo<TableColumn<ShowcaseRecord>[]>(
    () => [
      { id: 'item', header: 'Item', accessor: 'title', sortable: true },
      { id: 'description', header: 'Description', accessor: 'summary', sortable: true },
      { id: 'owner', header: 'Owner', accessor: 'owner', sortable: true },
      {
        id: 'category',
        header: 'Category',
        accessor: (row) => formatLabel(row.category),
        sortable: true,
      },
      {
        id: 'status',
        header: 'Status',
        accessor: (row) => row.status,
        sortable: true,
        cell: ({ row }) => (
          <Tag status={statusTagStatus[row.status]} className="ds-typography-label">
            {formatLabel(row.status)}
          </Tag>
        ),
      },
      {
        id: 'created',
        header: 'Created',
        accessor: (row) => row.createdAt,
        sortable: true,
        cell: ({ row }) => formatDate(row.createdAt),
      },
      {
        id: 'target',
        header: 'Target date',
        accessor: (row) => row.targetDate,
        sortable: true,
        cell: ({ row }) => formatDate(row.targetDate),
      },
    ],
    []
  )

  const simpleColumns = useMemo<TableColumn<ShowcaseRecord>[]>(
    () => columns.filter((column) => !['description', 'target'].includes(column.id)),
    [columns]
  )

  const sortableRows = useMemo(
    () =>
      Array.from({ length: SORTABLE_PAGINATION_ROW_COUNT }, (_, index) => {
        const source = showcaseRows[index % showcaseRows.length]
        return {
          ...source,
          id: index === 0 ? source.id : `${source.id}-example-${index + 1}`,
          title: index === 0 ? source.title : `${source.title} ${index + 1}`,
          createdAt: dayjs(source.createdAt).subtract(index, 'day').toISOString(),
        }
      }),
    []
  )

  const sortedRows = useMemo(() => {
    if (!sortState) return sortableRows

    return sortableRows
      .map((record, index) => ({ record, index }))
      .sort((left, right) => {
        const compared = compareSortValues(
          getSortValueForColumn(left.record, sortState.columnId),
          getSortValueForColumn(right.record, sortState.columnId)
        )
        return compared === 0
          ? left.index - right.index
          : compared * (sortState.direction === 'asc' ? 1 : -1)
      })
      .map(({ record }) => record)
  }, [sortState, sortableRows])

  const totalPages = Math.max(1, Math.ceil(sortedRows.length / PAGE_SIZE))
  const activePage = Math.min(page, totalPages)
  const pagedRows = useMemo(
    () => sortedRows.slice((activePage - 1) * PAGE_SIZE, activePage * PAGE_SIZE),
    [activePage, sortedRows]
  )
  const simpleRows = useMemo(
    () =>
      Array.from({ length: SIMPLE_TABLE_ROW_COUNT }, (_, index) => {
        const source = showcaseRows[index % showcaseRows.length]
        return {
          ...source,
          id: `${source.id}-simple-${index + 1}`,
          title: `${source.title} ${index + 1}`,
        }
      }),
    []
  )

  const handleSortChange = useCallback((next: TableSortState | null) => {
    setSortState(next)
    setPage(1)
  }, [])

  return (
    <PageScaffold title="Table" subtitle="Compare table variants and interaction patterns.">
      <div className="space-y-6">
        <div className="space-y-3 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface-muted)] p-5">
          <h3 className="ds-typography-heading-4">Sortable + Pagination</h3>
          <Table
            columns={columns}
            rows={pagedRows}
            getRowId={(row) => row.id}
            sortState={sortState}
            onSortChange={handleSortChange}
            pagination={{ page: activePage, totalPages, onPageChange: setPage }}
            emptyState="No example rows available."
          />
        </div>

        <div className="space-y-3 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface-muted)] p-5">
          <h3 className="ds-typography-heading-4">Simple Table</h3>
          <Table
            columns={simpleColumns}
            rows={simpleRows}
            getRowId={(row) => row.id}
            emptyState="No example rows available."
          />
        </div>
      </div>
    </PageScaffold>
  )
}
