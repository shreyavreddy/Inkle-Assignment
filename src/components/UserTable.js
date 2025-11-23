import React from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
  getPaginationRowModel,
} from "@tanstack/react-table";

const columnHelper = createColumnHelper();

function UserTable({
  data,
  onEdit,
  pageSizeOptions = [5, 10, 20],
  defaultPageSize = 5,
  controlledPageIndex,
  setControlledPageIndex
}) {
  // Pagination state is controlled by App component!
  const [pageSize, setPageSize] = React.useState(defaultPageSize);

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

  const pagination = React.useMemo(
    () => ({
      pageIndex: controlledPageIndex,
      pageSize,
    }),
    [controlledPageIndex, pageSize]
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    pageCount: Math.max(1, Math.ceil(data.length / pageSize)),
    state: { pagination },
    manualPagination: false,
    onPaginationChange: updater => {
      const updated =
        typeof updater === "function" ? updater(pagination) : updater;
      setControlledPageIndex(updated.pageIndex);
      setPageSize(updated.pageSize || pageSize);
    },
  });

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <span>
          Rows per page:&nbsp;
          <select
            className="form-select d-inline-block"
            style={{ width: "auto" }}
            value={table.getState().pagination.pageSize}
            onChange={e => {
              setPageSize(Number(e.target.value));
              // Reset to page 0 when page size changes
              setControlledPageIndex(0);
            }}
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
