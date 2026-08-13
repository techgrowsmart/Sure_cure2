import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface Column<T> {
  key: string;
  header: string;
  width?: string;
  className?: string;
  render?: (row: T) => ReactNode;
}

export interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  rowKey: (row: T) => string;
  onRowClick?: (row: T) => void;
  className?: string;
  emptyState?: ReactNode;
}

export default function DataTable<T>({ columns, data, rowKey, onRowClick, className, emptyState }: DataTableProps<T>) {
  if (data.length === 0 && emptyState) {
    return <div className={className}>{emptyState}</div>;
  }

  return (
    <div className={cn("w-full", className)}>
      <div className="bg-white border border-[#C8CAC5] rounded-[12px] overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#E9E4DA] bg-[#F8F7F3]">
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={cn(
                    "px-4 py-3 text-left text-[12px] font-semibold text-[#68645C] uppercase tracking-wider",
                    column.width && column.width,
                    column.className
                  )}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr
                key={rowKey(row)}
                onClick={() => onRowClick?.(row)}
                className={cn(
                  "border-b border-[#E9E4DA] last:border-b-0 transition-colors",
                  onRowClick && "hover:bg-[#F8F7F3] cursor-pointer"
                )}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={cn(
                      "px-4 py-3 text-[14px] text-[#141716]",
                      column.className
                    )}
                  >
                    {column.render ? column.render(row) : (row as Record<string, ReactNode>)[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
