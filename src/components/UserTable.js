import React from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
  getPaginationRowModel,
} from "@tanstack/react-table";

const columnHelper = createColumnHelper();

function UserTable({ data, onEdit, pageSizeOptions = [5, 10, 20], defaultPageSize = 5 }) {
  // State for pagination
  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize: defaultPageSize,
  });

  const columns = React.useMemo(
    () => [
      columnHelper.accessor("name", {
        header: () => "Name",
        cell: info => info.getValue(),
      }),
      columnHelper.accessor("country", {
        header: () => "Country",
        cell: info => info.getValue(),
      }),
      columnHelper.accessor("actions", {
        header: () => "Actions",
        cell: ({ row }) => (
          <button
            className="inkle-edit-btn"
            onClick={() => onEdit(row.original)}
          >
            Edit
          </button>
        ),
      }),
    ],
    [onEdit]
  );

  const table = useReactTable({
    data,
    columns,
    pageCount: Math.ceil(data.length / pagination.pageSize),
    state: { pagination },
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: false, // Client-side
  });

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <span>
          Rows per page:&nbsp;
          <select
            className="form-select d-inline-block"
            style={{ width: "auto" }}
            value={pagination.pageSize}
            onChange={e =>
              setPagination(old => ({
                ...old,
                pageIndex: 0, // reset to first page
                pageSize: Number(e.target.value)
              }))
            }
          >
            {pageSizeOptions.map(opt => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </span>
        <span>
          Page&nbsp;
          <strong>
            {table.getState().pagination.pageIndex + 1} / {table.getPageCount()}
          </strong>
        </span>
      </div>

      <div className="table-responsive">
        <table className="table inkle-table align-middle">
          <thead>
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th key={header.id}>
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map(row => (
              <tr key={row.id}>
                {row.getVisibleCells().map(cell => (
                  <td key={cell.id}>
                    {flexRender(
                      cell.column.columnDef.cell,
                      cell.getContext()
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="d-flex justify-content-between align-items-center mt-3">
        <div>
          <button
            className="btn btn-sm btn-outline-secondary me-2"
            onClick={() => table.setPageIndex(0)}
            disabled={!table.getCanPreviousPage()}
          >
            {"<<"}
          </button>
          <button
            className="btn btn-sm btn-outline-secondary me-2"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </button>
          <button
            className="btn btn-sm btn-outline-secondary me-2"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </button>
          <button
            className="btn btn-sm btn-outline-secondary"
            onClick={() => table.setPageIndex(table.getPageCount() - 1)}
            disabled={!table.getCanNextPage()}
          >
            {">>"}
          </button>
        </div>
        <span>
          Showing {table.getRowModel().rows.length} of {data.length} entries
        </span>
      </div>
    </div>
  );
}

export default UserTable;
