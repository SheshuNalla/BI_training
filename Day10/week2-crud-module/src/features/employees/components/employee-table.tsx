
import { useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  useReactTable,
  type ColumnFiltersState,
  type PaginationState,
} from "@tanstack/react-table";

import type { Employee } from "../types/employee.types";
import { getEmployeeColumns } from "./employee-columns";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface EmployeeTableProps {
  data: Employee[];
  onEdit: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
  canEdit: boolean;
  canDelete: boolean;
}

export function EmployeeTable({
  data,
  onEdit,
  onDelete,
  canEdit,
  canDelete,
}: EmployeeTableProps) {
  const [globalFilter, setGlobalFilter] = useState("");
  const [department, setDepartment] = useState("all");

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 5,
  });

  const columns = getEmployeeColumns({ onEdit, onDelete, canEdit, canDelete, });

  const columnFilters: ColumnFiltersState =
    department === "all"
      ? []
      : [{ id: "department", value: department }];

  const table = useReactTable({
    data,
    columns,

    state: {
      globalFilter,
      columnFilters,
      pagination,
    },

    onGlobalFilterChange: setGlobalFilter,
    onPaginationChange: setPagination,

    globalFilterFn: (row, _columnId, filterValue) => {
      const search = String(filterValue ?? "").trim().toLowerCase();

      if (!search) return true;

      const employee = row.original;

      return [
        employee.id,
        employee.name,
        employee.email,
      ].some((value) => value.toLowerCase().includes(search));
    },

    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),

    autoResetPageIndex: false,
  });

  const filteredCount = table.getFilteredRowModel().rows.length;
  const currentPage = table.getState().pagination.pageIndex + 1;
  const pageCount = table.getPageCount();

  const start =
    filteredCount === 0
      ? 0
      : table.getState().pagination.pageIndex *
          table.getState().pagination.pageSize +
        1;

  const end = Math.min(
    table.getState().pagination.pageIndex *
      table.getState().pagination.pageSize +
      table.getState().pagination.pageSize,
    filteredCount
  );

  return (
    <div className="space-y-4">
      {/* Search and Department Filter */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          placeholder="Search by name, email or ID..."
          value={globalFilter}
          onChange={(event) => {
            table.setGlobalFilter(event.target.value);
            table.setPageIndex(0);
          }}
          className="sm:max-w-sm"
        />

        <select
          value={department}
          onChange={(event) => {
            setDepartment(event.target.value);
            table.setPageIndex(0);
          }}
          className="h-9 rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="all">All departments</option>
          <option value="Engineering">Engineering</option>
          <option value="HR">HR</option>
          <option value="Marketing">Marketing</option>
          <option value="Finance">Finance</option>
          <option value="Design">Design</option>
        </select>
      </div>

      {/* Employee Table */}
      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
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
            {table.getRowModel().rows.length > 0 ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center text-muted-foreground"
                >
                  No employees found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {start}–{end} of {filteredCount} employees
        </p>

        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">
            Page {currentPage} of {Math.max(pageCount, 1)}
          </span>

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
          >
            Previous
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
