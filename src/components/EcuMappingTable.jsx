import { useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";

export default function EcuMappingTable() {
  const data = useMemo(
    () => [
      {
        CAN_ID: "0x100",
        ECU: "Engine ECU",
      },
      {
        CAN_ID: "0x101",
        ECU: "ABS ECU",
      },
      {
        CAN_ID: "0x102",
        ECU: "Body Control Module",
      },
    ],
    []
  );

  const columns = useMemo(
    () => [
      {
        header: "#",
        cell: ({ row }) => row.index,
      },
      {
        accessorKey: "CAN_ID",
        header: "CAN ID",
      },
      {
        accessorKey: "ECU",
        header: "ECU",
      },
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="mt-8">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-2xl"></span>

        <h2 className="text-3xl font-bold text-white">
          ECU Mapping
        </h2>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-zinc-800">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="px-4 py-3 text-left text-slate-300 font-medium"
                    >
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
              {table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-t border-zinc-800 hover:bg-zinc-800/40"
                >
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className="px-4 py-3 text-slate-200"
                    >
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
      </div>
    </div>
  );
}