import dayjs from 'dayjs'
import { useMemo, useState } from 'react'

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

const columns: TableColumn<ShowcaseRecord>[] = [
  { id: 'item', header: 'Item', accessor: 'title', sortable: true },
  { id: 'description', header: 'Description', accessor: 'summary', sortable: true },
  { id: 'owner', header: 'Owner', accessor: 'owner', sortable: true },
  { id: 'category', header: 'Category', accessor: 'category', sortable: true },
  {
    id: 'status',
    header: 'Status',
    accessor: 'status',
    sortable: true,
    cell: ({ row }) => (
      <Tag status={statusTagStatus[row.status]} className="ds-typography-label">
        {row.status.replace('-', ' ')}
      </Tag>
    ),
  },
  {
    id: 'created',
    header: 'Created',
    accessor: 'createdAt',
    sortable: true,
    cell: ({ row }) => dayjs(row.createdAt).format('MMM D, YYYY'),
  },
]

const previewRows: ShowcaseRecord[] = Array.from({ length: 18 }, (_, index) => {
  const source = showcaseRows[index % showcaseRows.length]
  return {
    ...source,
    id: `${source.id}-preview-${index + 1}`,
    title: `${source.title} ${index + 1}`,
    createdAt: dayjs(source.createdAt).subtract(index, 'day').toISOString(),
  }
})

export function DesignSystemTablePage() {
  const [sortState, setSortState] = useState<TableSortState | null>(null)
  const [page, setPage] = useState(1)
  const sortedRows = useMemo(() => {
    if (!sortState) return previewRows
    const direction = sortState.direction === 'asc' ? 1 : -1
    return [...previewRows].sort((left, right) => {
      const leftValue = String(left[sortState.columnId as keyof ShowcaseRecord] ?? '')
      const rightValue = String(right[sortState.columnId as keyof ShowcaseRecord] ?? '')
      return leftValue.localeCompare(rightValue, undefined, { numeric: true }) * direction
    })
  }, [sortState])
  const totalPages = Math.ceil(sortedRows.length / 6)
  const paginatedRows = sortedRows.slice((page - 1) * 6, page * 6)

  return (
    <section className="space-y-6 p-6">
      <div className="rounded-[var(--ds-radius-lg)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface)] p-5 shadow-[var(--ds-shadow-sm)]">
        <h2 className="ds-typography-heading-3">Design System Table</h2>
        <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
          A reusable table with sorting and pagination using neutral example data.
        </p>
      </div>
      <div className="space-y-3 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface-muted)] p-5">
        <h3 className="ds-typography-heading-4">Sortable + Pagination</h3>
        <Table
          columns={columns}
          rows={paginatedRows}
          getRowId={(row) => row.id}
          sortState={sortState}
          onSortChange={(next) => {
            setSortState(next)
            setPage(1)
          }}
          pagination={{ page, totalPages, onPageChange: setPage }}
        />
      </div>
      <div className="space-y-3 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface-muted)] p-5">
        <h3 className="ds-typography-heading-4">Without Pagination</h3>
        <Table columns={columns} rows={previewRows.slice(0, 4)} getRowId={(row) => row.id} />
      </div>
    </section>
  )
}
