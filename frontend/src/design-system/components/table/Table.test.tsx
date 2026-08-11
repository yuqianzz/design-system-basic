import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Table } from './Table'
import type { TableColumn, TableSortState } from './Table'

interface TestRow {
  id: string
  title: string
  score: number
}

const testRows: TestRow[] = [
  { id: 'row-1', title: 'Alpha', score: 10 },
  { id: 'row-2', title: 'Beta', score: 20 },
]

describe('Table', () => {
  it('renders dynamic columns and accessor values', () => {
    const columns: TableColumn<TestRow>[] = [
      { id: 'title', header: 'Title', accessor: 'title' },
      { id: 'score', header: 'Score', accessor: 'score' },
    ]

    render(<Table columns={columns} rows={testRows} getRowId={(row) => row.id} />)

    expect(screen.getByRole('columnheader', { name: 'Title' })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: 'Score' })).toBeInTheDocument()
    expect(screen.getByText('Alpha')).toBeInTheDocument()
    expect(screen.getByText('20')).toBeInTheDocument()
  })

  it('supports custom cell renderers', () => {
    const columns: TableColumn<TestRow>[] = [
      { id: 'title', header: 'Title', accessor: 'title' },
      {
        id: 'score',
        header: 'Score',
        accessor: 'score',
        cell: ({ value }) => <strong>{String(value)} pts</strong>,
      },
    ]

    render(<Table columns={columns} rows={testRows} getRowId={(row) => row.id} />)

    expect(screen.getByText('10 pts')).toBeInTheDocument()
    expect(screen.getByText('20 pts')).toBeInTheDocument()
  })

  it('renders sort button structure for sortable headers only', () => {
    const columns: TableColumn<TestRow>[] = [
      { id: 'title', header: 'Title', accessor: 'title', sortable: true },
      { id: 'score', header: 'Score', accessor: 'score' },
    ]

    render(<Table columns={columns} rows={testRows} onSortChange={vi.fn()} />)

    const titleHeader = screen.getByRole('columnheader', { name: 'Title' })
    const scoreHeader = screen.getByRole('columnheader', { name: 'Score' })

    expect(within(titleHeader).getByRole('button', { name: 'Sort by Title' })).toHaveClass(
      'ds-table__sort-button'
    )
    expect(within(scoreHeader).queryByRole('button')).not.toBeInTheDocument()
  })

  it('emits tri-state sort changes', async () => {
    const user = userEvent.setup()
    const onSortChange = vi.fn()
    const columns: TableColumn<TestRow>[] = [
      { id: 'title', header: 'Title', accessor: 'title', sortable: true },
    ]

    const { rerender } = render(
      <Table columns={columns} rows={testRows} sortState={null} onSortChange={onSortChange} />
    )

    await user.click(screen.getByRole('button', { name: 'Sort by Title' }))
    expect(onSortChange).toHaveBeenNthCalledWith(1, { columnId: 'title', direction: 'asc' })

    const ascSortState: TableSortState = { columnId: 'title', direction: 'asc' }
    rerender(
      <Table
        columns={columns}
        rows={testRows}
        sortState={ascSortState}
        onSortChange={onSortChange}
      />
    )

    await user.click(screen.getByRole('button', { name: 'Sort by Title' }))
    expect(onSortChange).toHaveBeenNthCalledWith(2, { columnId: 'title', direction: 'desc' })

    const descSortState: TableSortState = { columnId: 'title', direction: 'desc' }
    rerender(
      <Table
        columns={columns}
        rows={testRows}
        sortState={descSortState}
        onSortChange={onSortChange}
      />
    )

    await user.click(screen.getByRole('button', { name: 'Sort by Title' }))
    expect(onSortChange).toHaveBeenNthCalledWith(3, null)
  })

  it('hides pagination when absent or when only one page exists', () => {
    const columns: TableColumn<TestRow>[] = [{ id: 'title', header: 'Title', accessor: 'title' }]
    const onPageChange = vi.fn()

    const { rerender } = render(<Table columns={columns} rows={testRows} />)
    expect(screen.queryByRole('navigation', { name: 'Table pagination' })).not.toBeInTheDocument()

    rerender(
      <Table
        columns={columns}
        rows={testRows}
        pagination={{ page: 1, totalPages: 1, onPageChange }}
      />
    )

    expect(screen.queryByRole('navigation', { name: 'Table pagination' })).not.toBeInTheDocument()
  })

  it('renders pagination controls and emits page changes', async () => {
    const user = userEvent.setup()
    const columns: TableColumn<TestRow>[] = [{ id: 'title', header: 'Title', accessor: 'title' }]
    const onPageChange = vi.fn()

    render(
      <Table
        columns={columns}
        rows={testRows}
        pagination={{ page: 2, totalPages: 5, maxVisiblePages: 3, onPageChange }}
      />
    )

    expect(screen.getByRole('navigation', { name: 'Table pagination' })).toBeInTheDocument()
    const firstButton = screen.getByRole('button', { name: 'First Page' })
    const previousButton = screen.getByRole('button', { name: 'Previous Page' })
    const nextButton = screen.getByRole('button', { name: 'Next Page' })
    const lastButton = screen.getByRole('button', { name: 'Last Page' })

    expect(firstButton).toBeInTheDocument()
    expect(previousButton).toBeInTheDocument()
    expect(nextButton).toBeInTheDocument()
    expect(lastButton).toBeInTheDocument()
    expect(previousButton).toHaveClass('ds-button--regular')
    expect(nextButton).toHaveClass('ds-button--regular')
    expect(screen.getByRole('button', { name: 'Go to page 1' })).toBeInTheDocument()
    const currentPageButton = screen.getByRole('button', { name: 'Go to page 2' })
    expect(currentPageButton).toBeInTheDocument()
    expect(currentPageButton).toHaveClass('ds-button--regular')
    expect(screen.getByRole('button', { name: 'Go to page 3' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to page 5' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Go to page 4' })).not.toBeInTheDocument()
    expect(screen.getAllByText('...')).toHaveLength(1)

    await user.click(firstButton)
    await user.click(previousButton)
    await user.click(nextButton)
    await user.click(lastButton)
    await user.click(screen.getByRole('button', { name: 'Go to page 3' }))

    expect(onPageChange).toHaveBeenNthCalledWith(1, 1)
    expect(onPageChange).toHaveBeenNthCalledWith(2, 1)
    expect(onPageChange).toHaveBeenNthCalledWith(3, 3)
    expect(onPageChange).toHaveBeenNthCalledWith(4, 5)
    expect(onPageChange).toHaveBeenNthCalledWith(5, 3)
    expect(onPageChange).toHaveBeenCalledTimes(5)
  })

  it('uses a default of five leading visible pages when maxVisiblePages is omitted', () => {
    const columns: TableColumn<TestRow>[] = [{ id: 'title', header: 'Title', accessor: 'title' }]

    render(
      <Table
        columns={columns}
        rows={testRows}
        pagination={{ page: 2, totalPages: 10, onPageChange: vi.fn() }}
      />
    )

    expect(screen.getByRole('button', { name: 'Go to page 1' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to page 2' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to page 3' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to page 4' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to page 5' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to page 10' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Go to page 6' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to page 2' })).toHaveAttribute(
      'aria-current',
      'page'
    )
    expect(screen.getAllByText('...')).toHaveLength(1)
  })

  it('keeps the current page visible when it falls outside leading pages', () => {
    const columns: TableColumn<TestRow>[] = [{ id: 'title', header: 'Title', accessor: 'title' }]

    render(
      <Table
        columns={columns}
        rows={testRows}
        pagination={{ page: 8, totalPages: 20, maxVisiblePages: 3, onPageChange: vi.fn() }}
      />
    )

    expect(screen.getByRole('button', { name: 'Go to page 1' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to page 2' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to page 3' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to page 8' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to page 20' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Go to page 4' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to page 8' })).toHaveAttribute(
      'aria-current',
      'page'
    )
    expect(screen.getAllByText('...')).toHaveLength(2)
  })

  it('omits ellipsis when page range is contiguous', () => {
    const columns: TableColumn<TestRow>[] = [{ id: 'title', header: 'Title', accessor: 'title' }]

    render(
      <Table
        columns={columns}
        rows={testRows}
        pagination={{ page: 4, totalPages: 4, maxVisiblePages: 3, onPageChange: vi.fn() }}
      />
    )

    expect(screen.getByRole('button', { name: 'Go to page 1' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to page 2' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to page 3' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to page 4' })).toBeInTheDocument()
    expect(screen.queryByText('...')).not.toBeInTheDocument()
  })

  it('disables boundary pagination controls on first and last page', () => {
    const columns: TableColumn<TestRow>[] = [{ id: 'title', header: 'Title', accessor: 'title' }]
    const onPageChange = vi.fn()

    const { rerender } = render(
      <Table
        columns={columns}
        rows={testRows}
        pagination={{ page: 1, totalPages: 5, onPageChange }}
      />
    )

    expect(screen.getByRole('button', { name: 'First Page' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Previous Page' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Next Page' })).not.toBeDisabled()
    expect(screen.getByRole('button', { name: 'Last Page' })).not.toBeDisabled()

    rerender(
      <Table
        columns={columns}
        rows={testRows}
        pagination={{ page: 5, totalPages: 5, onPageChange }}
      />
    )

    expect(screen.getByRole('button', { name: 'First Page' })).not.toBeDisabled()
    expect(screen.getByRole('button', { name: 'Previous Page' })).not.toBeDisabled()
    expect(screen.getByRole('button', { name: 'Next Page' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Last Page' })).toBeDisabled()
  })

  it('supports row click and keyboard activation when row interaction is enabled', async () => {
    const user = userEvent.setup()
    const columns: TableColumn<TestRow>[] = [
      { id: 'title', header: 'Title', accessor: 'title' },
      { id: 'score', header: 'Score', accessor: 'score' },
    ]
    const onRowClick = vi.fn()

    render(
      <Table columns={columns} rows={testRows} getRowId={(row) => row.id} onRowClick={onRowClick} />
    )

    const firstDataRow = screen.getAllByRole('row')[1] as HTMLTableRowElement
    expect(firstDataRow).toHaveAttribute('tabindex', '0')

    await user.click(screen.getByText('Alpha'))
    firstDataRow.focus()
    await user.keyboard('{Enter}')
    await user.keyboard(' ')

    expect(onRowClick).toHaveBeenCalledTimes(3)
    expect(onRowClick).toHaveBeenNthCalledWith(1, testRows[0])
  })
})
