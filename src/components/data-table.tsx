import useDataTable from '@/hooks/use-data-table'
import type { DataTableFeatures } from '@/lib/features'
import type { ColumnDef, FilterFn, RowData } from '@tanstack/react-table'
import type { ReactNode } from 'react'

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from './ui/table'

import { Button } from './ui/button'
import { ArrowDownIcon, ArrowUp } from 'lucide-react'
import Search from './search-input'

import {
    ScrollArea,
    ScrollBar,
} from '@/components/ui/scroll-area'
import { cn } from 'cn'

interface DataTableProps<TData extends RowData> {
    tableKey: string
    columns: ColumnDef<DataTableFeatures, TData>[]
    data: TData[]
    children?: ReactNode
    size?: number
    getSubRows?: (row: TData) => TData[] | undefined
    getRowClassName?: (row: TData) => string
    globalFilterFn?: FilterFn<DataTableFeatures, TData>
    toolbarOrientation?: 'vertical' | 'horizontal',
    includeSearch?: boolean;
}

function DataTable<TData extends RowData>({
    tableKey,
    data,
    columns,
    children,
    size,
    getSubRows,
    globalFilterFn,
    includeSearch = true,
}: DataTableProps<TData>) {
    const { table, setGlobalFilter } = useDataTable({
        tableKey,
        data,
        columns,
        size,
        getSubRows,
        globalFilterFn,
    })

    return (
        <div className=" min-w-0 flex h-full min-h-0 flex-col gap-4 rounded-xl border bg-background p-4">
            <header className="shrink-0 flex justify-between gap-4">
                {includeSearch &&
                    <Search setValue={setGlobalFilter} />
                }
                {children}
            </header>

            <ScrollArea className="min-h-0 rounded-lg border">
                <Table className="w-full">
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    const column = header.column
                                    const sorted = column.getIsSorted()

                                    return (
                                        <TableHead
                                            key={header.id}
                                            className="sticky top-0 border-b bg-background"
                                            style={{
                                                width: header.column.columnDef.meta?.width,
                                            }}
                                        >
                                            {header.isPlaceholder ? null : (
                                                <div className="flex items-center">
                                                    <Button
                                                        variant="ghost"
                                                        className="flex w-fit justify-start font-semibold rounded-lg"
                                                        onClick={column.getToggleSortingHandler()}
                                                        disabled={!column.getCanSort()}
                                                    >
                                                        {sorted === "asc" && <ArrowUp />}
                                                        {sorted === "desc" && <ArrowDownIcon />}

                                                        <table.FlexRender header={header} />
                                                    </Button>
                                                </div>
                                            )}
                                        </TableHead>
                                    )
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>

                    <TableBody>
                        {table.getRowModel().rows.map((row) => (
                            <TableRow key={row.id}>
                                {row.getAllCells().map((cell, index) => (
                                    <TableCell
                                        key={cell.id}
                                        style={{
                                            width: cell.column.columnDef.meta?.width,
                                        }}
                                        className={cn("overflow-hidden truncate whitespace-nowrap px-3 py-2", index > 0 ? "text-xs" : "", cell.column.columnDef.meta?.isSticky ? "sticky right-0" : "")}
                                        align={cell.column.columnDef.meta?.isCentered ? "center" : undefined}
                                    >
                                        <table.FlexRender cell={cell} />
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>

                <ScrollBar orientation="horizontal" />
            </ScrollArea>
            <div className="flex shrink-0 items-center justify-between">
                <p className="text-sm text-muted-foreground">
                    {table.getRowModel().rows.length} of{" "}
                    {table.getFilteredRowModel().rows.length} row(s)
                </p>

                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                    >
                        Previous
                    </Button>

                    <span className="text-sm">
                        Page {table.state.pagination.pageIndex + 1} of{" "}
                        {table.getPageCount()}
                    </span>

                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                    >
                        Next
                    </Button>
                </div>
            </div>
        </div >
    )
}

export default DataTable