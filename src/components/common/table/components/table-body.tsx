import { Column, dataItem } from '../types/common';
import { FC } from 'react';

type TableBodyProps = {
  columns: Column[];
  data: dataItem[];
  noDataClearFiltersHandler: () => void;
};

const TableBody: FC<TableBodyProps> = ({
  columns,
  data,
  noDataClearFiltersHandler,
}) => {
  return (
    <tbody className="block max-h-[70vh] w-full overflow-y-auto">
      {data.length !== 0 ? (
        data.map((item: any) => (
          <tr
            key={item.createdAt}
            className="table table-fixed w-full border-b border-default bg-neutral-primary-soft"
          >
            {columns.map((column) => (
              <td key={column.key} className="px-6 py-4">
                {column.cell(item)}
              </td>
            ))}
          </tr>
        ))
      ) : (
        <tr className="flex justify-center items-center h-[33rem]">
          <td className="flex flex-col items-center justify-center gap-2">
            <h3 className="font-normal text-4xl">No data found</h3>
            <p className="font-normal text-xl">
              No records match your current filters. Try changing the search
              criteria.
            </p>
            <button
              className="text-lg font-normal hover:bg-slate-300 p-2 rounded-xl bg-slate-200"
              onClick={noDataClearFiltersHandler}
            >
              Clear Filters
            </button>
          </td>
        </tr>
      )}
    </tbody>
  );
};

export default TableBody;
