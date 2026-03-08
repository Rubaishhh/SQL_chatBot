import { useState, useMemo } from "react";
import { 
  useReactTable, 
  getCoreRowModel, 
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
  ColumnDef,
  SortingState
} from "@tanstack/react-table";
import { Download, Search, Table as TableIcon, ChevronLeft, ChevronRight, ArrowUpDown } from "lucide-react";
import Papa from "papaparse";
import { type QueryResult } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface ResultsTableProps {
  result: QueryResult | null;
}

export function ResultsTable({ result }: ResultsTableProps) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState("");

  const columns = useMemo<ColumnDef<any>[]>(() => {
    if (!result?.columns) return [];
    return result.columns.map(col => ({
      accessorKey: col,
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="h-8 flex items-center gap-1 hover:bg-accent/50 -ml-4"
        >
          {col}
          <ArrowUpDown className="h-3 w-3 text-muted-foreground" />
        </Button>
      ),
      cell: ({ row }) => {
        const val = row.getValue(col);
        // Format based on type roughly
        if (val === null || val === undefined) return <span className="text-muted-foreground italic">null</span>;
        if (typeof val === 'boolean') return val ? 'true' : 'false';
        if (typeof val === 'number') return <span className="text-blue-600 dark:text-blue-400 font-mono text-[13px]">{val}</span>;
        return <span className="truncate max-w-[200px] block">{String(val)}</span>;
      }
    }));
  }, [result?.columns]);

  const table = useReactTable({
    data: result?.rows || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    state: {
      sorting,
      globalFilter,
    },
  });

  const downloadCsv = () => {
    if (!result) return;
    const csv = Papa.unparse(result.rows);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `query_results_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!result) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground bg-background h-full border-r">
        <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mb-4">
          <TableIcon className="h-8 w-8 opacity-50" />
        </div>
        <h3 className="font-medium text-foreground">No Results Yet</h3>
        <p className="text-sm mt-1">Run a query to see the data here.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-background border-r">
      <div className="px-4 py-3 border-b flex items-center justify-between shrink-0 bg-card">
        <div className="flex items-center gap-2">
          <TableIcon className="h-4 w-4 text-primary" />
          <h2 className="font-semibold text-sm">Results <span className="text-muted-foreground font-normal ml-2">({result.rowCount} rows)</span></h2>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="h-3.5 w-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Filter results..."
              value={globalFilter ?? ""}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="h-8 w-[200px] pl-8 text-sm bg-muted/50 border-border"
            />
          </div>
          <Button variant="outline" size="sm" onClick={downloadCsv} className="h-8 hover-elevate">
            <Download className="h-3.5 w-3.5 mr-1.5" />
            CSV
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-auto table-container bg-background">
        <Table>
          <TableHeader className="bg-muted/30 sticky top-0 z-10 shadow-sm">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className="whitespace-nowrap bg-card">
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className="hover:bg-muted/30 transition-colors"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="py-2.5 text-sm whitespace-nowrap border-b border-border/50">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">
                  No results match your filter.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="border-t px-4 py-2 bg-card flex items-center justify-between shrink-0">
        <p className="text-xs text-muted-foreground">
          Execution time: <span className="font-mono text-foreground">{result.executionTimeMs}ms</span>
        </p>
        <div className="flex items-center gap-4">
          <span className="text-xs tracking-tight text-muted-foreground">
            Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount() || 1}
          </span>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon"
              className="h-7 w-7"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-7 w-7"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
