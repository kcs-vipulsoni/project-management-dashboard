import type { ReactNode } from "react";

interface DataTableProps {
  children: ReactNode;
}

function DataTable({ children }: DataTableProps) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        {children}
      </table>
    </div>
  );
}

export default DataTable;